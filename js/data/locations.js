/** Gathering locations used by the core item registry. */
export const LOCATIONS = [
  {
    id: 'bamboo_forest', name: '竹林小徑', subtitle: 'Bamboo Path',
    nameI18n: { bilingual: '竹林小徑 [竹林の小道]', 'zh-TW': '竹林小徑', 'ja-JP': '竹林の小道' },
    description: '竹林間的小徑，適合採集基礎植物素材。',
    bgImage: 'assets/bg/bg_bamboo_forest.png', unlockedByDefault: true,
    itemIds: ['moonlight_mint', 'marsh_acid_berry']
  },
  {
    id: 'crystal_creek', name: '清澈溪谷', subtitle: 'Crystal Creek',
    nameI18n: { bilingual: '清澈溪谷 [清流の渓谷]', 'zh-TW': '清澈溪谷', 'ja-JP': '清流の渓谷' },
    description: '溪水與礦脈交會的谷地，可採集水與礦物素材。',
    bgImage: 'assets/bg/bg_crystal_creek.png', unlockedByDefault: true,
    itemIds: ['pure_spring_water', 'white_crystal_salt', 'limestone_chunk', 'blue_copper_ore']
  },
  {
    id: 'sulfur_cave', name: '硫煙火山洞', subtitle: 'Sulfur Cave',
    nameI18n: { bilingual: '硫煙火山洞 [硫黄火山洞]', 'zh-TW': '硫煙火山洞', 'ja-JP': '硫黄火山洞' },
    description: '硫磺與地熱共存的火山洞窟，可採集高階礦物及花材。',
    bgImage: 'assets/bg/bg_sulfur_cave.png', unlockedByDefault: true,
    itemIds: ['ember_bloom', 'hematite_sand']
  }
];

export function getLocationById(locationId) {
  return LOCATIONS.find((location) => location.id === locationId) || null;
}
