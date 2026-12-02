# Bliss SMP Teleport Add-on

Bedrock behavior pack for Bliss SMP. This repository contains the pack source and the vanilla-compass fix.

## Vanilla teleport compass

- Uses the built-in `minecraft:compass` item and no custom resource-pack texture.
- The menu opens only when the used compass has Bedrock's `minecraft:keep_on_death` component.
- Ordinary compasses do not open the menu.
- Players receive the protected, glinting compass through the `/give` item-components command.
- If that command fails, the pack does not substitute an ordinary compass.

The pack is version **1.10.1**. Install the behavior pack in `behavior_pack`; no resource pack is required.

## Compatibility note

JavaScript syntax was checked with Node.js. In-game behavior, the Bedrock command component format, and PlayStation rendering still require testing on a Bedrock world/server.
