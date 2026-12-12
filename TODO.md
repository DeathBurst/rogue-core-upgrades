# TODOs

- Finish Update 4 data entry
    - investigate possibility to extract data from the game files directly (see Copilot: https://copilot.cloud.microsoft/chat/conversation/6078ed61-e40f-4c86-9f06-49007856f04e )
- Add Biodeck, Abilities, etc.
    - dedicated sections, that are foldable with a hide/show button, near the statement of "XXX things shown" (which should also be rephrased)
- Make a new pass on the Taxonomy
    - should all categories include their triggers?
- Make a pass to add "AoE" to all relevant Upgrades

- UI/UX improvements
    - add icons from the handbook? Or the current ones are fine/better?
    - ensure compatibility with in-game tags

## Icon substitutes (need real in-game art)

- [ ] **Ability** — stand-in is a bolt with an up-arrow (`Icon_Upgrade_ChargeUp`, "power attack recharge"). No "Ability" stat icon exists on the wiki.
- [ ] **Grenade** — stand-in is a radius/crosshair glyph (`Icon_Radius`), which reads as area size rather than grenades.


## Data

- [ ] Extract authentic handbook/stat icons and Update 4 upgrade description text from the game assets via FModel, replacing the wiki-sourced stand-ins above.


- Find a formal definition of "synergy" that can be applied uniformly
    - "Synergy" = Secondary condition/trigger that gives an improved effect?  
    => "On weakpoint growth" = "rad synergy" ?? Or "On Rad"?


# Description style guidelines (Rogue Core upgrade CSV)

These guidelines describe an intended standardized language for Upgrades description.
Add a new column to the CSV, titled "Standardized description", and fill it with a standardized version of the current "Description" column.
Terse by default: a fragment is preferable to padded prose, the goal is maximum readability, not elegance.

## Canonical shape

`When <trigger>, <effect> [for <duration>]. [<cooldown>.]`

Order: trigger → effect → amount → duration → cooldown.

## 0. Cardinal rule

- **G0** When in doubt, do not guess. Record and flag the uncertainty for manual review.

## 1. Order and length

- **G1** Trigger/condition first, effect second.
  Violations: Sweet Surrender, Critical Block, Immunity Buffer.
- **G2** Within the effect: what happens → how much → how long → cooldown.
- **G3** Shorter is better. Never add a subject ("You get") or expand a
  fragment. `+18/24/36 Armor` stays a fragment.

## 2. Triggers

- **G4** Events always use `When` with an explicit actor:
  `When you …`, `When an enemy …`, `When a grenade …`.
  - Do not use `On`, `Every time` or gerunds.
  - `Killing an enemy` is ambiguous → `When you kill an enemy` (your kill)
    or `When an enemy is killed` (any source).
  - Passive is allowed when the actor genuinely does not matter:
    `When an enemy is set on fire` (whoever did it).
- **G4b** Continuous states use `While` (`While below 40% Armor`).
  Scaling uses `For every` (`For every frozen enemy`).
- **G5** One trigger per sentence. Alternatives use `or`, simultaneous
  conditions use `and`, otherwise split.
  - Valid: `While jumping or sprinting` (Duck And Weave).
  - Violation: Rampage mixes `per kill` and `Getting hit` in one sentence.
- **G6** Fix `Everytime` → `Every time` (or rewrite as a `When` clause).

## 3. Verbs

- **G7** Closed set:
  - **gain** — any stat or buff: `gain +45% Move Speed`
  - **restore** — capped resources only (Health, Armor, Ammo):
    `restore +7 Health`
  - **deal** — damage: `deals +25 Ice Damage`
  - **apply** — status: `applies Stun for 1.5 s`
  - **spawn / create** — objects: `spawns +1 Decoy`
  - Never: grants, provides, awards, gives, get, recover, replenish.
- **G8** `restore` only for resources with a cap. Move Speed, Damage,
  Crit Chance, Block Chance are *gained*, never restored.

## 4. Numbers

- **G9** Percent sign attached (`+50%`); units separated by a space
  (`1.5 s`, `5 m`, `12 s`).
- **G10** Never round or truncate. `1.25 m` stays `1.25 m`; the precision
  is intentional.
- **G11** Tiers keep the slash form with the unit once (`+18/24/36 Armor`).
  Ranges use an en dash (`2–18`). Never alter the digits.
- **G12** No parenthetical plurals: `+1 duplicate(s)` → `+1 duplicate`.
- **G13** `+` / `-` are game data: they mark values that scale when
  stacking copies of the same upgrade. Preserve every sign exactly on the
  same value. Never add, remove, or move one.

## 5. Time

- **G14** `s`, `min`, `m`, with a space: `10 s`, `5 min`, `5 m`.
  Never spell out "seconds".
- **G15** Duration inline (`for 10 s`); cooldown as a final lowercase
  sentence (`0.5 s cooldown.`, `3 s cooldown on hit.`).
- **G16** `per second`, never `per sec`.

## 6. Capitalization

- **G17** Title Case for proper game terms; sentence case otherwise.
- **G18** Capitalize every stat that carries a numeric value: Armor,
  Health, Ammo, Damage, Crit Chance, Weakpoint Damage, Block Chance,
  Move Speed, Ability, Power Attack, Short/Medium/Long Range, Stun …
- **G19** Damage elements are capitalized as damage types
  (`Fire Damage`, `Ice Damage`, `Electric Damage`, `Poison Damage`,
  `Acid Damage`, `Radiation Damage`, `Corrosive Damage`). Ordinary idioms
  stay lowercase: `set on fire`, `frozen`, `poisoned`.
- **G20** One term per concept: `Ability` (never `Class Ability`),
  `Crit Chance` (not "critical hit chance"), `Weakpoint` (always
  capitalized).
- **G20b** Prose words stay lowercase: enemy, target, ally, you, weapon,
  magazine, grenade, chance, stack, cooldown, duration.

## 7. Punctuation

- **G21** No space before `. , ; : )`, no space inside parentheses, no double space.
  These spaces trace the game UI's tooltip/icon boundaries: remove the
  space but keep the clause boundary, do not merge segments.
- **G22** Guideline, not a hard rule. Full sentences are capitalized and
  end with `.`. Pure fragments (`+18 Armor`) need no period. Do not
  half-fix (`3s Cooldown` → `3 s cooldown.` or leave as fragment).
- **G23** Separate multiple effects with `, and` or a full stop; never
  concatenate (Bastion, Brawler, Extreme Vigor, Frenzy, In The Zone, Pro,
  Safety First!).
- **G24** `and`, not `&` (Rampage).
- **G25** Parentheses only as an aside, next to what they modify
  (Adhesive Snare).

## 8. Grammar

- **G26** Subject–verb agreement. Impact Duplication "hits spawns" →
  "hit spawns"; Sniper's Mark "hits … marks it" → restructure.
- **G27** No ambiguous pronouns. Expert Reviver "you both" → "you and the
  ally".
- **G28** Complete comparisons; clarify Vigor Charger ("reduces Ability
  cooldown by …" if that is the meaning).
- **G29** Remove agentless passives *only when the actor matters*:
  - Burning Propagation: "Damage you deal … is applied" → "When you deal
    damage to a burning enemy, spread it as additional Fire Damage in a
    +3 m radius around the target."
  - Damage Reflection: "Enemies hitting you … will take" → "When an enemy
    hits you with a Melee Attack, it takes +20 Melee Damage."
  - Acceptable passive: "When an enemy is set on fire".

## 9. Data handling

- **G30** Edit only `Description`. Never touch Names, Rarity, Tag,
  Additional Notes or links.
- **G31** Preserve every number, sign and meaning; rephrase only. Never
  invent or rebalance values.
- **G32** If a description is ambiguous, leave it unchanged and report it
  for human review instead of guessing.
- **G33** Skip empty descriptions.
- **G34** Write the CSV through a proper parser (preserve quoting, BOM,
  line endings); never edit by hand.

---

# Appendix A — Term list (first draft; extend as we go)

Use these exact spellings. When a term appears in `Names` or `Tag`, match
that spelling.

## Stats, resources and quantities (Title Case)

Ability, Ability Cooldown, Ability Recharge Rate, Acid Damage, Ammo,
Armor, Block Chance, Corrosive Damage, Crit Chance, Crit Damage, Damage,
Damage Resistance, Electric Damage, Explosion Damage, Fire Damage,
Healing, Health, Health Multiplier, Health Regeneration Delay,
Health Regeneration Rate, Health Regeneration Threshold, Ice Damage,
Interaction Speed, Jump Height, Long Range, Max Ammo, Max Armor,
Max Grenade Count, Max Health, Medium Range, Melee Damage, Move Speed,
Poison Damage, Power Attack, Power Attack Cooldown, Power Attack Recharge
Rate, Radiation Damage, Reload Speed, Revive Speed,
Short Range, Slowdown, Sprint Speed, Stun, Weakpoint Damage

## Named objects, effects and statuses (Title Case)

Ability, Adhesive Snare, Corrosive Puddle, Decoy, Exposing Strike, Flash,
Ionized, Poison Cloud, Radiation Weakpoint, Red Sugar, Red Sugar Chunk,
Sticky Flames, Stone Skin, Suppressing Fire, Toxic Pulse, Wayward Spark

## Elements (Title Case only as a damage type or stat)

Fire, Ice, Electric, Poison, Acid, Radiation, Corrosive
→ capitalize in `Fire Damage`; lowercase in `set on fire`, `frozen`,
`electrocuted`, `poisoned`, `corrosive`.

## Lowercase prose

ally, chance, duration, enemy, grenade, magazine, per second,
puddle (generic), stack, target, weapon, you

## To unify (same meaning, pick one)

explosion/explosive damage → Explosion Damage
electric damage / electricity → Electric Damage
Red Sugar Chunk / chunk of Red Sugar → Red Sugar Chunk
Class Ability → Ability
critical hit chance → Crit Chance

The term list is deliberately a draft: it is the part I expect to grow as the next agent encounters new terms, and it lives alongside the guidelines rather than being frozen now.

## Notes and comments after the first pass

- Still TODO (not done at all, or first version really not good): Frost Harvest, Vigor Charger, Brittle, Cooling Unit, Reloading trick
  - Bio Charge: parenthesis or full sentence? Smaller or Small
  - Armor Battery: rephrase with "up to" instead of "while"?
- Concussive Shots: "gain a 25% chance to apply Stun" => you don't "gain a chance" to use in the future, you don't get a stat increase. Instead, the event in the trigger has itself a chance to generate a bonus effect.  
  - actually a recurring issue in a ton of other Upgrades, not limited to Concussive Shots. I manually corrected a lot of them, but may have missed some.
- "apply Stun" -> just Stun (as a verb)? Will confirm later.
- "Against ..." triggers -> They were not in the plan, but after seeing the result, I kinda like it.
- how to phrase and where to put "medium or large"? Be consistent "large" vs "larger", "small" vs "smaller"
- While before when? While / if ?
  - Every X s, while, for every
- Do all the Upgrades that say "target" and not specifically "enemy" work on allies (with Friendly Fire)??? What about Lootbugs? Are they not "enemy"?
- deal or apply for elemental damage?
- is there really a difference between some events strictly applying elemental build-up with no damage at all, and some others which do deal damage? I don't think so, but not sure
- just "Ice" or "Ice Damage" ? (idem for all elements, of course) (Or maybe not idem!! Ice is really the only element not dealing damage at all!)
- deal for Damage stat, not gain? Debatable. Differentiate if the trigger is the damage event itself or not? Too complicated?
- use "its" or "their" for enemy's?
- redundant "to your target/enemy" that could be deleted without ambiguity (e.g. in Exposing Strike, corrected manually)
- "When you deal XType Damage, that damage does stuff" => Simplify to "XXX Damage does stuff"??
  - but what about edge-cases?
  - that's basically what I already did for "Power Attack".
- Ticking Bomb: I manually modified and made a conscious exception to avoid the misunderstanding that you must take 50 damage in a single shot.
- use "recharge XX Cooldown" for discrete events that refill a fraction of the Cooldown gauge? vs events that generally increase the filling rate of the gauge?