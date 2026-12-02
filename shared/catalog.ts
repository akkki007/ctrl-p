// Template catalogue shared by the web app and the API.
// Cover art lives in web/public/covers (rendered from /covers at 3x).

export type Region = 'India' | 'Europe' | 'Asia' | 'Americas' | 'Occasions' | 'Blank';

export interface Palette {
  /** Page paper colour used for inner pages. */
  paper: string;
  /** Main text / line colour. */
  ink: string;
  accent: string;
  accent2: string;
}

export interface Template {
  slug: string;
  /** Name shown to customers: a country, a city (India covers) or an occasion. */
  country: string;
  region: Region;
  capital?: string;
  /** State or union territory, for city covers. */
  state?: string;
  /** Landmarks and other names customers may search for. */
  keywords?: string[];
  greeting: string;
  tagline: string;
  description: string;
  /** Display font used for headings suggested inside this diary. */
  displayFont: string;
  /** Title-page size for names too wide for one line at the default size. */
  titleSize?: number;
  /** Title-page greeting size, for greetings too wide for one line at the default size. */
  greetingSize?: number;
  palette: Palette;
  /** Cover background colour (spine / back cover). */
  coverColor: string;
  hasCoverArt: boolean;
  isNew?: boolean;
}

export const TEMPLATES: Template[] = [
  {
    slug: 'france', country: 'France', region: 'Europe', capital: 'Paris', greeting: 'bonjour !',
    tagline: 'croissants, rooftops & golden hours',
    description: 'A café awning, an arched Paris window and the Eiffel Tower glowing at sunset — for the trip that was all long lunches and late walks.',
    displayFont: 'Abril Fatface', coverColor: '#F4EBDD',
    palette: { paper: '#F9F3E8', ink: '#1C2A52', accent: '#D8433A', accent2: '#F5CDBF' }, hasCoverArt: true,
  },
  {
    slug: 'italy', country: 'Italia', region: 'Europe', capital: 'Roma', greeting: 'ciao bella!',
    tagline: 'lemons, sea views & gelato stops',
    description: 'A pastel Amalfi village tumbling into the sea under a lemon branch — for coastlines, trattorias and scooter rides.',
    displayFont: 'Shrikhand', coverColor: '#FBF0D6',
    palette: { paper: '#FDF6E3', ink: '#1E4B9C', accent: '#E4605A', accent2: '#F6CB2F' }, hasCoverArt: true,
  },
  {
    slug: 'spain', country: 'España', region: 'Europe', capital: 'Madrid', greeting: '¡olé!',
    tagline: 'tiles, tapas & flamenco nights',
    description: 'A polka-dot flamenco fan over blue azulejo tiles, with a carnation and Seville oranges.',
    displayFont: 'Sancreek', coverColor: '#D63A2F',
    palette: { paper: '#FFF6E6', ink: '#1F4E9E', accent: '#D63A2F', accent2: '#F2B632' }, hasCoverArt: true,
  },
  {
    slug: 'greece', country: 'Greece', region: 'Europe', capital: 'Athens', greeting: 'Γειά σου!',
    tagline: 'blue domes & island hopping',
    description: 'Santorini’s whitewashed terraces and blue domes, framed by a Greek key border and laurel sprigs.',
    displayFont: 'Cinzel Decorative', coverColor: '#F8F5EC',
    palette: { paper: '#F8F7F1', ink: '#1C4FA6', accent: '#C8337A', accent2: '#F7B447' }, hasCoverArt: true,
  },
  {
    slug: 'turkiye', country: 'Türkiye', region: 'Europe', capital: 'İstanbul', greeting: 'merhaba!',
    tagline: 'balloons, bazaars & sunrise skies',
    description: 'Hot-air balloons rising over Cappadocia’s fairy chimneys, with a lucky nazar bead along for the ride.',
    displayFont: 'Kavoon', coverColor: '#FBE4C9',
    palette: { paper: '#FDF1E4', ink: '#15525F', accent: '#D9443A', accent2: '#EDB23C' }, hasCoverArt: true, isNew: true,
  },
  {
    slug: 'japan', country: 'Japan', region: 'Asia', capital: 'Tokyo', greeting: 'こんにちは',
    tagline: 'temples, trains & cherry blossom',
    description: 'Mt Fuji under a rising sun, a torii gate in seigaiha waves and a sakura branch — with a 日本 hanko seal.',
    displayFont: 'Abril Fatface', coverColor: '#F3EAD7',
    palette: { paper: '#F7F1E4', ink: '#233058', accent: '#D8412F', accent2: '#F5B7C5' }, hasCoverArt: true,
  },
  {
    slug: 'thailand', country: 'Thailand', region: 'Asia', capital: 'Bangkok', greeting: 'สวัสดี',
    tagline: 'island boats & frangipani',
    description: 'A garlanded longtail boat drifting between limestone cliffs on turquoise water.',
    displayFont: 'Chonburi', coverColor: '#FCE3BC',
    palette: { paper: '#FEF4E2', ink: '#1F5C4A', accent: '#C4205E', accent2: '#23AFB3' }, hasCoverArt: true, isNew: true,
  },
  {
    slug: 'usa', country: 'USA', region: 'Americas', capital: 'New York', greeting: 'wish you were here!', greetingSize: 98,
    tagline: 'road trips, coast to coast',
    description: 'A vintage “Greetings from” postcard — the Golden Gate, Lady Liberty and the desert live inside the letters.',
    displayFont: 'Alfa Slab One', coverColor: '#F5EAD5',
    palette: { paper: '#FBF4E6', ink: '#1E2B55', accent: '#D5373F', accent2: '#F6C543' }, hasCoverArt: true,
  },
  {
    slug: 'uk', country: 'United Kingdom', region: 'Europe', capital: 'London', greeting: 'cheers, love!',
    tagline: 'red buses & rainy-day tea',
    description: 'A King’s Guard, Big Ben and a red double-decker under bunting — a proper London postcard.',
    displayFont: 'Alfa Slab One', coverColor: '#CFE0EA',
    palette: { paper: '#F7F3EC', ink: '#1B2550', accent: '#D22B35', accent2: '#8FB6CF' }, hasCoverArt: true,
  },
  {
    slug: 'mexico', country: 'México', region: 'Americas', capital: 'CDMX', greeting: '¡hola!',
    tagline: 'fiestas, pyramids & marigolds',
    description: 'Papel picado over Chichén Itzá, with nopal cactus, agave and bright marigolds.',
    displayFont: 'Knewave', coverColor: '#E4217A',
    palette: { paper: '#FFF5E8', ink: '#6A3D9E', accent: '#E4217A', accent2: '#FFCB3D' }, hasCoverArt: true,
  },
  // ——— India: city covers ———
  {
    slug: 'agra', country: 'Agra', region: 'India', state: 'Uttar Pradesh', greeting: 'wah, Taj!',
    tagline: 'marble, minarets & first light',
    description: 'The Taj Mahal at sunrise, framed by a carved sandstone arch with inlaid flowers and a pair of parakeets.',
    keywords: ['Taj Mahal', 'Agra Fort'],
    displayFont: 'Elsie Swash Caps', coverColor: '#B4452C',
    palette: { paper: '#FBF3E8', ink: '#6E2218', accent: '#B4452C', accent2: '#F6CDB4' }, hasCoverArt: true,
  },
  {
    slug: 'jaipur', country: 'Jaipur', region: 'India', state: 'Rajasthan', greeting: 'padharo mhare des!', greetingSize: 98,
    tagline: 'pink walls & kite-filled skies',
    description: 'Hawa Mahal’s pink latticed windows rising to the sky while festival kites fly overhead.',
    keywords: ['Hawa Mahal', 'Amber Fort', 'Patrika Gate', 'Pink City'],
    displayFont: 'Rozha One', coverColor: '#BFE6DD',
    palette: { paper: '#F6FAF3', ink: '#0E5C5C', accent: '#C4246B', accent2: '#F7B7A3' }, hasCoverArt: true,
  },
  {
    slug: 'delhi', country: 'Delhi', region: 'India', greeting: 'dilwalon ki!',
    tagline: 'monuments, markets & auto rides',
    description: 'A truck-art poster with Qutub Minar, India Gate and the Red Fort — and an auto passing by. Horn OK please!',
    keywords: ['New Delhi', 'India Gate', 'Qutub Minar', 'Red Fort'],
    displayFont: 'Bowlby One', coverColor: '#F9BE2E',
    palette: { paper: '#FFF8E6', ink: '#16284F', accent: '#D6352B', accent2: '#BFE3E6' }, hasCoverArt: true,
  },
  {
    slug: 'varanasi', country: 'Varanasi', region: 'India', state: 'Uttar Pradesh', greeting: 'हर हर गंगे',
    tagline: 'ghats, boats & evening aarti',
    description: 'A glowing brass aarti lamp above the ghats, with diyas and a rowing boat drifting along the Ganga.',
    keywords: ['Banaras', 'Benares', 'Kashi', 'Ganga Aarti', 'Ghats'],
    displayFont: 'Yatra One', coverColor: '#1D1B4C',
    palette: { paper: '#FFF6E6', ink: '#2B2464', accent: '#C94F2B', accent2: '#F9B45C' }, hasCoverArt: true,
  },
  {
    slug: 'mumbai', country: 'Mumbai', region: 'India', state: 'Maharashtra', greeting: 'aamchi Mumbai!',
    tagline: 'sea breeze & city lights',
    description: 'The Gateway of India in Art Deco style, with sailing boats and Marine Drive’s lights strung like pearls.',
    keywords: ['Bombay', 'Gateway of India', 'Marine Drive'],
    displayFont: 'Limelight', titleSize: 98, coverColor: '#F26B4E',
    palette: { paper: '#FFF5E6', ink: '#12284C', accent: '#D9492F', accent2: '#9FD8CF' }, hasCoverArt: true,
  },
  {
    slug: 'udaipur', country: 'Udaipur', region: 'India', state: 'Rajasthan', greeting: 'padharo sa!',
    tagline: 'lakes, palaces & peacocks',
    description: 'Lake Pichola painted like a Mewar miniature, with a peacock stepping right out of the frame.',
    keywords: ['Lake Pichola', 'City Palace', 'Lake Palace'],
    displayFont: 'Berkshire Swash', coverColor: '#B93A32',
    palette: { paper: '#FFF6E2', ink: '#5A2547', accent: '#B93A32', accent2: '#F7D584' }, hasCoverArt: true,
  },
  {
    slug: 'north-goa', country: 'North Goa', region: 'India', state: 'Goa', greeting: 'susegad!',
    tagline: 'beaches, scooters & slow days',
    description: 'A striped retro sunset behind the Aguada lighthouse, with palm trees and a scooter carrying a surfboard.',
    keywords: ['Calangute', 'Baga Beach', 'Fort Aguada'],
    displayFont: 'Chango', titleSize: 66, coverColor: '#F5447A',
    palette: { paper: '#FFF7E8', ink: '#0B5A6B', accent: '#E0326A', accent2: '#FFD26B' }, hasCoverArt: true,
  },
  {
    slug: 'amritsar', country: 'Amritsar', region: 'India', state: 'Punjab', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
    tagline: 'golden reflections & shared langar',
    description: 'The Golden Temple reflected in still water, between bands of bright phulkari embroidery.',
    keywords: ['Golden Temple', 'Harmandir Sahib', 'Wagah Border'],
    displayFont: 'Mogra', titleSize: 102, coverColor: '#152C6B',
    palette: { paper: '#FFF7E4', ink: '#152C6B', accent: '#C41F63', accent2: '#FFCB3D' }, hasCoverArt: true,
  },
  {
    slug: 'srinagar', country: 'Srinagar', region: 'India', state: 'Jammu & Kashmir', greeting: 'khush aamdeed!',
    tagline: 'shikaras, chinars & snowy peaks',
    description: 'A shikara full of flowers gliding across Dal Lake, framed by autumn chinar leaves.',
    keywords: ['Kashmir', 'Dal Lake', 'Shikara', 'Mughal Gardens'],
    displayFont: 'Sail', coverColor: '#E3F0EE',
    palette: { paper: '#F5FAF8', ink: '#7D1D2D', accent: '#D13A28', accent2: '#F9C46B' }, hasCoverArt: true,
  },
  {
    slug: 'leh', country: 'Leh Ladakh', region: 'India', state: 'Ladakh', greeting: 'julley!',
    tagline: 'high passes & impossibly blue lakes',
    description: 'Prayer flags over Shanti Stupa, Pangong’s bands of blue and a yak in its best blanket.',
    keywords: ['Shanti Stupa', 'Pangong Lake', 'Pangong Tso'],
    displayFont: 'Dela Gothic One', titleSize: 68, coverColor: '#2A93D5',
    palette: { paper: '#FDF6E8', ink: '#17305E', accent: '#D13A32', accent2: '#F2BC82' }, hasCoverArt: true,
  },
  {
    slug: 'jaisalmer', country: 'Jaisalmer', region: 'India', state: 'Rajasthan', greeting: 'ram ram sa!',
    tagline: 'golden forts & desert sunsets',
    description: 'A camel caravan crossing the Sam dunes below the Golden Fort, under a mirror-work toran.',
    keywords: ['Jaisalmer Fort', 'Sam Sand Dunes', 'Thar Desert', 'Golden City'],
    displayFont: 'Ribeye', titleSize: 90, coverColor: '#FFD05A',
    palette: { paper: '#FFF8E4', ink: '#7C1F3A', accent: '#0E7C7B', accent2: '#A8DAD3' }, hasCoverArt: true,
  },
  {
    slug: 'jodhpur', country: 'Jodhpur', region: 'India', state: 'Rajasthan', greeting: 'khamma ghani!',
    tagline: 'blue lanes below a mighty fort',
    description: 'Mehrangarh Fort towering over the Blue City, with bright bandhani cloth drying on a rooftop.',
    keywords: ['Mehrangarh Fort', 'Blue City'],
    displayFont: 'Kumar One', titleSize: 92, coverColor: '#FF9445',
    palette: { paper: '#F6F9FF', ink: '#12276B', accent: '#D2571F', accent2: '#8FBDF5' }, hasCoverArt: true,
  },
  {
    slug: 'munnar', country: 'Munnar', region: 'India', state: 'Kerala', greeting: 'നമസ്കാരം',
    tagline: 'misty hills & endless tea',
    description: 'A whole tea valley growing out of a cup, with tea pickers, mountains and neelakurinji flowers.',
    keywords: ['Tea gardens', 'Neelakurinji'],
    displayFont: 'Caprasimo', coverColor: '#F9EFC7',
    palette: { paper: '#FCF8E4', ink: '#175A3B', accent: '#D0435B', accent2: '#B5D98F' }, hasCoverArt: true,
  },
  {
    slug: 'alappuzha', country: 'Alappuzha', region: 'India', state: 'Kerala', greeting: 'സ്വാഗതം',
    tagline: 'houseboats, palms & still water',
    description: 'A thatched houseboat on the backwaters at sunset, with leaning palms and a watchful kingfisher.',
    keywords: ['Alleppey', 'Backwaters', 'Houseboat', 'Kettuvallam'],
    displayFont: 'Oleo Script Swash Caps', titleSize: 100, coverColor: '#0D5C52',
    palette: { paper: '#FBF8E8', ink: '#0D4F47', accent: '#CF5520', accent2: '#FFC36B' }, hasCoverArt: true,
  },
  {
    slug: 'hampi', country: 'Hampi', region: 'India', state: 'Karnataka', greeting: 'ನಮಸ್ಕಾರ',
    tagline: 'boulders, temples & stone chariots',
    description: 'The Stone Chariot among golden boulders, with Virupaksha Temple’s tower behind it.',
    keywords: ['Stone Chariot', 'Virupaksha Temple', 'Vijayanagara'],
    displayFont: 'Ultra', titleSize: 96, coverColor: '#86D0C5',
    palette: { paper: '#FFF7E6', ink: '#7A2436', accent: '#BC4F27', accent2: '#F8CDA0' }, hasCoverArt: true,
  },
  {
    slug: 'mysuru', country: 'Mysuru', region: 'India', state: 'Karnataka', greeting: 'ಸ್ವಾಗತ',
    tagline: 'palace lights & Dasara nights',
    description: 'Mysore Palace glowing with thousands of lights, as the Dasara elephant walks under jasmine garlands.',
    keywords: ['Mysore', 'Mysore Palace', 'Dasara'],
    displayFont: 'Yeseva One', coverColor: '#2C0F3F',
    palette: { paper: '#FFF6E6', ink: '#431754', accent: '#C22E56', accent2: '#F9C95C' }, hasCoverArt: true,
  },
  {
    slug: 'kolkata', country: 'Kolkata', region: 'India', state: 'West Bengal', greeting: 'কী খবর?',
    tagline: 'yellow taxis & long conversations',
    description: 'A yellow Ambassador in front of Howrah Bridge and Victoria Memorial, with a red-and-white sari border.',
    keywords: ['Calcutta', 'Howrah Bridge', 'Victoria Memorial'],
    displayFont: 'Galada', coverColor: '#FFF4DD',
    palette: { paper: '#FFF9EA', ink: '#1F3A56', accent: '#CC202B', accent2: '#FFD34D' }, hasCoverArt: true,
  },
  {
    slug: 'manali', country: 'Manali', region: 'India', state: 'Himachal Pradesh', greeting: 'pahaad calling!',
    tagline: 'mountain roads & big open skies',
    description: 'A paraglider trailing retro stripes over the Atal Tunnel road, with a Kullu shawl border below.',
    keywords: ['Solang Valley', 'Atal Tunnel', 'Sissu', 'Kullu'],
    displayFont: 'Righteous', coverColor: '#BFE6F4',
    palette: { paper: '#F6FAF6', ink: '#173A63', accent: '#D93831', accent2: '#FFCF6B' }, hasCoverArt: true,
  },
  {
    slug: 'darjeeling', country: 'Darjeeling', region: 'India', state: 'West Bengal', greeting: 'चिया खाने?',
    tagline: 'toy trains & tea at sunrise',
    description: 'The little blue toy train puffing past tea gardens as first light reaches Kanchenjunga.',
    keywords: ['Tiger Hill', 'Toy Train', 'Kanchenjunga'],
    displayFont: 'Sansita Swashed', titleSize: 94, coverColor: '#F9D3CF',
    palette: { paper: '#FDF6EE', ink: '#5B2A63', accent: '#1E5FAE', accent2: '#A9BFE6' }, hasCoverArt: true,
  },
  {
    slug: 'hyderabad', country: 'Hyderabad', region: 'India', state: 'Telangana', greeting: 'aadaab!',
    tagline: 'pearls, bangles & biryani',
    description: 'Charminar inside rings of lac bangles, with strings of pearls above and Laad Bazaar’s stalls below.',
    keywords: ['Charminar', 'Golconda Fort', 'Laad Bazaar'],
    displayFont: 'Rakkas', coverColor: '#0B6A57',
    palette: { paper: '#FFF8E6', ink: '#0B5A4A', accent: '#CC2168', accent2: '#F9C0D2' }, hasCoverArt: true,
  },
  {
    slug: 'malaysia', country: 'Malaysia', region: 'Asia', capital: 'Kuala Lumpur', greeting: 'selamat datang!',
    tagline: 'twin towers & tropical blooms',
    description: 'The Petronas Twin Towers and KL Tower over the rainforest, with hibiscus flowers, a rhinoceros hornbill and a batik border.',
    keywords: ['Kuala Lumpur', 'KL', 'Petronas Towers', 'KL Tower', 'Hornbill'],
    displayFont: 'Lilita One', coverColor: '#2AAFBE',
    palette: { paper: '#F4FBFA', ink: '#14305E', accent: '#D8263A', accent2: '#FFD36B' }, hasCoverArt: true,
  },
  // ——— Occasions: weddings & engagements ———
  {
    slug: 'shaadi', country: 'Shaadi', region: 'Occasions', greeting: 'शुभ विवाह',
    tagline: 'marigolds, mandap & pheras',
    description: 'A marigold-draped mandap with the sacred fire, saat matki and a rangoli floor — for every ritual, from haldi to vidaai.',
    keywords: ['Wedding', 'Indian wedding', 'Hindu wedding', 'Mandap', 'Shubh Vivah', 'Marriage'],
    displayFont: 'Amita', coverColor: '#A3162F',
    palette: { paper: '#FFF6EA', ink: '#7A0E22', accent: '#D9382C', accent2: '#FFC861' }, hasCoverArt: true,
  },
  {
    slug: 'kalyanam', country: 'Kalyanam', region: 'Occasions', greeting: 'திருமணம்', titleSize: 100,
    tagline: 'jasmine, banana leaves & silk',
    description: 'Two interlinked jasmine-and-rose garlands between banana trees, above a kolam and a Kanjivaram silk border.',
    keywords: ['Wedding', 'South Indian wedding', 'Tamil wedding', 'Thirumanam', 'Kalyanam', 'Marriage'],
    displayFont: 'Arima', coverColor: '#B0124F',
    palette: { paper: '#FFF7EC', ink: '#860A3A', accent: '#C8112F', accent2: '#FFD37A' }, hasCoverArt: true,
  },
  {
    slug: 'our-wedding', country: 'Our Wedding', region: 'Occasions', greeting: 'happily ever after', greetingSize: 100,
    tagline: 'roses, bells & a white chapel',
    description: 'A little white chapel seen through a garden arch of roses and eucalyptus, with wedding bells and a pair of doves.',
    keywords: ['Wedding', 'Church wedding', 'White wedding', 'Christian wedding', 'Marriage'],
    displayFont: 'Great Vibes', coverColor: '#DCE5D3',
    palette: { paper: '#FBFCF7', ink: '#2F4A3A', accent: '#C2566A', accent2: '#F4C7C0' }, hasCoverArt: true,
  },
  {
    slug: 'sagaai', country: 'Sagaai', region: 'Occasions', greeting: "it's official!", titleSize: 100,
    tagline: 'rings, roses & a golden thaal',
    description: 'The ring-ceremony thaal — two ring boxes, a diya, kumkum and mithai — under jaali arches and strings of lights.',
    keywords: ['Engagement', 'Ring ceremony', 'Sagai', 'Roka', 'Mangni'],
    displayFont: 'Tillana', coverColor: '#0B6466',
    palette: { paper: '#F4FBF8', ink: '#074748', accent: '#D93D6E', accent2: '#FFD36B' }, hasCoverArt: true,
  },
  {
    slug: 'engaged', country: 'Engaged', region: 'Occasions', greeting: 'we said yes!',
    tagline: 'fairy lights & a starry yes',
    description: 'A proposal under a tree full of fairy lights, with lanterns, rose petals and a big full moon.',
    keywords: ['Engagement', 'Proposal', 'Marry me', 'Couple'],
    displayFont: 'Lily Script One', coverColor: '#1B2246',
    palette: { paper: '#F8F6FF', ink: '#1B2246', accent: '#E04A7A', accent2: '#BFC8F2' }, hasCoverArt: true,
  },
  {
    slug: 'blank', country: 'Start from scratch', region: 'Blank', capital: 'Anywhere', greeting: 'hello, adventure!',
    tagline: 'a blank page for any trip',
    description: 'A clean notebook cover you design yourself — add a title, doodles and your favourite shot.',
    displayFont: 'Abril Fatface', coverColor: '#FFFDEF',
    palette: { paper: '#FFFDF5', ink: '#111111', accent: '#FF5A52', accent2: '#FFD93D' }, hasCoverArt: false,
  },
];

/** Every illustrated cover, without the blank notebook. */
export const COVERS = TEMPLATES.filter(t => t.hasCoverArt);

export const getTemplate = (slug: string): Template | undefined => TEMPLATES.find(t => t.slug === slug);

/** Raise this when existing cover art changes: image files can be cached for 7 days. */
const COVER_ART_VERSION = 2;

export const coverUrls = (slug: string) => ({
  small: `/covers/${slug}-sm.webp?v=${COVER_ART_VERSION}`,
  medium: `/covers/${slug}.webp?v=${COVER_ART_VERSION}`,
  print: `/covers/${slug}-print.jpg?v=${COVER_ART_VERSION}`,
});
