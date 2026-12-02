# Bliss SMP Teleport Add-on

Minecraft Bedrock teleport behavior pack for Bliss SMP.

This repository currently contains the pack manifest and the vanilla-compass detection/giving implementation for the PlayStation visibility fix. The complete MCADDON package is assembled from the behavior-pack scripts.

## Vanilla teleport compass

- Uses the built-in minecraft:compass item; no custom item identifier or resource-pack texture.
- The teleport menu opens only for a vanilla compass carrying Bedrock's minecraft:keep_on_death component.
- Ordinary compasses do not open the menu.
- The special compass is given with keep-on-death and glint item components.
- If the protected compass cannot be issued, the pack does not silently substitute a normal compass.

Pack version: 1.10.1.

## Testing status

All JavaScript files from the uploaded add-on passed Node.js syntax checks. The Bedrock item-component command, keep-on-death detection, and PlayStation rendering still need an in-game test; they have not been verified on a live Bedrock server.
