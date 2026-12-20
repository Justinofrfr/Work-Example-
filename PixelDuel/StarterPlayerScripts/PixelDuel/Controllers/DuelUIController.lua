local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Shared = ReplicatedStorage:WaitForChild("PixelDuel")
local Config = require(Shared:WaitForChild("Config"))
local Protocol = require(Shared:WaitForChild("Shared"):WaitForChild("Protocol"))
local Util = require(Shared.Shared:WaitForChild("Util"))

local DuelUIController = {}

local player = Players.LocalPlayer
local colors = Config.Gui.Colors
local cutInfo = TweenInfo.new(Config.Gui.CutTweenTime, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)

local ui = {}
local buttons: { TextButton } = {}
local state = {
	TableId = nil :: string?,
	Seat = 0,
	Names = {},
	RoundActive = false,
	Answered = false,
	ChoiceCount = 0,
	BoardW = 0,
	BoardH = 0,
	EndsAt = 0,
	Duration = 1,
	ResultToken = 0,
}
local timerConnection: RBXScriptConnection?

local function stopTimer()
	if timerConnection then
		timerConnection:Disconnect()
		timerConnection = nil
	end
end

local function startTimer(endsAt: number, duration: number)
	stopTimer()
	state.EndsAt, state.Duration = endsAt, math.max(duration, 0.01)
	timerConnection = RunService.RenderStepped:Connect(function()
		local remaining = math.max(0, state.EndsAt - workspace:GetServerTimeNow())
		ui.Fill.Size = UDim2.fromScale(remaining / state.Duration, 1)
		if remaining <= 0 then
			stopTimer()
		end
	end)
end

local function setButtons(enabled: boolean)
	for index, button in buttons do
		local visible = index <= state.ChoiceCount
		button.Visible = visible
		button.Active = enabled and visible
		button.AutoButtonColor = enabled and visible
	end
end

local function resetButtonColors()
	for _, button in buttons do
		button.BackgroundColor3 = colors.Idle
	end
end

local function setScores(scores)
	if typeof(scores) ~= "table" then
		return
	end
	ui.P1Score.Text = Util.FormatNumber(scores[1] or 0)
	ui.P2Score.Text = Util.FormatNumber(scores[2] or 0)
end

local function setNames(names)
	state.Names = names
	ui.P1Name.Text = if state.Seat == 1 then `{names[1]} (You)` else names[1]
	ui.P2Name.Text = if state.Seat == 2 then `{names[2]} (You)` else names[2]
end

local function playCut(vertical: boolean)
	local line = if vertical then ui.CutV else ui.CutH
	line.Visible = true
	line.Position = if vertical then UDim2.fromScale(0, 0.5) else UDim2.fromScale(0.5, 0)
	local tween = TweenService:Create(line, cutInfo, {
		Position = if vertical then UDim2.fromScale(1, 0.5) else UDim2.fromScale(0.5, 1),
	})
	tween.Completed:Once(function()
		line.Visible = false
	end)
	tween:Play()
end

function DuelUIController:GetTableId(): string?
	return state.TableId
end

function DuelUIController:_Leave()
	state.TableId = nil
	state.Seat = 0
	state.RoundActive = false
	stopTimer()
	ui.Main.Visible = false
	ui.Spin.Visible = false
end

function DuelUIController:_ResetBoard()
	state.BoardW, state.BoardH = 0, 0
	ui.Board.ImageContent = Content.none
end

function DuelUIController:BeginSpin(): (TextLabel, TextLabel)
	ui.Spin.Visible = true
	return ui.Reel, ui.Rarity
end

function DuelUIController:EndSpin(prize)
	ui.Prize.Text = `Prize: {Util.FormatPrize(prize)} ({prize.Rarity})`
	ui.Prize.TextColor3 = prize.Color
	task.delay(1.2, function()
		ui.Spin.Visible = false
	end)
end

function DuelUIController:ShowBoard(content: Content, w: number, h: number)
	if ui.Board.ImageContent.Object ~= content.Object then
		ui.Board.ImageContent = content
	end
	if state.BoardW > 0 then
		if w > state.BoardW then
			playCut(true)
		end
		if h > state.BoardH then
			playCut(false)
		end
	end
	state.BoardW, state.BoardH = w, h
end

function DuelUIController:_OnTable(tableId: string, data)
	local seat = table.find(data.Players, player.UserId)
	if not seat then
		if state.TableId == tableId then
			self:_Leave()
		end
		return
	end

	if state.TableId ~= tableId then
		state.TableId = tableId
		ui.Result.Visible = false
		self:_ResetBoard()
		resetButtonColors()
		state.ChoiceCount = 0
		setButtons(false)
	end
	state.Seat = seat
	ui.Main.Visible = true
	setNames(data.Names)
	setScores(data.Scores)

	local prize = Util.GetPrize(data.Prize)
	if prize then
		ui.Prize.Text = `Prize: {Util.FormatPrize(prize)} ({prize.Rarity})`
		ui.Prize.TextColor3 = prize.Color
	elseif data.State ~= "Ended" then
		ui.Prize.Text = "Prize: ?"
		ui.Prize.TextColor3 = Color3.new(1, 1, 1)
	end

	if data.State == "Idle" then
		ui.Round.Text = ""
		ui.Status.Text = "Waiting for an opponent..."
		self:_ResetBoard()
		stopTimer()
		ui.Fill.Size = UDim2.fromScale(0, 1)
	elseif data.State == "Spinning" then
		ui.Status.Text = "Spinning for the prize..."
	elseif data.State == "Countdown" then
		ui.Status.Text = "Get ready!"
		startTimer(data.EndsAt, Config.Match.StartCountdown)
	elseif data.State == "Playing" and not state.RoundActive then
		ui.Status.Text = "Match starting..."
	end
