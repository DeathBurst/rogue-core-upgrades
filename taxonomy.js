export const TAG_TAXONOMY = {
  STATUS: {
    Any: {
      Stun: {},
      Slow: {},
      "All-Elemental": {
        Fire: {},
        Ice: {},
        Electric: {},
        Poison: {},
        Acid: {},
        Rad: {},
      }
    }
  },

  SURVIVABILITY: {
    Block: {},
    "Damage Resistance": {},
    "Stone Skin": {},
    Armor: {},
    Health: {},
    Revive: {}
  },
  DAMAGE: {
    "Raw damage": {},
    Melee: {Pickaxe: {}},
    Crit: {},
    Weakpoint: {},
    Explosion: {},
    Grenade: {},
    Ability: {},
    "CDR / Reload": {}
  },
  "MOBILITY & POSITIONING": {
    Mobility: {},
    Interactions: {}
  },
  RISKY: {},
  TEAMWORK: {},
  OTHER: {
    Ammo: {},
  }
};

export const CATEGORY_ICONS = {
  // STATUS
  Stun: {
    src: "icons/cat-stun.png",
    label: "Stun"
  },
  Slow: {
    src: "icons/cat-slow.png",
    label: "Slow"
  },

  // STATUS > All-Elemental
  Fire: {
    src: "icons/element-fire.png",
    label: "Fire"
  },
  Ice: {
    src: "icons/element-ice.png",
    label: "Ice"
  },
  Electric: {
    src: "icons/element-electricity.png",
    label: "Electricity"
  },
  Poison: {
    src: "icons/element-poison.png",
    label: "Poison"
  },
  Acid: {
    src: "icons/element-acid.png",
    label: "Acid"
  },
  Rad: {
    src: "icons/element-radiation.png",
    label: "Radiation"
  },

  // SURVIVABILITY
  Block: {
    src: "icons/cat-block.png",
    label: "Block"
  },
  "Damage Resistance": {
    src: "icons/cat-damage-resistance.png",
    label: "Damage Resistance"
  },
  "Stone Skin": {
    src: "icons/cat-stone-skin.png",
    label: "Stone Skin"
  },
  Armor: {
    src: "icons/cat-armor.png",
    label: "Armor"
  },
  Health: {
    src: "icons/cat-health.png",
    label: "Health"
  },
  Revive: {
    src: "icons/cat-revive.png",
    label: "Revive"
  },

  // DAMAGE
  "Raw damage": {
    src: "icons/cat-raw-damage.png",
    label: "Raw damage"
  },
  Melee: {
    src: "icons/cat-melee.png",
    label: "Melee"
  },
  Pickaxe: {
    src: "icons/cat-pickaxe.png",
    label: "Pickaxe"
  },
  Crit: {
    src: "icons/cat-crit.png",
    label: "Crit"
  },
  Weakpoint: {
    src: "icons/cat-weakpoint.png",
    label: "Weakpoint"
  },
  Explosion: {
    src: "icons/cat-explosion.png",
    label: "Explosion"
  },
  Grenade: {
    src: "icons/cat-grenade.png",
    label: "Grenade"
  },
  Ability: {
    src: "icons/cat-ability.png",
    label: "Ability"
  },
  "CDR / Reload": {
    src: "icons/cat-cdr-reload.png",
    label: "CDR / Reload"
  },

  // MOBILITY & POSITIONING
  Mobility: {
    src: "icons/cat-mobility.png",
    label: "Mobility"
  },
  Interactions: {
    src: "icons/cat-interactions.png",
    label: "Interactions"
  },

  // OTHER
  Ammo: {
    src: "icons/cat-ammo.png",
    label: "Ammo"
  }
};

export const CATEGORY_LAYOUT = {
  STATUS: {
    gridArea: "status",
    layout: "tree"
  },

  SURVIVABILITY: {
    gridArea: "survivability",
    layout: "tree"
  },

  DAMAGE: {
    gridArea: "damage",
    layout: "tree"
  },

  "MOBILITY & POSITIONING": {
    gridArea: "mobility",
    layout: "tree"
  },

  RISKY: {
    gridArea: "risky",
    layout: "compact"
  },

  TEAMWORK: {
    gridArea: "teamwork",
    layout: "tree"
  },

  OTHER: {
    gridArea: "other",
    layout: "tree"
  }
};

/*
 * Chip order inside a category: lower weight first, then alphabetical.
 * Unmatched tags get weight 0 (the middle), so sources lead and triggers trail.
 */
export const TAG_SORT_WEIGHTS = [
  {
    weight: -1,
    test: tag =>
      /\bsource\b/i.test(tag)
  },
  {
    weight: -0.5,
    test: tag =>
      /\bamp\b/i.test(tag) ||
      /^heal$/i.test(tag)
  },
  {
    weight: 1,
    test: tag => /^(?:on|while|when|after|at|upon)\b/i.test(tag)
  },
  {
    weight: 2,
    test: tag => /^(?:while|when|after|at|upon)\b/i.test(tag)
  },
];