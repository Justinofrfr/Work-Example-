local Config = {}

Config.Tables = {
	FolderName = "PixelDuelTables",
	SeatNames = { "Seat1", "Seat2" },
	BoardPartName = "Board",
	ScreenName = "Screen",
	DisplayPartName = "Display",
	BillboardName = "Billboard",
}

Config.Match = {
	Rounds = 3,
	StartCountdown = 3,
	IntermissionTime = 3,
	ResultTime = 6,
	ReseatLockTime = 2,
	EjectAfterMatch = true,
}

Config.Round = {
	ChoiceCount = 4,
	StepInterval = 1.2,
	FullRevealHold = 4,
}

Config.Scoring = {
	MaxPoints = 1000,
	MinPoints = 100,
	FirstCorrectBonus = 100,
	WrongPenalty = 0,
}

Config.Tie = {
	SuddenDeath = true,
	MaxSuddenDeathRounds = 2,
}

Config.Board = {
	MaxGrid = 32,
	SamplesPerAxis = 8,
	Background = Color3.fromRGB(30, 30, 30),
	Levels = {
		{ 1, 1 },
		{ 2, 1 },
		{ 2, 2 },
		{ 4, 2 },
		{ 4, 4 },
		{ 8, 4 },
		{ 8, 8 },
		{ 16, 8 },
		{ 16, 16 },
		{ 32, 16 },
		{ 32, 32 },
	},
}

Config.Images = {
	{ Answer = "Answer 1", Content = "rbxassetid://0", Category = "Default" },
	{ Answer = "Answer 2", Content = "rbxassetid://0", Category = "Default" },
	{ Answer = "Answer 3", Content = "rbxassetid://0", Category = "Default" },
	{ Answer = "Answer 4", Content = "rbxassetid://0", Category = "Default" },
	{ Answer = "Answer 5", Content = "rbxassetid://0", Category = "Default" },
}

Config.Currency = {
	StatName = "Cash",
	Prefix = "€",
	CreateLeaderstats = true,
}

Config.Prizes = {
	{ Id = "Common", Rarity = "Common", Amount = 200, Weight = 80, Color = Color3.fromRGB(190, 190, 190) },
	{ Id = "Uncommon", Rarity = "Uncommon", Amount = 1000, Weight = 13, Color = Color3.fromRGB(85, 200, 95) },
	{ Id = "Rare", Rarity = "Rare", Amount = 10000, Weight = 5, Color = Color3.fromRGB(70, 140, 255) },
	{ Id = "Epic", Rarity = "Epic", Amount = 100000, Weight = 1.8, Color = Color3.fromRGB(170, 85, 255) },
	{ Id = "Legendary", Rarity = "Legendary", Amount = 1000000, Weight = 0.2, Color = Color3.fromRGB(255, 190, 40) },
}

Config.Spin = {
	Duration = 4,
	Ticks = 28,
	PrizeLockedUntilPlayed = true,
}

Config.Network = {
	GuessCooldown = 0.25,
	BroadcastRadius = 150,
	RemotesFolder = "Remotes",
	EventName = "PixelDuelEvent",
	GuessName = "SubmitGuess",
}

Config.Gui = {
	Name = "PixelDuelGui",
	CutTweenTime = 0.22,
	Colors = {
		Idle = Color3.fromRGB(45, 45, 55),
		Correct = Color3.fromRGB(60, 190, 90),
		Wrong = Color3.fromRGB(210, 60, 60),
		Disabled = Color3.fromRGB(30, 30, 36),
	},
}

return Config
