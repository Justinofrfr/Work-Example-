local Config = require(script.Parent.Parent.Config)

local Util = {}

function Util.Shuffle<T>(list: { T }, rng: Random): { T }
	for i = #list, 2, -1 do
		local j = rng:NextInteger(1, i)
		list[i], list[j] = list[j], list[i]
	end
	return list
end

function Util.TotalWeight(): number
	local total = 0
	for _, prize in Config.Prizes do
		total += prize.Weight
	end
	return total
end

function Util.WeightedPrize(rng: Random)
	local roll = rng:NextNumber() * Util.TotalWeight()
	for _, prize in Config.Prizes do
		roll -= prize.Weight
		if roll <= 0 then
			return prize
		end
	end
	return Config.Prizes[#Config.Prizes]
end

function Util.GetPrize(id: string?)
	for _, prize in Config.Prizes do
		if prize.Id == id then
			return prize
		end
	end
	return nil
end

function Util.Chance(prize): number
	return prize.Weight / Util.TotalWeight() * 100
end

function Util.FormatNumber(value: number): string
	local text = tostring(math.floor(value))
	local formatted = text:reverse():gsub("(%d%d%d)", "%1,"):reverse()
	return (formatted:gsub("^,", ""))
end

function Util.FormatPrize(prize): string
	return Config.Currency.Prefix .. Util.FormatNumber(prize.Amount)
end

function Util.FormatChance(prize): string
	return string.format("%.3g%%", Util.Chance(prize))
end

return Util
