local ReplicatedStorage = game:GetService("ReplicatedStorage")
local StarterGui = game:GetService("StarterGui")

local function make(class, props, children)
	local inst = Instance.new(class)
	for key, value in props do
		if key ~= "Parent" then
			inst[key] = value
		end
	end
	for _, child in children or {} do
		child.Parent = inst
	end
	inst.Parent = props.Parent
	return inst
end

local function corner(scale) return make("UICorner", { CornerRadius = UDim.new(scale or 0.08, 0) }) end
local function stroke() return make("UIStroke", { Thickness = 2, Color = Color3.fromRGB(80, 80, 95), Transparency = 0.2 }) end

local function label(name, position, size, text, align, props)
	local base = {
		Name = name,
		Position = position,
		Size = size,
		BackgroundTransparency = 1,
		Text = text or "",
		TextScaled = true,
		TextColor3 = Color3.new(1, 1, 1),
		FontFace = Font.fromEnum(Enum.Font.GothamBold),
		TextXAlignment = align or Enum.TextXAlignment.Center,
	}
	for key, value in props or {} do
		base[key] = value
	end
	return make("TextLabel", base, { make("UITextSizeConstraint", { MaxTextSize = 48 }) })
end

local root = ReplicatedStorage:FindFirstChild("PixelDuel") or make("Folder", { Name = "PixelDuel", Parent = ReplicatedStorage })
local remotes = root:FindFirstChild("Remotes") or make("Folder", { Name = "Remotes", Parent = root })
for _, name in { "PixelDuelEvent", "SubmitGuess" } do
	if not remotes:FindFirstChild(name) then
		make("RemoteEvent", { Name = name, Parent = remotes })
	end
end

local old = StarterGui:FindFirstChild("PixelDuelGui")
if old then old:Destroy() end

local gui = make("ScreenGui", {
	Name = "PixelDuelGui",
	ResetOnSpawn = false,
	IgnoreGuiInset = true,
	ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
	Parent = StarterGui,
})

local dark = Color3.fromRGB(20, 20, 26)

local main = make("Frame", {
	Name = "Main",
	AnchorPoint = Vector2.new(1, 0.5),
	Position = UDim2.fromScale(0.985, 0.5),
	Size = UDim2.fromScale(0.3, 0.85),
	BackgroundColor3 = dark,
	BackgroundTransparency = 0.1,
	Visible = false,
	Parent = gui,
}, { corner(0.04), stroke(), make("UIAspectRatioConstraint", { AspectRatio = 0.62 }) })

make("Frame", { Name = "Top", Position = UDim2.fromScale(0.04, 0.02), Size = UDim2.fromScale(0.92, 0.1), BackgroundTransparency = 1, Parent = main }, {
	label("P1Name", UDim2.fromScale(0, 0), UDim2.fromScale(0.38, 0.45), "Player 1", Enum.TextXAlignment.Left),
	label("P1Score", UDim2.fromScale(0, 0.45), UDim2.fromScale(0.38, 0.55), "0", Enum.TextXAlignment.Left),
	label("Round", UDim2.fromScale(0.38, 0), UDim2.fromScale(0.24, 1), "", nil, { TextColor3 = Color3.fromRGB(255, 210, 80) }),
	label("P2Name", UDim2.fromScale(0.62, 0), UDim2.fromScale(0.38, 0.45), "Player 2", Enum.TextXAlignment.Right),
	label("P2Score", UDim2.fromScale(0.62, 0.45), UDim2.fromScale(0.38, 0.55), "0", Enum.TextXAlignment.Right),
})

label("Prize", UDim2.fromScale(0.04, 0.125), UDim2.fromScale(0.92, 0.045), "Prize: ?", nil).Parent = main

