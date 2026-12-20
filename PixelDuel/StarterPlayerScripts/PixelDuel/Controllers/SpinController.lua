local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("PixelDuel")
local Config = require(Shared:WaitForChild("Config"))
local Protocol = require(Shared:WaitForChild("Shared"):WaitForChild("Protocol"))
local Util = require(Shared.Shared:WaitForChild("Util"))

local SpinController = {}

local active: { [string]: number } = {}

function SpinController:_Play(tableId: string, prize, duration: number)
	local token = (active[tableId] or 0) + 1
	active[tableId] = token

	local billboard = self.Tables:GetBillboard(tableId)
	local mine = self.UI:GetTableId() == tableId
	local targets = {}
	if billboard then
		table.insert(targets, { billboard:FindFirstChild("Prize"), billboard:FindFirstChild("Rarity") })
	end
	if mine then
		local reel, rarity = self.UI:BeginSpin()
		table.insert(targets, { reel, rarity })
	end

	self.Tables:SetSpinning(tableId, true)

	local ticks = math.max(2, Config.Spin.Ticks)
	local spinTime = duration * 0.85
	local weights, total = {}, 0
	for i = 1, ticks do
		weights[i] = i * i
		total += i * i
	end

	local prizes = Config.Prizes
	for i = 1, ticks do
		if active[tableId] ~= token then
			return
		end
		local shown = if i == ticks then prize else prizes[(i - 1) % #prizes + 1]
		for _, pair in targets do
			self.Tables:SetPrizeLabels(pair[1], pair[2], shown)
		end
		if i < ticks then
			task.wait(spinTime * weights[i] / total)
		end
	end

	task.wait(duration - spinTime)
	if active[tableId] ~= token then
		return
	end
	active[tableId] = nil
	self.Tables:SetSpinning(tableId, false)
	if mine then
		self.UI:EndSpin(prize)
	end
end

function SpinController:Init()
	self.Tables = self.Loader:Get("TableController")
	self.UI = self.Loader:Get("DuelUIController")
	self.Loader:Get("NetController"):On(Protocol.Spin, function(tableId, data)
		if typeof(data) ~= "table" or typeof(data.Duration) ~= "number" then
			return
		end
		local prize = Util.GetPrize(data.Prize)
		if prize then
			self:_Play(tableId, prize, data.Duration)
		end
	end)
end

return SpinController
