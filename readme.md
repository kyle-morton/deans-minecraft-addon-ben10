# Ben 10 Add-On — Minecraft Bedrock Edition

Transform into aliens with Ben's Omnitrix or become a villain with Kevin's Omnitrix.

## Installation

### Option A — Double-click import (easiest)
1. Run `.\package.ps1` from PowerShell in this folder — creates `dist/ben10_addon.mcaddon`
2. Double-click `ben10_addon.mcaddon` — Minecraft opens and imports both packs automatically
3. Create or open a world → **Edit** → enable both packs under **Resource Packs** and **Behavior Packs**
4. No experiments required — uses stable scripting APIs (Bedrock 1.21.0+)

### Option B — Manual copy
Copy the two folders directly into Minecraft's add-on directories:

| Folder | Destination |
|---|---|
| `ben10_behavior_pack` | `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\development_behavior_packs` |
| `ben10_resource_pack` | `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\development_resource_packs` |

## In-game setup

```
/function setup
```

This gives you both Omnitrixes and prints a welcome message.  
You can also grab them individually:

```
/function give_omnitrix
/function give_kevin_omnitrix
```

## How to use

| Action | Result |
|---|---|
| **Right-click** Omnitrix (held in hand) | Opens alien selection menu |
| Select an alien | Transform + gain its powers for 30 seconds |
| **Right-click** again while transformed | Revert to human immediately |
| Auto-timeout | Reverts after 30 seconds automatically |

## Ben's Aliens

| Alien | Powers |
|---|---|
| **Heatblast** | Fire resistance, Strength II, sets self on fire |
| **Four Arms** | Strength V, Resistance III, Jump Boost III |
| **XLR8** | Speed X, Jump Boost IV |
| **Diamondhead** | Resistance V, Strength III |
| **Grey Matter** | Speed II, Jump Boost VI, Slow Falling |
| **Stinkfly** | Levitation (flight), Speed III |
| **Ghostfreak** | Levitation, Invisibility, Resistance III |
| **Wildmutt** | Speed V, Jump Boost V, Strength II |
| **Ripjaws** | Water Breathing, Strength III, Speed II |
| **Upgrade** | Resistance IV, Regeneration II |

## Kevin's Villains

| Villain | Powers |
|---|---|
| **Vilgax** | Strength X, Resistance V, Health Boost X, Regeneration II |
| **Charmcaster** | Strength III, Levitation II, Speed II, Instant Health |
| **Hex** | Levitation III, Strength IV, Resistance II, Instant Health |
| **Bugeye** | Speed VI, Jump Boost IV, Strength II |

## Requirements

- Minecraft Bedrock Edition 1.21.0+

## Customizing

All alien/villain definitions live in [ben10_behavior_pack/scripts/main.js](ben10_behavior_pack/scripts/main.js) — edit the `BEN_ALIENS` and `KEVIN_VILLAINS` arrays to add more forms, tweak effect amplifiers, or change the transform duration (default `600` ticks = 30 seconds).

## Textures

Placeholder item textures are included. Drop your own 16×16 PNGs into `ben10_resource_pack/textures/items/` named `omnitrix.png` and `kevin_omnitrix.png` to replace them.