make("Frame", {
	Name = "Timer",
	Position = UDim2.fromScale(0.04, 0.18),
	Size = UDim2.fromScale(0.92, 0.015),
	BackgroundColor3 = Color3.fromRGB(45, 45, 55),
	Parent = main,
}, {
	corner(1),
	make("Frame", { Name = "Fill", Size = UDim2.fromScale(0, 1), BackgroundColor3 = Color3.fromRGB(255, 190, 40) }, { corner(1) }),
})

make("Frame", {
	Name = "BoardHolder",
	AnchorPoint = Vector2.new(0.5, 0),
	Position = UDim2.fromScale(0.5, 0.21),
	Size = UDim2.fromScale(0.92, 0.57),
	BackgroundColor3 = Color3.fromRGB(150, 105, 60),
	ClipsDescendants = true,
	Parent = main,
}, {
	corner(0.03),
	make("UIAspectRatioConstraint", { AspectRatio = 1 }),
	make("ImageLabel", {
		Name = "Board",
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, 0.5),
		Size = UDim2.fromScale(0.94, 0.94),
		BackgroundColor3 = Color3.fromRGB(30, 30, 30),
		ResampleMode = Enum.ResamplerMode.Pixelated,
		ScaleType = Enum.ScaleType.Stretch,
	}),
	make("Frame", { Name = "CutV", AnchorPoint = Vector2.new(0.5, 0.5), Size = UDim2.new(0, 4, 1.2, 0), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0, ZIndex = 3, Visible = false }),
	make("Frame", { Name = "CutH", AnchorPoint = Vector2.new(0.5, 0.5), Size = UDim2.new(1.2, 0, 0, 4), BackgroundColor3 = Color3.new(1, 1, 1), BorderSizePixel = 0, ZIndex = 3, Visible = false }),
})

label("Status", UDim2.fromScale(0.04, 0.785), UDim2.fromScale(0.92, 0.05), "", nil).Parent = main

local choices = make("Frame", { Name = "Choices", Position = UDim2.fromScale(0.04, 0.84), Size = UDim2.fromScale(0.92, 0.14), BackgroundTransparency = 1, Parent = main }, {
	make("UIGridLayout", { CellSize = UDim2.fromScale(0.485, 0.46), CellPadding = UDim2.fromScale(0.03, 0.08), SortOrder = Enum.SortOrder.LayoutOrder }),
})
for i = 1, 4 do
	make("TextButton", {
		Name = "Choice" .. i,
		LayoutOrder = i,
		BackgroundColor3 = Color3.fromRGB(45, 45, 55),
		Text = "",
		TextScaled = true,
		TextColor3 = Color3.new(1, 1, 1),
		FontFace = Font.fromEnum(Enum.Font.GothamBold),
		Parent = choices,
	}, { corner(0.2), stroke(), make("UIPadding", { PaddingLeft = UDim.new(0.05, 0), PaddingRight = UDim.new(0.05, 0), PaddingTop = UDim.new(0.15, 0), PaddingBottom = UDim.new(0.15, 0) }) })
end

local spin = make("Frame", {
	Name = "Spin",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.42, 0.35),
	Size = UDim2.fromScale(0.34, 0.24),
	BackgroundColor3 = dark,
	BackgroundTransparency = 0.05,
	Visible = false,
	Parent = gui,
}, { corner(0.12), stroke(), make("UIAspectRatioConstraint", { AspectRatio = 2.2 }) })
label("Title", UDim2.fromScale(0.05, 0.05), UDim2.fromScale(0.9, 0.22), "PRIZE SPIN", nil, { TextColor3 = Color3.fromRGB(255, 210, 80) }).Parent = spin
label("Reel", UDim2.fromScale(0.05, 0.3), UDim2.fromScale(0.9, 0.42), "?", nil, { FontFace = Font.fromEnum(Enum.Font.GothamBlack) }).Parent = spin
label("Rarity", UDim2.fromScale(0.05, 0.74), UDim2.fromScale(0.9, 0.2), "", nil).Parent = spin

