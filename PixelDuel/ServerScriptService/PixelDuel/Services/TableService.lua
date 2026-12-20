local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerScriptService = game:GetService("ServerScriptService")

local Config = require(ReplicatedStorage.PixelDuel.Config)
local Remotes = require(ReplicatedStorage.PixelDuel.Shared.Remotes)
local DuelTable = require(ServerScriptService.PixelDuel.Classes.DuelTable)

local TableService = {}

local tables: { [string]: any } = {}
local playerTable: { [Player]: any } = {}
local lastGuess: { [Player]: number } = {}

function TableService:Init()
	self.Images = self.Loader:Get("ImageService")
	self.Prizes = self.Loader:Get("PrizeService")
end

function TableService:Start()
	local folder = workspace:WaitForChild(Config.Tables.FolderName)

	local function register(model: Instance)
		if not model:IsA("Model") then
			return
		end
		if tables[model.Name] then
			warn(`[PixelDuel] Duplicate table name "{model.Name}" ignored`)
			return
		end
		local ok, result = pcall(DuelTable.new, model, self)
		if ok then
			tables[model.Name] = result
		else
			warn(`[PixelDuel] Table "{model.Name}" failed to load: {result}`)
		end
	end

	folder.ChildAdded:Connect(register)
	for _, model in folder:GetChildren() do
		register(model)
	end

	Remotes.Guess.OnServerEvent:Connect(function(player, index)
		local now = os.clock()
		if now - (lastGuess[player] or 0) < Config.Network.GuessCooldown then
			return
		end
		lastGuess[player] = now
		if typeof(index) ~= "number" or index ~= index or index % 1 ~= 0 then
			return
		end
		local duelTable = playerTable[player]
		if duelTable then
			duelTable:SubmitGuess(player, index)
		end
	end)

	Players.PlayerAdded:Connect(function(player)
		for _, duelTable in tables do
			Remotes.Event:FireClient(player, duelTable:Snapshot())
		end
	end)

	Players.PlayerRemoving:Connect(function(player)
		lastGuess[player] = nil
		local duelTable = playerTable[player]
		if duelTable then
			duelTable:RemovePlayer(player)
		end
		playerTable[player] = nil
	end)
end

function TableService:SetPlayerTable(player: Player, duelTable)
	playerTable[player] = duelTable
end

function TableService:FireAll(...)
	Remotes.Event:FireAllClients(...)
end

function TableService:FirePlayers(players: { Player }, ...)
	for _, player in players do
		if player.Parent then
			Remotes.Event:FireClient(player, ...)
		end
	end
end

function TableService:FireNearby(origin: Vector3, participants: { Player }, ...)
	local radius = Config.Network.BroadcastRadius
	for _, player in Players:GetPlayers() do
		local send = table.find(participants, player) ~= nil
		if not send then
			local character = player.Character
			local root = character and character:FindFirstChild("HumanoidRootPart")
			send = root ~= nil and (root.Position - origin).Magnitude <= radius
		end
		if send then
			Remotes.Event:FireClient(player, ...)
		end
	end
end

return TableService