end

function DuelUIController:_OnRound(data)
	if typeof(data.Choices) ~= "table" then
		return
	end
	ui.Result.Visible = false
	self:_ResetBoard()
	state.RoundActive = true
	state.Answered = false
	state.ChoiceCount = math.min(#data.Choices, #buttons)
	for index = 1, state.ChoiceCount do
		buttons[index].Text = tostring(data.Choices[index])
	end
	resetButtonColors()
	setButtons(true)
	ui.Round.Text = tostring(data.Label)
	ui.Status.Text = "Who is this?"
	startTimer(data.EndsAt, data.Duration)
end

function DuelUIController:_OnGuess(data)
	setScores(data.Scores)
	if data.Seat == state.Seat then
		local button = buttons[data.Choice]
		if button then
			button.BackgroundColor3 = if data.Correct then colors.Correct else colors.Wrong
		end
		ui.Status.Text = if data.Correct then `Correct! +{data.Points}` else "Wrong!"
	else
		local name = state.Names[data.Seat] or "Opponent"
		if state.Answered then
			ui.Status.Text ..= `  •  {name} answered`
		else
			ui.Status.Text = `{name} answered! Hurry!`
		end
	end
end

function DuelUIController:_OnReveal(data)
	state.RoundActive = false
	setButtons(false)
	stopTimer()
	setScores(data.Scores)
	local correct = buttons[data.Correct]
	if correct then
		correct.BackgroundColor3 = colors.Correct
	end
	if typeof(data.Image) == "string" then
		ui.Board.ImageContent = Content.fromUri(data.Image)
	end
	ui.Status.Text = `It was {data.Answer}!`
end

function DuelUIController:_OnMatchEnd(data)
	state.RoundActive = false
	setButtons(false)
	stopTimer()
	setScores(data.Scores)

	local prize = Util.GetPrize(data.Prize)
	if data.Winner == player.UserId then
		ui.ResultTitle.Text = "YOU WON!"
		ui.ResultSub.Text = if prize then `+{Util.FormatPrize(prize)}` else ""
	elseif data.Winner == 0 then
		ui.ResultTitle.Text = "DRAW"
		ui.ResultSub.Text = "Nobody takes the prize"
	else
		ui.ResultTitle.Text = "YOU LOST"
		ui.ResultSub.Text = if data.Forfeit then "" else "Better luck next time"
	end
	if data.Forfeit and data.Winner == player.UserId then
		ui.ResultSub.Text ..= "  (opponent left)"
	end

	ui.Result.Visible = true
	state.ResultToken += 1
	local token = state.ResultToken
	task.delay(Config.Match.ResultTime, function()
		if state.ResultToken == token then
			ui.Result.Visible = false
		end
	end)
end

function DuelUIController:Init()
	local gui = player:WaitForChild("PlayerGui"):WaitForChild(Config.Gui.Name)
	local main = gui:WaitForChild("Main")
	local top = main:WaitForChild("Top")
	local holder = main:WaitForChild("BoardHolder")
	local spin = gui:WaitForChild("Spin")
	local result = gui:WaitForChild("Result")

	ui.Main = main
	ui.P1Name = top:WaitForChild("P1Name")
	ui.P1Score = top:WaitForChild("P1Score")
	ui.P2Name = top:WaitForChild("P2Name")
	ui.P2Score = top:WaitForChild("P2Score")
	ui.Round = top:WaitForChild("Round")
	ui.Prize = main:WaitForChild("Prize")
	ui.Fill = main:WaitForChild("Timer"):WaitForChild("Fill")
	ui.Board = holder:WaitForChild("Board")
	ui.CutV = holder:WaitForChild("CutV")
	ui.CutH = holder:WaitForChild("CutH")
	ui.Status = main:WaitForChild("Status")
	ui.Spin = spin
	ui.Reel = spin:WaitForChild("Reel")
	ui.Rarity = spin:WaitForChild("Rarity")
	ui.Result = result
	ui.ResultTitle = result:WaitForChild("Title")
	ui.ResultSub = result:WaitForChild("Sub")

	local choices = main:WaitForChild("Choices")
	local index = 1
	while true do
		local button = choices:FindFirstChild(`Choice{index}`)
		if not button then
			break
		end
		buttons[index] = button
		local choice = index
		button.Activated:Connect(function()
			if not state.RoundActive or state.Answered or choice > state.ChoiceCount then
				return
			end
			state.Answered = true
			setButtons(false)
			button.BackgroundColor3 = colors.Disabled
			self.Net:SubmitGuess(choice)
		end)
		index += 1
	end

	main.Visible = false
	spin.Visible = false
	result.Visible = false

	self.Net = self.Loader:Get("NetController")
	local function mine(handler)
		return function(tableId, data)
			if tableId == state.TableId and typeof(data) == "table" then
				handler(self, data)
			end
		end
	end

	self.Net:On(Protocol.Table, function(tableId, data)
		if typeof(data) == "table" and typeof(data.Players) == "table" then
			self:_OnTable(tableId, data)
		end
	end)
	self.Net:On(Protocol.Round, mine(self._OnRound))
	self.Net:On(Protocol.Guess, mine(self._OnGuess))
	self.Net:On(Protocol.Reveal, mine(self._OnReveal))
	self.Net:On(Protocol.MatchEnd, mine(self._OnMatchEnd))
end

return DuelUIController