local result = make("Frame", {
	Name = "Result",
	AnchorPoint = Vector2.new(0.5, 0.5),
	Position = UDim2.fromScale(0.42, 0.35),
	Size = UDim2.fromScale(0.36, 0.22),
	BackgroundColor3 = dark,
	BackgroundTransparency = 0.05,
	Visible = false,
	Parent = gui,
}, { corner(0.12), stroke(), make("UIAspectRatioConstraint", { AspectRatio = 2.4 }) })
label("Title", UDim2.fromScale(0.05, 0.08), UDim2.fromScale(0.9, 0.5), "", nil, { FontFace = Font.fromEnum(Enum.Font.GothamBlack) }).Parent = result
label("Sub", UDim2.fromScale(0.05, 0.6), UDim2.fromScale(0.9, 0.3), "", nil, { TextColor3 = Color3.fromRGB(255, 210, 80) }).Parent = result

local tables = workspace:FindFirstChild("PixelDuelTables") or make("Folder", { Name = "PixelDuelTables", Parent = workspace })
local index = #tables:GetChildren() + 1
local focus = workspace.CurrentCamera.Focus.Position
local origin = CFrame.new(focus.X, 0, focus.Z)
local wood = Color3.fromRGB(150, 105, 60)

local model = make("Model", { Name = "Table" .. index })

local function part(class, name, size, cframe, props)
	local base = { Name = name, Size = size, CFrame = origin * cframe, Anchored = true, Color = wood, Material = Enum.Material.Wood, Parent = model }
	for key, value in props or {} do
		base[key] = value
	end
	return make(class, base)
end

local top = part("Part", "Top", Vector3.new(8, 1, 8), CFrame.new(0, 3.5, 0))
part("Part", "Leg", Vector3.new(1.5, 3, 1.5), CFrame.new(0, 1.5, 0))
part("Seat", "Seat1", Vector3.new(2, 1, 2), CFrame.new(0, 1.5, 6), { Color = Color3.fromRGB(170, 40, 40), Material = Enum.Material.Fabric })
part("Seat", "Seat2", Vector3.new(2, 1, 2), CFrame.new(0, 1.5, -6) * CFrame.Angles(0, math.pi, 0), { Color = Color3.fromRGB(40, 70, 170), Material = Enum.Material.Fabric })

local board = part("Part", "Board", Vector3.new(6, 0.2, 6), CFrame.new(0, 4.1, 0), { Color = Color3.fromRGB(30, 30, 30), Material = Enum.Material.SmoothPlastic, CanCollide = false })
make("SurfaceGui", { Name = "Screen", Face = Enum.NormalId.Top, SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud, PixelsPerStud = 50, LightInfluence = 0, Parent = board }, {
	make("ImageLabel", { Name = "Image", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, ResampleMode = Enum.ResamplerMode.Pixelated, ScaleType = Enum.ScaleType.Stretch }),
})

local display = part("Part", "Display", Vector3.new(1, 1, 1), CFrame.new(0, 10, 0), { Transparency = 1, CanCollide = false, CanQuery = false, CanTouch = false })
local billboard = make("BillboardGui", { Name = "Billboard", Size = UDim2.fromScale(10, 4.5), MaxDistance = 120, Parent = display })
label("Status", UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.25), "Waiting for players (0/2)", nil, { TextStrokeTransparency = 0.3 }).Parent = billboard
label("Prize", UDim2.fromScale(0, 0.27), UDim2.fromScale(1, 0.45), "?", nil, { FontFace = Font.fromEnum(Enum.Font.GothamBlack), TextStrokeTransparency = 0.3 }).Parent = billboard
label("Rarity", UDim2.fromScale(0, 0.74), UDim2.fromScale(1, 0.24), "Sit down to spin!", nil, { TextStrokeTransparency = 0.3 }).Parent = billboard

model.PrimaryPart = top
model.Parent = tables

print("[PixelDuel] Setup complete: Remotes, PixelDuelGui and " .. model.Name)
