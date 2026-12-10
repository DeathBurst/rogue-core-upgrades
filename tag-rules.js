function containsWordPrefix(tag, prefix) {
  const escapedPrefix = prefix.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  return new RegExp(
    `(?:^|[^a-z0-9])${escapedPrefix}[a-z0-9]*`,
    "i"
  ).test(tag);
}

export const TAG_ASSIGNMENT_RULES = [
  {
    category: "Any",
    matches: tag => tag === "on any-status"
  },
  {
    category: "Stun",
    matches: tag => tag.includes("stun")
  },
  {
    category: "Slow",
    matches: tag => tag.includes("slow")
  },
  {
    category: "All-Elemental",
    matches: tag => tag === "elemental source"
  },
  {
    category: "Fire",
    matches: tag => tag.includes("fire")
  },
  {
    category: "Ice",
    matches: tag =>
      tag.includes("ice") ||
      tag.includes("frozen")
  },
  {
    category: "Poison",
    matches: tag =>
      containsWordPrefix(tag, "poison") ||
      tag.includes("toxic")
  },
  {
    category: "Acid",
    matches: tag =>
      containsWordPrefix(tag, "puddle") ||
      tag.includes("acid")
  },
  {
    category: "Rad",
    matches: tag => tag.includes("rad")
  },
  {
    category: "Electric",
    matches: tag =>
      containsWordPrefix(tag, "elec")
  },
  {
    category: "Block",
    matches: tag => tag.includes("block")
  },
  {
    category: "Damage Resistance",
    matches: tag => tag.startsWith("resistance")
  },
  {
    category: "Stone Skin",
    matches: tag => tag.includes("stone skin")
  },
  {
    category: "Armor",
    matches: tag => tag.includes("armor") && !tag.includes("low") && !tag.includes("break")
  },
  {
    category: "Health",
    matches: tag =>
      containsWordPrefix(tag, "heal") &&
      !tag.includes("low") &&
      !tag.includes("taking") &&
      !tag.includes("enemy") &&
      !tag.includes("reduced")
  },
  {
    category: "Revive",
    matches: tag => tag.includes("revive")
  },
  {
    category: "Raw damage",
    matches: tag =>
      tag === "damage amp" ||
      tag === "damage source"
  },
  {
    category: "Crit",
    matches: tag =>
      containsWordPrefix(tag, "crit")
  },
  {
    category: "Weakpoint",
    matches: tag =>
      containsWordPrefix(tag, "weakpoint")
  },
  {
    category: "Melee",
    matches: tag =>
      (tag.includes("melee")  ) &&
      !tag.includes("taking")
  },
  {
    category: "Pickaxe",
    matches: tag =>
      tag.includes("power")
  },
  {
    category: "Explosion",
    matches: tag =>
      tag.includes("explosion")
  },
  {
    category: "Grenade",
    matches: tag =>
      tag.includes("grenade")
  },
  {
    category: "CDR / Reload",
    matches: tag =>
      tag.includes("cdr") ||
      tag.includes("reload") ||
      tag.includes("overheat") 
  },
  {
    category: "Ability",
    matches: tag =>
      tag.includes("ability")
  },
  {
    category: "TEAMWORK",
    matches: tag =>
      tag.includes("proximity") ||
      tag.includes("allies") ||
      tag.includes("ally") ||
      tag.includes("revive")
  },
  {
    category: "RISKY",
    matches: tag =>
      !tag.includes("enemy") &&
      (containsWordPrefix(tag, "deplet") ||
      containsWordPrefix(tag, "expir") ||
      containsWordPrefix(tag, "low") ||
      tag.includes("on taking") ||
      tag.includes("reduced") ||
      tag.includes("still"))
  },
  {
    category: "MOBILITY & POSITIONING",
    matches: tag => tag.includes("range") || tag.includes("flanking")
  },
  {
    category: "Mobility",
    matches: tag =>
      tag.includes("jump") ||
      tag.includes("sprint") ||
      tag === "move speed"
  },
  {
    category: "Interactions",
    matches: tag =>
      !tag.includes("move") &&
      tag.includes("speed")
  },
  {
    category: "Ammo",
    matches: tag =>
      tag.includes("ammo")
  },
];

function normaliseTag(tag) {
  return String(tag || "")
    .trim()
    .toLocaleLowerCase();
}

export function categoriesForTag(originalTag) {
  const tag = normaliseTag(originalTag);

  const categories = new Set(
    TAG_ASSIGNMENT_RULES
      .filter(rule => rule.matches(tag))
      .map(rule => rule.category)
  );

  if (categories.size === 0) {
    categories.add("OTHER");
  }

  return categories;
}