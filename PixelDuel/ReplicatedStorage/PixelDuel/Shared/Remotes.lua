local Config = require(script.Parent.Parent.Config)

local folder = script.Parent.Parent:WaitForChild(Config.Network.RemotesFolder)

return {
	Event = folder:WaitForChild(Config.Network.EventName) :: RemoteEvent,
	Guess = folder:WaitForChild(Config.Network.GuessName) :: RemoteEvent,
}
