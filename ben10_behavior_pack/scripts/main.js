import { world, system, Player, ItemStack, EquipmentSlot } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";

// ── Alien definitions ────────────────────────────────────────────────────────

const BEN_ALIENS = [
  {
    id: "heatblast",
    name: "Heatblast",
    effects: [
      { effect: "fire_resistance", duration: 600, amplifier: 0 },
      { effect: "strength", duration: 600, amplifier: 1 },
    ],
    onFire: true,
    armor: { head: "minecraft:golden_helmet", chest: "minecraft:golden_chestplate", legs: "minecraft:golden_leggings", feet: "minecraft:golden_boots" },
    description: "Fire elemental Pyronite",
  },
  {
    id: "fourarms",
    name: "Four Arms",
    effects: [
      { effect: "strength", duration: 600, amplifier: 4 },
      { effect: "resistance", duration: 600, amplifier: 2 },
      { effect: "jump_boost", duration: 600, amplifier: 2 },
    ],
    armor: { head: "minecraft:iron_helmet", chest: "minecraft:iron_chestplate", legs: "minecraft:iron_leggings", feet: "minecraft:iron_boots" },
    description: "Powerful Tetramand brawler",
  },
  {
    id: "xlr8",
    name: "XLR8",
    effects: [
      { effect: "speed", duration: 600, amplifier: 9 },
      { effect: "jump_boost", duration: 600, amplifier: 3 },
    ],
    armor: { head: "minecraft:chainmail_helmet", chest: "minecraft:chainmail_chestplate", legs: "minecraft:chainmail_leggings", feet: "minecraft:chainmail_boots" },
    description: "Ultra-fast Kineceleran",
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    effects: [
      { effect: "resistance", duration: 600, amplifier: 4 },
      { effect: "strength", duration: 600, amplifier: 2 },
    ],
    armor: { head: "minecraft:diamond_helmet", chest: "minecraft:diamond_chestplate", legs: "minecraft:diamond_leggings", feet: "minecraft:diamond_boots" },
    description: "Crystal Petrosapien warrior",
  },
  {
    id: "greymatter",
    name: "Grey Matter",
    effects: [
      { effect: "speed", duration: 600, amplifier: 1 },
      { effect: "jump_boost", duration: 600, amplifier: 5 },
      { effect: "slow_falling", duration: 600, amplifier: 0 },
    ],
    armor: { head: "minecraft:leather_helmet", chest: "minecraft:leather_chestplate", legs: "minecraft:leather_leggings", feet: "minecraft:leather_boots" },
    description: "Tiny genius Galvan",
  },
  {
    id: "stinkfly",
    name: "Stinkfly",
    effects: [
      { effect: "levitation", duration: 600, amplifier: 0 },
      { effect: "speed", duration: 600, amplifier: 2 },
    ],
    armor: { head: "minecraft:leather_helmet", chest: "minecraft:chainmail_chestplate", legs: "minecraft:leather_leggings", feet: "minecraft:leather_boots" },
    description: "Flying Lepidopterran",
  },
  {
    id: "ghostfreak",
    name: "Ghostfreak",
    effects: [
      { effect: "levitation", duration: 600, amplifier: 0 },
      { effect: "invisibility", duration: 600, amplifier: 0 },
      { effect: "resistance", duration: 600, amplifier: 2 },
    ],
    armor: { head: "minecraft:chainmail_helmet", chest: "minecraft:chainmail_chestplate", legs: "minecraft:chainmail_leggings", feet: "minecraft:chainmail_boots" },
    description: "Phase-shifting Ectonurite",
  },
  {
    id: "wildmutt",
    name: "Wildmutt",
    effects: [
      { effect: "speed", duration: 600, amplifier: 4 },
      { effect: "jump_boost", duration: 600, amplifier: 4 },
      { effect: "strength", duration: 600, amplifier: 1 },
    ],
    armor: { head: "minecraft:leather_helmet", chest: "minecraft:leather_chestplate", legs: "minecraft:iron_leggings", feet: "minecraft:iron_boots" },
    description: "Feral Vulpimancer tracker",
  },
  {
    id: "ripjaws",
    name: "Ripjaws",
    effects: [
      { effect: "water_breathing", duration: 600, amplifier: 0 },
      { effect: "strength", duration: 600, amplifier: 2 },
      { effect: "speed", duration: 600, amplifier: 1 },
    ],
    armor: { head: "minecraft:diamond_helmet", chest: "minecraft:diamond_chestplate", legs: "minecraft:chainmail_leggings", feet: "minecraft:chainmail_boots" },
    description: "Aquatic Piscciss Volann",
  },
  {
    id: "upgrade",
    name: "Upgrade",
    effects: [
      { effect: "resistance", duration: 600, amplifier: 3 },
      { effect: "regeneration", duration: 600, amplifier: 1 },
    ],
    armor: { head: "minecraft:netherite_helmet", chest: "minecraft:netherite_chestplate", legs: "minecraft:netherite_leggings", feet: "minecraft:netherite_boots" },
    description: "Tech-merging Galvanic Mechamorph",
  },
];

