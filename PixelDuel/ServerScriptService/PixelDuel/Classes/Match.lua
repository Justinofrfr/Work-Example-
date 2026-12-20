local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.PixelDuel.Config)
local Protocol = require(ReplicatedStorage.PixelDuel.Shared.Protocol)
local Util = require(ReplicatedStorage.PixelDuel.Shared.Util)

local Match = {}
Match.__index = Match

function Match.new(duelTable, players: { Player })
	local self = setmetatable({}, Match)
	self.Table = duelTable
	self.Players = players
	self.Scores = table.create(#players, 0)
	self.Used = {}
	self.Rng = Random.new()
	self.Aborted = false
	self.ForfeitBy = nil
	self.Round = nil
	return self
end

function Match:GetScore(seat: number): number
	return self.Scores[seat] or 0
end

function Match:GetScores(): { number }
	return table.clone(self.Scores)
end

function Match:_SeatOf(player: Player): number?
	for seat, other in self.Players do
		if other == player then
			return seat
		end
	end
	return nil
end

function Match:_WaitUntil(seconds: number, stop: () -> boolean)
	local deadline = os.clock() + seconds
	while os.clock() < deadline do
		if self.Aborted or stop() then
			return
		end
		task.wait()
	end
end

function Match:_PickImage()
	local images = Config.Images
	for _ = 1, 2 do
		local candidates = {}
		for index in images do
			if not self.Used[index] then
				table.insert(candidates, index)
			end
		end
		Util.Shuffle(candidates, self.Rng)
		for _, index in candidates do
			local entry = images[index]
			local levels = self.Table.Service.Images:Get(entry.Content)
			if levels then
				self.Used[index] = true
				return entry, levels
			end
			self.Used[index] = true
		end
		table.clear(self.Used)
	end
	return nil, nil
end

function Match:_BuildChoices(entry)
	local seen = { [entry.Answer] = true }
	local pool = {}
	for _, other in Config.Images do
		if other.Category == entry.Category and not seen[other.Answer] then
			seen[other.Answer] = true
			table.insert(pool, other.Answer)
		end
	end
	Util.Shuffle(pool, self.Rng)

	local choices = { entry.Answer }
	for index = 1, math.min(#pool, Config.Round.ChoiceCount - 1) do
		table.insert(choices, pool[index])
	end
	Util.Shuffle(choices, self.Rng)
	return choices, table.find(choices, entry.Answer)
end

function Match:_PlayRound(label: string)
	local entry, levels = self:_PickImage()
	if not entry then
		warn(`[PixelDuel] No loadable images for table {self.Table.Id}`)
		self.Aborted = true
		return
	end

	local choices, correct = self:_BuildChoices(entry)
	local duration = #levels * Config.Round.StepInterval + Config.Round.FullRevealHold
	local round = {
		Choices = choices,
		Correct = correct,
		Start = os.clock(),
		Duration = duration,
		Guessed = {},
		AnyCorrect = false,
		Active = true,
	}
	self.Round = round

	local function stop()
		return not round.Active
	end

	self.Table:FireParticipants(Protocol.Round, self.Table.Id, {
		Label = label,
		Choices = choices,
		EndsAt = workspace:GetServerTimeNow() + duration,
		Duration = duration,
	})

	for _, level in levels do
		if not round.Active or self.Aborted then
			break
		end
		self.Table:FireNearby(Protocol.Board, self.Table.Id, { W = level.W, H = level.H, Data = level.Data })
		self:_WaitUntil(Config.Round.StepInterval, stop)
	end

	if round.Active then
		self:_WaitUntil(Config.Round.FullRevealHold, stop)
	end
	round.Active = false

	self.Table:FireNearby(Protocol.Reveal, self.Table.Id, {
		Answer = entry.Answer,
		Image = entry.Content,
		Correct = correct,
		Scores = self:GetScores(),
	})
end

function Match:SubmitGuess(player: Player, index: number)
	local round = self.Round
	if not round or not round.Active or self.Aborted then
		return
	end
	local seat = self:_SeatOf(player)
	if not seat or round.Guessed[seat] or index < 1 or index > #round.Choices then
		return
	end
	round.Guessed[seat] = true

	local correct = index == round.Correct
	local points
	if correct then
		local scoring = Config.Scoring
		local fraction = math.clamp((os.clock() - round.Start) / round.Duration, 0, 1)
		points = math.floor(scoring.MaxPoints - (scoring.MaxPoints - scoring.MinPoints) * fraction)
		if not round.AnyCorrect then
			round.AnyCorrect = true
			points += scoring.FirstCorrectBonus
		end
	else
		points = -Config.Scoring.WrongPenalty
	end
	self.Scores[seat] = math.max(0, self.Scores[seat] + points)

	local scores = self:GetScores()
	for otherSeat, other in self.Players do
		if other.Parent then
			if otherSeat == seat then
				self.Table.Service:FirePlayers({ other }, Protocol.Guess, self.Table.Id, {
					Seat = seat,
					Choice = index,
					Correct = correct,
					Points = points,
					Scores = scores,
				})
			else
				self.Table.Service:FirePlayers({ other }, Protocol.Guess, self.Table.Id, {
					Seat = seat,
					Scores = scores,
				})
			end
		end
	end

	local all = true
	for otherSeat in self.Players do
		if not round.Guessed[otherSeat] then
			all = false
			break
		end
	end
	if all then
		round.Active = false
	end
end

function Match:Forfeit(player: Player)
	if not self:_SeatOf(player) then
		return
	end
	self.ForfeitBy = player
	self.Aborted = true
	if self.Round then
		self.Round.Active = false
	end
end

function Match:_IsTied(): boolean
	local best, count = -math.huge, 0
	for _, score in self.Scores do
		if score > best then
			best, count = score, 1
		elseif score == best then
			count += 1
		end
	end
	return count > 1
end

function Match:_Leader(): Player?
	local best, leader, tied = -math.huge, nil, false
	for seat, score in self.Scores do
		if score > best then
			best, leader, tied = score, self.Players[seat], false
		elseif score == best then
			tied = true
		end
	end
	return if tied then nil else leader
end

function Match:Run()
	local rounds = Config.Match.Rounds
	for number = 1, rounds do
		if self.Aborted then
			break
		end
		self:_PlayRound(`Round {number}/{rounds}`)
		if not self.Aborted and number < rounds then
			self:_WaitUntil(Config.Match.IntermissionTime, function()
				return false
			end)
		end
	end

	if Config.Tie.SuddenDeath then
		for _ = 1, Config.Tie.MaxSuddenDeathRounds do
			if self.Aborted or not self:_IsTied() then
				break
			end
			self:_WaitUntil(Config.Match.IntermissionTime, function()
				return false
			end)
			self:_PlayRound("Sudden Death")
		end
	end

	if self.ForfeitBy then
		for _, player in self.Players do
			if player ~= self.ForfeitBy and player.Parent then
				return { Winner = player, Forfeit = true }
			end
		end
		return { Winner = nil, Forfeit = true }
	end

	if self.Aborted then
		return { Winner = nil, Forfeit = false }
	end

	return { Winner = self:_Leader(), Forfeit = false }
end

return Match
