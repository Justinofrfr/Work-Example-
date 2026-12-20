local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.PixelDuel.Config)
local Util = require(ReplicatedStorage.PixelDuel.Shared.Util)

local PrizeService = {}

local rng = Random.new()
local handlers: { [string]: (Player, any) -> () } = {}

local function setupPlayer(player: Player)
	if player:FindFirstChild("leaderstats") then
		return
	end
	local leaderstats = Instance.new("Folder")
	leaderstats.Name = "leaderstats"
	local stat = Instance.new("IntValue")
	stat.Name = Config.Currency.StatName
	stat.Parent = leaderstats
	leaderstats.Parent = player
end

local function grantCurrency(player: Player, prize)
	local leaderstats = player:FindFirstChild("leaderstats")
	local stat = leaderstats and leaderstats:FindFirstChild(Config.Currency.StatName)
	if stat and (stat:IsA("IntValue") or stat:IsA("NumberValue")) then
		stat.Value += prize.Amount
	else
		warn(`[PixelDuel] {player.Name} has no leaderstats.{Config.Currency.StatName} to grant prize`)
	end
end

function PrizeService:Init()
	handlers.Default = grantCurrency
	assert(#Config.Prizes > 0, "[PixelDuel] Config.Prizes is empty")
	for _, prize in Config.Prizes do
		assert(prize.Id and prize.Amount and prize.Weight and prize.Weight > 0, "[PixelDuel] Invalid prize entry")
	end
end

function PrizeService:Start()
	if not Config.Currency.CreateLeaderstats then
		return
	end
	Players.PlayerAdded:Connect(setupPlayer)
	for _, player in Players:GetPlayers() do
		setupPlayer(player)
	end
end

function PrizeService:SetHandler(handler: (Player, any) -> ())
	handlers.Default = handler
end

function PrizeService:Roll()
	return Util.WeightedPrize(rng)
end

function PrizeService:Grant(player: Player, prize)
	if not player.Parent then
		return false
	end
	local ok, err = pcall(handlers.Default, player, prize)
	if not ok then
		warn(`[PixelDuel] Prize grant failed for {player.Name}: {err}`)
	end
	return ok
end

return PrizeService
