/**
 * Vanilla Minecraft compass used as the teleport menu item.
 * No custom item identifier or resource-pack texture is used, so it renders
 * with the built-in compass artwork on every Bedrock platform (including PS).
 */
export const COMPASS_ID = "minecraft:compass";

export function compassItemId() {
  return COMPASS_ID;
}

export function isCompassItem(item) {
  if (item?.typeId !== COMPASS_ID) return false;

  // The teleport compass is still the vanilla compass, but it is distinguished
  // by Bedrock's keep-on-death item component. Ordinary compasses must never
  // open the teleport menu.
  try {
    if (item.keepOnDeath === true) return true;
  } catch {
    // Fall through to the component API for versions exposing it there.
  }

  try {
    return item.getComponent("minecraft:keep_on_death") !== undefined;
  } catch {
    return false;
  }
}

function containerOf(player) {
  try {
    return player.getComponent("minecraft:inventory")?.container;
  } catch {
    return undefined;
  }
}

export function hasCompass(player) {
  const container = containerOf(player);
  if (!container) return false;
  for (let slot = 0; slot < container.size; slot += 1) {
    try {
      if (isCompassItem(container.getItem(slot))) return true;
    } catch {
      // Continue scanning inventory slots.
    }
  }
  return false;
}

/** Give the vanilla compass with enchantment glint and keep-on-death. */
export function ensureCompass(player) {
  if (hasCompass(player)) return false;

  try {
    // Item components are attached by /give; keep_on_death prevents the item
    // from dropping when the player dies, and glint gives the normal purple shine.
    const name = String(player.name ?? "");
    if (!/^[A-Za-z0-9_]{1,16}$/.test(name)) throw new Error("Unsupported player name for /give");
    player.dimension.runCommand(
      `give "${name}" minecraft:compass 1 0 {"minecraft:keep_on_death":{},"minecraft:glint":{}}`,
    );
    return true;
  } catch (error) {
    console.warn(`[BlissTP] Could not give the protected enchanted compass by command: ${error}`);
  }

  // Do not hand out an ordinary compass as a fallback: it would not carry the
  // keep-on-death marker and must never be treated as the teleport compass.
  return false;
}
