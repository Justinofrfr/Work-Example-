local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Remotes = require(ReplicatedStorage:WaitForChild("PixelDuel"):WaitForChild("Shared"):WaitForChild("Remotes"))

local NetController = {}

local handlers: { [string]: { (string, any) -> () } } = {}

function NetController:On(messageType: string, handler: (string, any) -> ())
	local list = handlers[messageType]
	if not list then
		list = {}
		handlers[messageType] = list
	end
	table.insert(list, handler)
end

function NetController:SubmitGuess(index: number)
	Remotes.Guess:FireServer(index)
end

function NetController:Start()
	Remotes.Event.OnClientEvent:Connect(function(messageType, tableId, data)
		local list = handlers[messageType]
		if not list or typeof(tableId) ~= "string" then
			return
		end
		for _, handler in list do
			task.spawn(handler, tableId, data)
		end
	end)
end

return NetController
