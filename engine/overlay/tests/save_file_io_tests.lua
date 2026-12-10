-- SaveFileIO's reader, as the embedding host's `load` reaches it.
--
-- The host hands the importer the cartridge's BYTES (main.lua reads
-- host/import_save.sav and passes what it read). Upstream's readSource took a
-- string as bytes only at exactly 32768 long and as a file name otherwise,
-- which was right for every Game Boy save and for upstream's own launcher,
-- which passes a Gen 3 save as a picker path. A Gen 3 flash from the host is
-- 128 KiB: it was opened as a file name, failed, and the error quoted every
-- byte back to the host.
package.path = "./?.lua;./?/init.lua;" .. package.path
love = love or require("tests.love_stub")

local S = require("tests.harness").suite("save file io")
local check = S.check
local SaveFileIO = require("src.import.SaveFileIO")
local read = SaveFileIO._readSource

local flash = string.rep("\255", 0x1000) .. string.rep("\0", 0x1F000)
local got, err = read(flash)
check(got == flash, "a 128 KiB flash image is read as the image, not as a file name: " .. tostring(err))

local trailered = flash .. string.rep("\90", 16)
check(read(trailered) == trailered, "and so is one with an emulator's clock trailer")

local sram = string.rep("\1", 32768)
check(read(sram) == sram, "a 32 KiB Game Boy SRAM image still reads as itself")

local short = "abc\0def"
check(read(short) == short, "a string holding a NUL byte is never a path")

local missing, why = read("/no/such/dir/picked.sav")
check(missing == nil and type(why) == "string" and why:find("could not read the save file", 1, true) ~= nil,
  "a real path that does not exist still fails as a path")
check(#why < 200, "and its error stays a sentence, not a dump")

S.finish()
