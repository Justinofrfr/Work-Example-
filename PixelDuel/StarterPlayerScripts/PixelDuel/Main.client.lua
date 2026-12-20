local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Loader = require(ReplicatedStorage:WaitForChild("PixelDuel"):WaitForChild("Shared"):WaitForChild("Loader"))

Loader.new():Add(script.Parent:WaitForChild("Controllers")):Start()
