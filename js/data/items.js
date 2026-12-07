/**
 * Core RPG item registry. Image paths are relative to the project root.
 * chemistry.materialId values reference js/substances.js; null means the
 * game item is a potion without a matching pure-substance entry in the engine.
 */
export const ITEMS = [
  { id: 'pure_spring_water', name: '純淨山泉水', description: '清澈的山泉水。', category: 'material', rarity: 'common', stackLimit: 99, icon: 'assets/items/15_empty_flask.png', locationId: 'crystal_creek', chemistry: { materialId: 'H2O', properties: ['solvent'], compatible: true } },
  { id: 'moonlight_mint', name: '月光薄荷', description: '帶有清香的薄荷，化學對應為醋酸。', category: 'material', rarity: 'common', stackLimit: 99, icon: 'assets/items/01_healing_mint.png', locationId: 'bamboo_forest', chemistry: { materialId: 'CH3COOH', properties: ['weak_acid'], compatible: true } },
  { id: 'marsh_acid_berry', name: '沼澤酸漿果', description: '以鹽酸作為本項目的化學對應物。', category: 'material', rarity: 'uncommon', stackLimit: 99, icon: 'assets/items/20_frostdew_fruits.png', locationId: 'bamboo_forest', chemistry: { materialId: 'HCl', properties: ['strong_acid'], compatible: true } },
  { id: 'ember_bloom', name: '赤焰硫磺花', description: '以硫酸作為本項目的化學對應物。', category: 'material', rarity: 'rare', stackLimit: 99, icon: 'assets/items/13_ember_bloom.png', locationId: 'sulfur_cave', chemistry: { materialId: 'H2SO4', properties: ['strong_acid'], compatible: true } },
  { id: 'white_crystal_salt', name: '白晶礦鹽', description: '白色鹼性礦鹽。', category: 'material', rarity: 'uncommon', stackLimit: 99, icon: 'assets/items/Icon15.png', locationId: 'crystal_creek', chemistry: { materialId: 'NaOH', properties: ['strong_base'], compatible: true } },
  { id: 'limestone_chunk', name: '石灰岩塊', description: '含碳酸鈣的石灰岩。', category: 'material', rarity: 'common', stackLimit: 99, icon: 'assets/items/Icon4.png', locationId: 'crystal_creek', chemistry: { materialId: 'CaCO3', properties: ['carbonate', 'mineral'], compatible: true } },
  { id: 'hematite_sand', name: '赤鐵礦砂', description: '赤鐵礦砂素材；引擎目前沒有鐵 Fe 的物質條目。', category: 'material', rarity: 'uncommon', stackLimit: 99, icon: 'assets/items/Icon9.png', locationId: 'sulfur_cave', chemistry: { materialId: null, formula: 'Fe', properties: ['metal', 'ore'], compatible: false } },
  { id: 'blue_copper_ore', name: '藍銅礦晶', description: '藍色含銅礦晶；引擎目前只有中性 Cu，沒有 Cu²⁺ 條目。', category: 'material', rarity: 'uncommon', stackLimit: 99, icon: 'assets/items/Icon8.png', locationId: 'crystal_creek', chemistry: { materialId: null, formula: 'Cu2+', properties: ['metal_ion', 'ore'], compatible: false } },
  { id: 'purification_potion', name: '清澈淨化靈水', description: '清澈的淨化藥劑。', category: 'consumable', rarity: 'common', stackLimit: 99, icon: 'assets/items/08_antidote_potion.png', locationId: null, chemistry: { materialId: null, properties: ['potion'], compatible: false } },
  { id: 'high_energy_electrolyte_potion', name: '高能電解靈藥', description: '強化電解概念的魔法藥劑，非引擎純物質。', category: 'consumable', rarity: 'uncommon', stackLimit: 99, icon: 'assets/items/05_mana_potion_medium.png', locationId: null, chemistry: { materialId: null, properties: ['potion', 'electrolyte_theme'], compatible: false } },
  { id: 'gentle_herbal_dew', name: '溫和草本露水', description: '溫和草本調製藥劑，非引擎純物質。', category: 'consumable', rarity: 'common', stackLimit: 99, icon: 'assets/items/01_health_potion_small.png', locationId: null, chemistry: { materialId: null, properties: ['potion', 'herbal'], compatible: false } },
  { id: 'turbid_failed_waste', name: '濁氣失敗廢液', description: '調製失敗後產生的濁氣廢液。', category: 'quest_item', rarity: 'common', stackLimit: 99, icon: 'assets/items/10_poison_potion.png', locationId: null, chemistry: { materialId: null, properties: ['failed_reaction_waste'], compatible: false } }
];

export function getItemById(itemId) {
  return ITEMS.find((item) => item.id === itemId) || null;
}
