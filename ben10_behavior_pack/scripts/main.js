import { world, system, Player } from "@minecraft/server";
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
    description: "Powerful Tetramand brawler",
  },
  {
    id: "xlr8",
    name: "XLR8",
    effects: [
      { effect: "speed", duration: 600, amplifier: 9 },
      { effect: "jump_boost", duration: 600, amplifier: 3 },
    ],
    description: "Ultra-fast Kineceleran",
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    effects: [
      { effect: "resistance", duration: 600, amplifier: 4 },
      { effect: "strength", duration: 600, amplifier: 2 },
    ],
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
    description: "Tiny genius Galvan",
  },
  {
    id: "stinkfly",
    name: "Stinkfly",
    effects: [
      { effect: "levitation", duration: 600, amplifier: 0 },
      { effect: "speed", duration: 600, amplifier: 2 },
    ],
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
    description: "Aquatic Piscciss Volann",
  },
  {
    id: "upgrade",
    name: "Upgrade",
    effects: [
      { effect: "resistance", duration: 600, amplifier: 3 },
      { effect: "regeneration", duration: 600, amplifier: 1 },
    ],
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
    description: "Insectoid villain with compound vision",
  },
];

// ── State tracking ───────────────────────────────────────────────────────────

/** @type {Map<string, {form: string, isAlien: boolean, index: number}>} */
const playerState = new Map();

// ── Helpers ──────────────────────────────────────────────────────────────────

function clearAlienEffects(player) {
  const allEffectIds = [
    "speed", "strength", "resistance", "fire_resistance", "jump_boost",
    "levitation", "invisibility", "water_breathing", "regeneration",
    "health_boost", "slow_falling", "instant_health",
  ];
  for (const eff of allEffectIds) {
    try {
      player.removeEffect(eff);
    } catch (_) {}
  }
  try {
    player.extinguishFire(false);
  } catch (_) {}
}

function applyForm(player, form) {
  clearAlienEffects(player);
  for (const e of form.effects) {
    player.addEffect(e.effect, e.duration * 20, {
      amplifier: e.amplifier,
      showParticles: true,
    });
  }
  if (form.onFire) {
    player.setOnFire(30, false);
  }
  player.sendMessage(`§aOmnitrix activated: §e${form.name}§r — ${form.description}`);
}

function revertToHuman(player) {
  clearAlienEffects(player);
  const state = playerState.get(player.id);
  if (state) {
    state.isAlien = false;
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
  playerState.set(player.id, { form: chosen.id, isAlien: true, index: response.selection });
  applyForm(player, chosen);

  // Auto-revert after 30 seconds
  system.runTimeout(() => {
    const st = playerState.get(player.id);
    if (st && st.isAlien && st.form === chosen.id) {
      revertToHuman(player);
    }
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
  playerState.set(player.id, { form: chosen.id, isAlien: true, index: response.selection });
  applyForm(player, chosen);

  system.runTimeout(() => {
    const st = playerState.get(player.id);
    if (st && st.isAlien && st.form === chosen.id) {
      revertToHuman(player);
    }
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

  // If already transformed, pressing the omnitrix reverts
  if (state?.isAlien) {
    revertToHuman(player);
    return;
  }

  system.run(() => {
    if (isBenOmnitrix) {
      showBenOmnitrixMenu(player);
    } else {
      showKevinOmnitrixMenu(player);
    }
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
