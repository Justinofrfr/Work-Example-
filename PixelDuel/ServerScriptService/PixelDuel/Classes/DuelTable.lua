local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.PixelDuel.Config)
local Protocol = require(ReplicatedStorage.PixelDuel.Shared.Protocol)
local Match = require(script.Parent.Match)

local DuelTable = {}
DuelTable.__index = DuelTable

function DuelTable.new(model: Model, service)
	local self = setmetatable({}, DuelTable)
	self.Id = model.Name
	self.Model = model
	self.Service = service
	self.Seats = {}
	self.Players = {}
	self.State = "Idle"
	self.Prize = nil
	self.EndsAt = 0
	self.Token = 0
	self.Match = nil

	for index, seatName in Config.Tables.SeatNames do
		local seat = model:FindFirstChild(seatName, true)
		assert(seat and seat:IsA("Seat"), `missing Seat "{seatName}"`)
		self.Seats[index] = seat
		seat.Disabled = false
		seat:GetPropertyChangedSignal("Occupant"):Connect(function()
			self:_OnOccupantChanged(index)
		end)
	end

	return self
end

function DuelTable:_GetOrigin(): Vector3
	return self.Model:GetPivot().Position
end

function DuelTable:GetParticipants(): { Player }
	local list = {}
	for index = 1, #self.Seats do
		local player = self.Players[index]
		if player then
			table.insert(list, player)
		end
	end
	return list
end

function DuelTable:_BothSeated(): boolean
	for index = 1, #self.Seats do
		if not self.Players[index] then
			return false
		end
	end
	return true
end

function DuelTable:_Eject(seat: Seat)
	local weld = seat:FindFirstChild("SeatWeld")
	if weld then
		weld:Destroy()
	end
end

function DuelTable:Snapshot()
	local userIds, names, scores = {}, {}, {}
	for index = 1, #self.Seats do
		local player = self.Players[index]
		userIds[index] = player and player.UserId or 0
		names[index] = player and player.DisplayName or ""
		scores[index] = self.Match and self.Match:GetScore(index) or 0
	end
	return Protocol.Table, self.Id, {
		State = self.State,
		Players = userIds,
		Names = names,
		Scores = scores,
		Prize = if self.State == "Spinning" then nil else (self.Prize and self.Prize.Id),
		EndsAt = self.EndsAt,
	}
end

function DuelTable:Broadcast()
	self.Service:FireAll(self:Snapshot())
end

function DuelTable:FireParticipants(...)
	self.Service:FirePlayers(self:GetParticipants(), ...)
end

function DuelTable:FireNearby(...)
	self.Service:FireNearby(self:_GetOrigin(), self:GetParticipants(), ...)
end

function DuelTable:_OnOccupantChanged(index: number)
	local seat = self.Seats[index]
	local humanoid = seat.Occupant
	local player = humanoid and Players:GetPlayerFromCharacter(humanoid.Parent)
	local current = self.Players[index]

	if player == current then
		return
	end

	if current then
		self:RemovePlayer(current)
	end

	if not player then
		return
	end

	if self.State ~= "Idle" then
		self:_Eject(seat)
		return
	end

	self.Players[index] = player
	self.Service:SetPlayerTable(player, self)
	self:Broadcast()
	self:_Evaluate()
end

function DuelTable:GetSeatIndex(player: Player): number?
	for index = 1, #self.Seats do
		if self.Players[index] == player then
			return index
		end
	end
	return nil
end

function DuelTable:RemovePlayer(player: Player)
	local index = self:GetSeatIndex(player)
	if not index then
		return
	end
	self.Players[index] = nil
	self.Service:SetPlayerTable(player, nil)

	if self.State == "Spinning" or self.State == "Countdown" then
		self.Token += 1
		if not Config.Spin.PrizeLockedUntilPlayed and self.State == "Spinning" then
			self.Prize = nil
		end
		self.State = "Idle"
		self.EndsAt = 0
	elseif self.State == "Playing" and self.Match then
		self.Match:Forfeit(player)
	end

	self:Broadcast()
end

function DuelTable:_Evaluate()
	if self.State ~= "Idle" or not self:_BothSeated() then
		return
	end
	if self.Prize then
		self:_StartCountdown()
	else
		self:_StartSpin()
	end
end

function DuelTable:_StartSpin()
	self.Token += 1
	local token = self.Token
	self.State = "Spinning"
	self.Prize = self.Service.Prizes:Roll()
	self.EndsAt = workspace:GetServerTimeNow() + Config.Spin.Duration
	self:Broadcast()
	self:FireNearby(Protocol.Spin, self.Id, { Prize = self.Prize.Id, Duration = Config.Spin.Duration })

	task.delay(Config.Spin.Duration, function()
		if self.Token == token and self.State == "Spinning" then
			self.State = "Idle"
			self:Broadcast()
			self:_Evaluate()
		end
	end)
end

function DuelTable:_StartCountdown()
	self.Token += 1
	local token = self.Token
	self.State = "Countdown"
	self.EndsAt = workspace:GetServerTimeNow() + Config.Match.StartCountdown
	self:Broadcast()

	task.delay(Config.Match.StartCountdown, function()
		if self.Token == token and self.State == "Countdown" and self:_BothSeated() then
			self:_StartMatch()
		end
	end)
end

function DuelTable:_StartMatch()
	self.Token += 1
	self.State = "Playing"
	self.EndsAt = 0
	self.Match = Match.new(self, table.clone(self.Players))
	self:Broadcast()

	task.spawn(function()
		local ok, result = pcall(self.Match.Run, self.Match)
		if not ok then
			warn(`[PixelDuel] Match error on {self.Id}: {result}`)
			result = { Winner = nil, Forfeit = false }
		end
		self:_Finish(result)
	end)
end

function DuelTable:_Finish(result)
	self.State = "Ended"
	local prize = self.Prize
	local winner: Player? = result.Winner

	if winner and prize then
		self.Service.Prizes:Grant(winner, prize)
	end

	self:FireNearby(Protocol.MatchEnd, self.Id, {
		Winner = winner and winner.UserId or 0,
		Prize = prize and prize.Id,
		Scores = self.Match:GetScores(),
		Forfeit = result.Forfeit == true,
	})

	if winner or not Config.Spin.PrizeLockedUntilPlayed then
		self.Prize = nil
	end
	self:Broadcast()

	task.wait(Config.Match.ResultTime)

	self.Match = nil
	if Config.Match.EjectAfterMatch then
		for _, seat in self.Seats do
			seat.Disabled = true
			self:_Eject(seat)
		end
		for _, player in self:GetParticipants() do
			self:RemovePlayer(player)
		end
		task.wait(Config.Match.ReseatLockTime)
		for _, seat in self.Seats do
			seat.Disabled = false
		end
	end

	self.State = "Idle"
	self.EndsAt = 0
	self:Broadcast()
	self:_Evaluate()
end

function DuelTable:SubmitGuess(player: Player, index: number)
	if self.State == "Playing" and self.Match then
		self.Match:SubmitGuess(player, index)
	end
end

return DuelTable
