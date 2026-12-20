local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("PixelDuel")
local Config = require(Shared:WaitForChild("Config"))
local Protocol = require(Shared:WaitForChild("Shared"):WaitForChild("Protocol"))
local Util = require(Shared.Shared:WaitForChild("Util"))

local TableController = {}

local states: { [string]: any } = {}
local spinning: { [string]: boolean } = {}

local function getBillboard(tableId: string): BillboardGui?
	local folder = workspace:FindFirstChild(Config.Tables.FolderName)
	local model = folder and folder:FindFirstChild(tableId)
	local display = model and model:FindFirstChild(Config.Tables.DisplayPartName, true)
	local billboard = display and display:FindFirstChild(Config.Tables.BillboardName)
	return if billboard and billboard:IsA("BillboardGui") then billboard else nil
end

local function countPlayers(data): number
	local count = 0
	for _, userId in data.Players do
		if userId ~= 0 then
			count += 1
		end
	end
	return count
end

local function statusText(data): string
	if data.State == "Idle" then
		return `Waiting for players ({countPlayers(data)}/{#data.Players})`
	elseif data.State == "Spinning" then
		return "Spinning prize..."
	elseif data.State == "Countdown" then
		return "Starting..."
	elseif data.State == "Playing" then
		return `{data.Names[1]} {data.Scores[1]} - {data.Scores[2]} {data.Names[2]}`
	end
	return "Match over"
end

function TableController:SetPrizeLabels(prizeLabel: TextLabel?, rarityLabel: TextLabel?, prize)
	if prizeLabel then
		prizeLabel.Text = if prize then Util.FormatPrize(prize) else "?"
		prizeLabel.TextColor3 = if prize then prize.Color else Color3.new(1, 1, 1)
	end
	if rarityLabel then
		rarityLabel.Text = if prize then `{prize.Rarity} • {Util.FormatChance(prize)}` else "Sit down to spin!"
		rarityLabel.TextColor3 = if prize then prize.Color else Color3.new(1, 1, 1)
	end
end

function TableController:Apply(tableId: string)
	local data = states[tableId]
	local billboard = getBillboard(tableId)
	if not data or not billboard then
		return
	end
	local status = billboard:FindFirstChild("Status")
	if status then
		status.Text = statusText(data)
	end
	if not spinning[tableId] then
		self:SetPrizeLabels(billboard:FindFirstChild("Prize"), billboard:FindFirstChild("Rarity"), Util.GetPrize(data.Prize))
	end
end

function TableController:GetState(tableId: string)
	return states[tableId]
end

function TableController:GetBillboard(tableId: string): BillboardGui?
	return getBillboard(tableId)
end

function TableController:SetSpinning(tableId: string, value: boolean)
	spinning[tableId] = value or nil
	if not value then
		self:Apply(tableId)
	end
end

function TableController:Init()
	self.Net = self.Loader:Get("NetController")
	self.Net:On(Protocol.Table, function(tableId, data)
		if typeof(data) ~= "table" then
			return
		end
		states[tableId] = data
		self:Apply(tableId)
	end)
end

function TableController:Start()
	local folder = workspace:WaitForChild(Config.Tables.FolderName)
	folder.ChildAdded:Connect(function(model)
		model:WaitForChild(Config.Tables.DisplayPartName, 10)
		self:Apply(model.Name)
	end)
end

return TableController
