/**
 * Exploration Locations Registry (Phase 1).
 * All background paths are strictly verified against assets/bg/.
 */

export const LOCATIONS = [
  {
    id: 'bamboo_forest',
    name: '竹林小徑',
    subtitle: 'Bamboo Forest',
    description: '寧靜的山間竹林，生長著基礎藥草與有機植物材料。',
    bgImage: 'assets/bg/bg_bamboo_forest.png',
    unlockedByDefault: true,
    previewMaterials: ['月光草', '竹節水', '青苔孢子']
  },
  {
    id: 'crystal_creek',
    name: '清澈溪谷',
    subtitle: 'Crystal Creek',
    description: '富含礦物質與純淨水源的溪谷，適合採集溶劑與礦石。',
    bgImage: 'assets/bg/bg_crystal_creek.png',
    unlockedByDefault: true,
    previewMaterials: ['純淨溪水', '石英碎片', '藍晶礦']
  },
  {
    id: 'sulfur_cave',
    name: '硫煙火山洞',
    subtitle: 'Sulfur Cave',
    description: '充滿硫磺結晶與地熱蒸氣的洞窟，蘊含高階無機材料。',
    bgImage: 'assets/bg/bg_sulfur_cave.png',
    unlockedByDefault: true,
    previewMaterials: ['硫磺礦', '赤鐵礦', '熱泉結晶']
  }
];

export function getLocationById(locationId) {
  return LOCATIONS.find((loc) => loc.id === locationId) || null;
}
