export const TAG_TAXONOMY = {
  STATUS: {
    Any: {
      Stun: {},
      Slow: {},
      "All-Elemental": {
        Fire: {},
        Ice: {},
        Poison: {},
        Acid: {},
        Rad: {},
        Electric: {}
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
    Ability: {},
    "CDR / Reload": {}
  },
  "MOBILITY & POSITIONING": {
    Mobility: {},
    Interactions: {}
  },
  RISKY: {},
  TEAMWORK: {},
  OTHER: {}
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
    layout: "compact"
  },

  OTHER: {
    gridArea: "other",
    layout: "compact"
  }
};