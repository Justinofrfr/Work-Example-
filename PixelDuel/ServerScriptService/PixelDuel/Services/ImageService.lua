--!native
local AssetService = game:GetService("AssetService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.PixelDuel.Config)

local ImageService = {}

local cache: { [string]: any } = {}
local waiting: { [string]: { thread } } = {}

local function sampleGrid(src: buffer, width: number, height: number, grid: number): buffer
	local out = buffer.create(grid * grid * 3)
	local samples = Config.Board.SamplesPerAxis
	local bg = Config.Board.Background
	local bgR, bgG, bgB = math.floor(bg.R * 255), math.floor(bg.G * 255), math.floor(bg.B * 255)

	for gy = 0, grid - 1 do
		local y0 = gy * height // grid
		local y1 = math.max(y0, (gy + 1) * height // grid - 1)
		local stepY = math.max(1, (y1 - y0 + 1) // samples)
		for gx = 0, grid - 1 do
			local x0 = gx * width // grid
			local x1 = math.max(x0, (gx + 1) * width // grid - 1)
			local stepX = math.max(1, (x1 - x0 + 1) // samples)
			local r, g, b, a = 0, 0, 0, 0
			for y = y0, y1, stepY do
				local row = y * width
				for x = x0, x1, stepX do
					local i = (row + x) * 4
					local alpha = buffer.readu8(src, i + 3)
					if alpha > 0 then
						r += buffer.readu8(src, i) * alpha
						g += buffer.readu8(src, i + 1) * alpha
						b += buffer.readu8(src, i + 2) * alpha
						a += alpha
					end
				end
			end
			local o = (gy * grid + gx) * 3
			if a > 0 then
				buffer.writeu8(out, o, r // a)
				buffer.writeu8(out, o + 1, g // a)
				buffer.writeu8(out, o + 2, b // a)
			else
				buffer.writeu8(out, o, bgR)
				buffer.writeu8(out, o + 1, bgG)
				buffer.writeu8(out, o + 2, bgB)
			end
		end
	end
	return out
end

local function buildLevel(base: buffer, grid: number, w: number, h: number): buffer
	local out = buffer.create(w * h * 3)
	local cw, ch = grid // w, grid // h
	local count = cw * ch
	for ly = 0, h - 1 do
		for lx = 0, w - 1 do
			local r, g, b = 0, 0, 0
			for y = ly * ch, ly * ch + ch - 1 do
				for x = lx * cw, lx * cw + cw - 1 do
					local i = (y * grid + x) * 3
					r += buffer.readu8(base, i)
					g += buffer.readu8(base, i + 1)
					b += buffer.readu8(base, i + 2)
				end
			end
			local o = (ly * w + lx) * 3
			buffer.writeu8(out, o, r // count)
			buffer.writeu8(out, o + 1, g // count)
			buffer.writeu8(out, o + 2, b // count)
		end
	end
	return out
end

local function load(content: string)
	local ok, image = pcall(AssetService.CreateEditableImageAsync, AssetService, Content.fromUri(content))
	if not ok or not image then
		warn(`[PixelDuel] Could not load image {content}: {image}`)
		return false
	end

	local size = image.Size
	local pixels = image:ReadPixelsBuffer(Vector2.zero, size)
	image:Destroy()

	local grid = Config.Board.MaxGrid
	local base = sampleGrid(pixels, size.X, size.Y, grid)
	local levels = table.create(#Config.Board.Levels)
	for index, level in Config.Board.Levels do
		levels[index] = { W = level[1], H = level[2], Data = buildLevel(base, grid, level[1], level[2]) }
	end
	return table.freeze(levels)
end

function ImageService:Init()
	local grid = Config.Board.MaxGrid
	assert(grid >= 1 and grid <= 1024, "[PixelDuel] Board.MaxGrid must be 1-1024")
	for _, level in Config.Board.Levels do
		local w, h = level[1], level[2]
		assert(w >= 1 and h >= 1 and w <= grid and h <= grid, "[PixelDuel] Level size out of range")
		assert(grid % w == 0 and grid % h == 0, `[PixelDuel] Level {w}x{h} must divide MaxGrid {grid}`)
	end
	if #Config.Images < Config.Round.ChoiceCount then
		warn(`[PixelDuel] Only {#Config.Images} images configured, ChoiceCount is {Config.Round.ChoiceCount}`)
	end
end

function ImageService:Start()
	for _, entry in Config.Images do
		task.spawn(self.Get, self, entry.Content)
	end
end

function ImageService:Get(content: string)
	local cached = cache[content]
	if cached ~= nil then
		return cached or nil
	end

	local queue = waiting[content]
	if queue then
		table.insert(queue, coroutine.running())
		return coroutine.yield()
	end

	waiting[content] = {}
	local ok, result = pcall(load, content)
	if not ok then
		warn(`[PixelDuel] Image processing failed for {content}: {result}`)
		result = false
	end
	cache[content] = result
	local threads = waiting[content]
	waiting[content] = nil
	for _, thread in threads do
		task.spawn(thread, result or nil)
	end
	return result or nil
end

return ImageService
