--!native
local AssetService = game:GetService("AssetService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("PixelDuel")
local Config = require(Shared:WaitForChild("Config"))
local Protocol = require(Shared:WaitForChild("Shared"):WaitForChild("Protocol"))

local BoardController = {}

local GRID = Config.Board.MaxGrid
local images: { [string]: EditableImage } = {}
local scratch = buffer.create(GRID * GRID * 4)

local function getScreen(tableId: string): ImageLabel?
	local folder = workspace:FindFirstChild(Config.Tables.FolderName)
	local model = folder and folder:FindFirstChild(tableId)
	local board = model and model:FindFirstChild(Config.Tables.BoardPartName, true)
	local gui = board and board:FindFirstChild(Config.Tables.ScreenName)
	local image = gui and gui:FindFirstChild("Image")
	return if image and image:IsA("ImageLabel") then image else nil
end

local function expand(src: buffer, w: number, h: number)
	for y = 0, GRID - 1 do
		local row = (y * h // GRID) * w
		for x = 0, GRID - 1 do
			local s = (row + x * w // GRID) * 3
			local d = (y * GRID + x) * 4
			buffer.writeu8(scratch, d, buffer.readu8(src, s))
			buffer.writeu8(scratch, d + 1, buffer.readu8(src, s + 1))
			buffer.writeu8(scratch, d + 2, buffer.readu8(src, s + 2))
			buffer.writeu8(scratch, d + 3, 255)
		end
	end
end

local function getImage(tableId: string): EditableImage?
	local image = images[tableId]
	if image then
		return image
	end
	image = AssetService:CreateEditableImage({ Size = Vector2.new(GRID, GRID) })
	if image then
		images[tableId] = image
	end
	return image
end

function BoardController:Clear(tableId: string)
	local image = images[tableId]
	images[tableId] = nil
	local screen = getScreen(tableId)
	if screen then
		screen.ImageContent = Content.none
	end
	if image then
		image:Destroy()
	end
end

function BoardController:_OnBoard(tableId: string, data)
	if typeof(data) ~= "table" or typeof(data.Data) ~= "buffer" then
		return
	end
	local w, h = data.W, data.H
	if typeof(w) ~= "number" or typeof(h) ~= "number" or w < 1 or h < 1 or w > GRID or h > GRID then
		return
	end
	if buffer.len(data.Data) ~= w * h * 3 then
		return
	end

	local image = getImage(tableId)
	if not image then
		return
	end
	expand(data.Data, w, h)
	image:WritePixelsBuffer(Vector2.zero, image.Size, scratch)

	local content = Content.fromObject(image)
	local screen = getScreen(tableId)
	if screen and screen.ImageContent.Object ~= image then
		screen.ImageContent = content
	end
	if self.UI:GetTableId() == tableId then
		self.UI:ShowBoard(content, w, h)
	end
end

function BoardController:Init()
	self.UI = self.Loader:Get("DuelUIController")
	local net = self.Loader:Get("NetController")

	net:On(Protocol.Board, function(tableId, data)
		self:_OnBoard(tableId, data)
	end)

	net:On(Protocol.Reveal, function(tableId, data)
		if typeof(data) ~= "table" or typeof(data.Image) ~= "string" then
			return
		end
		local screen = getScreen(tableId)
		if screen then
			screen.ImageContent = Content.fromUri(data.Image)
		end
	end)

	net:On(Protocol.Table, function(tableId, data)
		if typeof(data) == "table" and data.State == "Idle" then
			self:Clear(tableId)
		end
	end)
end

return BoardController
