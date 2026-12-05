# PUSH Virtual PC — MCPE

A Windows 7-inspired virtual-computer interface prototype for Minecraft Bedrock Edition.

## Current prototype
- Desktop-style menu opened with /scriptevent pushpc:open
- Start menu and app shortcuts
- Simulated browser with built-in demo pages
- Notepad, calculator, file explorer, and system information

## Important limitation
This is an in-game interface simulation, not a real Windows installation. Minecraft Bedrock add-ons cannot embed a normal web browser or display arbitrary live websites inside their forms. The browser here displays built-in demo pages only.

## Install
1. Download this repository as a ZIP.
2. Import the behavior pack into Minecraft Bedrock.
3. Activate PUSH Virtual PC in a test world.
4. In chat, run: /scriptevent pushpc:open

Test in a copy of your world first.

## Structure
- behavior_pack/manifest.json
- behavior_pack/scripts/main.js

This is an original implementation inspired by classic desktop interfaces. It does not include Win7 Simu source code or assets.
