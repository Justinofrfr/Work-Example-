local Loader = {}
Loader.__index = Loader

function Loader.new()
	return setmetatable({ _modules = {}, _order = {} }, Loader)
end

function Loader:Add(container: Instance)
	for _, child in container:GetChildren() do
		if child:IsA("ModuleScript") then
			local module = require(child)
			module.Loader = self
			self._modules[child.Name] = module
			table.insert(self._order, child.Name)
		end
	end
	return self
end

function Loader:Get(name: string)
	local module = self._modules[name]
	if not module then
		error(`[PixelDuel] Module "{name}" is not loaded`, 2)
	end
	return module
end

function Loader:Start()
	for _, name in self._order do
		local module = self._modules[name]
		if type(module.Init) == "function" then
			module:Init()
		end
	end
	for _, name in self._order do
		local module = self._modules[name]
		if type(module.Start) == "function" then
			task.spawn(module.Start, module)
		end
	end
end

return Loader