const KEVIN_VILLAINS = [
  {
    id: "vilgax",
    name: "Vilgax",
    effects: [
      { effect: "strength", duration: 600, amplifier: 9 },
      { effect: "resistance", duration: 600, amplifier: 4 },
      { effect: "health_boost", duration: 600, amplifier: 9 },
      { effect: "regeneration", duration: 600, amplifier: 1 },
    ],
    armor: { head: "minecraft:netherite_helmet", chest: "minecraft:netherite_chestplate", legs: "minecraft:netherite_leggings", feet: "minecraft:netherite_boots" },
    description: "Conqueror of ten worlds, Chimera Sui Generis warlord",
  },
  {
    id: "charmcaster",
    name: "Charmcaster",
    effects: [
      { effect: "strength", duration: 600, amplifier: 2 },
      { effect: "levitation", duration: 600, amplifier: 1 },
      { effect: "speed", duration: 600, amplifier: 1 },
      { effect: "instant_health", duration: 1, amplifier: 4 },
    ],
    armor: { head: "minecraft:golden_helmet", chest: "minecraft:golden_chestplate", legs: "minecraft:golden_leggings", feet: "minecraft:golden_boots" },
    description: "Sorcerer from Ledgerdomain",
  },
  {
    id: "hex",
    name: "Hex",
    effects: [
      { effect: "levitation", duration: 600, amplifier: 2 },
      { effect: "strength", duration: 600, amplifier: 3 },
      { effect: "resistance", duration: 600, amplifier: 1 },
      { effect: "instant_health", duration: 1, amplifier: 3 },
    ],
    armor: { head: "minecraft:chainmail_helmet", chest: "minecraft:iron_chestplate", legs: "minecraft:chainmail_leggings", feet: "minecraft:chainmail_boots" },
    description: "Master mage seeking ultimate power",
  },
  {
    id: "bugeye",
    name: "Bugeye",
    effects: [
      { effect: "speed", duration: 600, amplifier: 5 },
      { effect: "jump_boost", duration: 600, amplifier: 3 },
      { effect: "strength", duration: 600, amplifier: 1 },
    ],
    armor: { head: "minecraft:iron_helmet", chest: "minecraft:chainmail_chestplate", legs: "minecraft:iron_leggings", feet: "minecraft:iron_boots" },
    description: "Insectoid villain with compound vision",
  },
];

// ── State tracking ───────────────────────────────────────────────────────────

/** @type {Map<string, {form: string, isAlien: boolean, index: number, savedArmor: object|null}>} */
const playerState = new Map();

const ARMOR_SLOTS = [EquipmentSlot.Head, EquipmentSlot.Chest, EquipmentSlot.Legs, EquipmentSlot.Feet];

// ── Helpers ──────────────────────────────────────────────────────────────────

function clearAlienEffects(player) {
  const allEffectIds = [
    "speed", "strength", "resistance", "fire_resistance", "jump_boost",
    "levitation", "invisibility", "water_breathing", "regeneration",
    "health_boost", "slow_falling", "instant_health",
  ];
  for (const eff of allEffectIds) {
    try { player.removeEffect(eff); } catch (_) {}
  }
  try { player.extinguishFire(false); } catch (_) {}
}

function saveAndEquipArmor(player, armorDef) {
  const equip = player.getComponent("minecraft:equippable");
  if (!equip) return null;

  const saved = {};
  for (const slot of ARMOR_SLOTS) {
    saved[slot] = equip.getEquipment(slot) ?? null;
  }

  const slotMap = {
    [EquipmentSlot.Head]:  armorDef.head,
    [EquipmentSlot.Chest]: armorDef.chest,
    [EquipmentSlot.Legs]:  armorDef.legs,
    [EquipmentSlot.Feet]:  armorDef.feet,
  };
  for (const slot of ARMOR_SLOTS) {
    try {
      equip.setEquipment(slot, slotMap[slot] ? new ItemStack(slotMap[slot]) : undefined);
    } catch (_) {}
  }

  return saved;
}

