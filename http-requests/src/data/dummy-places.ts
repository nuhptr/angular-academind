import type { Place } from '@/models';

/**
 * Seed catalog of scenic places served by the mock HTTP places API interceptor.
 */
export const INITIAL_PLACES: Place[] = [
  {
    id: 'bromo-caldera',
    title: 'Mount Bromo Sunrise',
    region: 'East Java, Indonesia',
    description: 'Volcanic caldera framed by golden morning mist and sea of sand.',
    emoji: '🌋',
    accentClass: 'from-amber-500/30 to-orange-700/30',
  },
  {
    id: 'kyoto-arashiyama',
    title: 'Arashiyama Bamboo Grove',
    region: 'Kyoto, Japan',
    description: 'Towering emerald bamboo stalks whispering in the mountain breeze.',
    emoji: '🎋',
    accentClass: 'from-emerald-500/30 to-teal-700/30',
  },
  {
    id: 'swiss-lauterbrunnen',
    title: 'Lauterbrunnen Valley',
    region: 'Bernese Oberland, Switzerland',
    description: 'Glacial valley surrounded by sheer cliffs and 72 cascading waterfalls.',
    emoji: '🏔️',
    accentClass: 'from-sky-500/30 to-blue-700/30',
  },
  {
    id: 'santorini-oia',
    title: 'Oia Cliffside',
    region: 'Santorini, Greece',
    description: 'Whitewashed Cycladic terraces overlooking deep Aegean sunset waters.',
    emoji: '🏝️',
    accentClass: 'from-cyan-500/30 to-indigo-700/30',
  },
  {
    id: 'machu-picchu',
    title: 'Machu Picchu Citadel',
    region: 'Cusco Region, Peru',
    description: 'Ancient Incan stone terraces perched high above the Andean clouds.',
    emoji: '⛰️',
    accentClass: 'from-lime-500/30 to-emerald-800/30',
  },
  {
    id: 'geiranger-fjord',
    title: 'Geirangerfjord',
    region: 'Møre og Romsdal, Norway',
    description: 'Deep sapphire fjord flanked by snow-dusted peaks and sheer granite walls.',
    emoji: '🌊',
    accentClass: 'from-blue-500/30 to-violet-700/30',
  },
];
