/** Vanilla compass with a private lore marker; no custom item or texture. */
import { ItemStack } from "@minecraft/server";

export const COMPASS_ID = "minecraft:compass";
const MARKER = "§0BLISS_TP_COMPASS";

export function compassItemId() { return COMPASS_ID; }

export function isCompassItem(item) {
  if (item?.typeId !== COMPASS_ID) return false;
  try { return item.getLore().includes(MARKER); } catch { return false; }
}

function inventoryOf(player) {
  try { return player.getComponent("minecraft:inventory")?.container; }
  catch { return undefined; }
}

export function hasCompass(player) {
  const inventory = inventoryOf(player);
  if (!inventory) return false;
  for (let slot = 0; slot < inventory.size; slot++) {
    try { if (isCompassItem(inventory.getItem(slot))) return true; } catch {}
  }
  return false;
}

export function ensureCompass(player) {
  if (hasCompass(player)) return false;
  const inventory = inventoryOf(player);
  if (!inventory) return false;

  try {
    const name = String(player.name ?? "");
    if (!/^[A-Za-z0-9_]{1,16}$/.test(name)) throw new Error("Unsupported player name");
    const result = player.dimension.runCommand(
      `give "${name}" minecraft:compass 1 0 {"minecraft:keep_on_death":{},"minecraft:glint":{}}`,
    );
    if (result?.successCount > 0) return true;
  } catch (error) {
    console.warn(`[BlissTP] keep-on-death give command failed; using inventory fallback: ${error}`);
  }

  try {
    const special = new ItemStack("minecraft:compass", 1);
    special.setLore([MARKER, "§7Bliss teleport compass"]);
    const leftover = inventory.addItem(special);
    if (!leftover) return true;
    console.warn("[BlissTP] Inventory is full; could not add teleport compass.");
  } catch (error) {
    console.warn(`[BlissTP] Could not create teleport compass: ${error}`);
  }
  return false;
}