function restoreArmor(player, savedArmor) {
  if (!savedArmor) return;
  const equip = player.getComponent("minecraft:equippable");
  if (!equip) return;

  for (const slot of ARMOR_SLOTS) {
    try {
      equip.setEquipment(slot, savedArmor[slot] ?? undefined);
    } catch (_) {}
  }
}

function applyForm(player, form) {
  clearAlienEffects(player);

  for (const e of form.effects) {
    player.addEffect(e.effect, e.duration * 20, { amplifier: e.amplifier, showParticles: true });
  }
  if (form.onFire) {
    player.setOnFire(30, false);
  }

  const savedArmor = saveAndEquipArmor(player, form.armor);
  const state = playerState.get(player.id);
  if (state) state.savedArmor = savedArmor;

  player.sendMessage(`§aOmnitrix activated: §e${form.name}§r — ${form.description}`);
}

function revertToHuman(player) {
  clearAlienEffects(player);

  const state = playerState.get(player.id);
  if (state) {
    restoreArmor(player, state.savedArmor);
    state.isAlien = false;
    state.savedArmor = null;
  }

  player.sendMessage("§cOmnitrix timed out — reverting to human form.");
}

// ── UI helpers ───────────────────────────────────────────────────────────────

async function showBenOmnitrixMenu(player) {
  const form = new ActionFormData()
    .title("§2Ben's Omnitrix")
    .body("§7Select an alien form:\n§cPress the omnitrix again to revert.");

  for (const alien of BEN_ALIENS) {
    form.button(`§a${alien.name}\n§7${alien.description}`);
  }
  form.button("§cCancel");

  const response = await form.show(player);
  if (response.canceled || response.selection === BEN_ALIENS.length) return;

  const chosen = BEN_ALIENS[response.selection];
  playerState.set(player.id, { form: chosen.id, isAlien: true, index: response.selection, savedArmor: null });
  applyForm(player, chosen);

  system.runTimeout(() => {
    const st = playerState.get(player.id);
    if (st && st.isAlien && st.form === chosen.id) revertToHuman(player);
  }, 600);
}

async function showKevinOmnitrixMenu(player) {
  const form = new ActionFormData()
    .title("§4Kevin's Omnitrix")
    .body("§7Select a villain form:\n§cPress the omnitrix again to revert.");

  for (const villain of KEVIN_VILLAINS) {
    form.button(`§c${villain.name}\n§7${villain.description}`);
  }
  form.button("§cCancel");

  const response = await form.show(player);
  if (response.canceled || response.selection === KEVIN_VILLAINS.length) return;

  const chosen = KEVIN_VILLAINS[response.selection];
  playerState.set(player.id, { form: chosen.id, isAlien: true, index: response.selection, savedArmor: null });
  applyForm(player, chosen);

  system.runTimeout(() => {
    const st = playerState.get(player.id);
    if (st && st.isAlien && st.form === chosen.id) revertToHuman(player);
  }, 600);
}

// ── Event handlers ───────────────────────────────────────────────────────────

world.beforeEvents.itemUse.subscribe((event) => {
  const { source: player, itemStack } = event;
  if (!(player instanceof Player)) return;

  const isBenOmnitrix = itemStack.typeId === "ben10:omnitrix";
  const isKevinOmnitrix = itemStack.typeId === "ben10:kevin_omnitrix";
  if (!isBenOmnitrix && !isKevinOmnitrix) return;

  event.cancel = true;

  const state = playerState.get(player.id);
  if (state?.isAlien) {
    // Revert must happen outside the before event to allow entity mutations
    system.run(() => revertToHuman(player));
    return;
  }

  system.run(() => {
    if (isBenOmnitrix) showBenOmnitrixMenu(player);
    else showKevinOmnitrixMenu(player);
  });
});

// Keep alien form name visible in actionbar while transformed
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const state = playerState.get(player.id);
    if (!state?.isAlien) continue;
    const allForms = [...BEN_ALIENS, ...KEVIN_VILLAINS];
    const form = allForms.find((f) => f.id === state.form);
    if (form) {
      player.onScreenDisplay.setActionBar(`§aActive form: §e${form.name} §7(use omnitrix to revert)`);
    }
  }
}, 40);

// Clean up state when player leaves
world.afterEvents.playerLeave.subscribe(({ playerId }) => {
  playerState.delete(playerId);
});
