local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Loader = require(ReplicatedStorage.PixelDuel.Shared.Loader)

Loader.new():Add(script.Parent.Services):Start()
