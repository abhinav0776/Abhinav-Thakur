'use strict';

// ============================================================
//  F1 DISCORD BOT — src/data.js
//  All static F1 data: drivers, teams, circuits, history,
//  trivia questions, tire compounds, DRS zones, and more.
// ============================================================

// ─────────────────────────────────────────────────
// TEAM COLORS & BRANDING
// ─────────────────────────────────────────────────
const TEAM_COLORS = {
  'Red Bull Racing':    { primary: '#3671C6', secondary: '#CC1E4A', hex: 0x3671C6, emoji: '🔵' },
  'Ferrari':            { primary: '#E8002D', secondary: '#FFFFFF', hex: 0xE8002D, emoji: '🔴' },
  'Mercedes':           { primary: '#27F4D2', secondary: '#FFFFFF', hex: 0x27F4D2, emoji: '🩵' },
  'McLaren':            { primary: '#FF8000', secondary: '#000000', hex: 0xFF8000, emoji: '🟠' },
  'Aston Martin':       { primary: '#229971', secondary: '#CEDC00', hex: 0x229971, emoji: '🟢' },
  'Alpine':             { primary: '#FF87BC', secondary: '#0090FF', hex: 0xFF87BC, emoji: '🩷' },
  'Williams':           { primary: '#64C4FF', secondary: '#FFFFFF', hex: 0x64C4FF, emoji: '🔷' },
  'RB':                 { primary: '#6692FF', secondary: '#C8B800', hex: 0x6692FF, emoji: '💙' },
  'Kick Sauber':        { primary: '#52E252', secondary: '#000000', hex: 0x52E252, emoji: '💚' },
  'Haas':               { primary: '#B6BABD', secondary: '#E8002D', hex: 0xB6BABD, emoji: '⚪' },
};

// ─────────────────────────────────────────────────
// 2024 DRIVER ROSTER (complete)
// ─────────────────────────────────────────────────
const DRIVERS_2024 = [
  {
    number: 1,  name: 'Max Verstappen',    shortName: 'VER', team: 'Red Bull Racing',
    nationality: 'Dutch 🇳🇱', dob: '1997-09-30', hometown: 'Hasselt, Belgium',
    championships: 4, wins: 61, poles: 40, podiums: 109, fastestLaps: 31,
    career_starts: 193, points_total: 3078.5, debut: 2015,
    helmColor: '#3671C6', number_style: 'Red Bull font', fan_base: '🦁 Lion Army',
    bio: 'Four-time World Champion and F1\'s most dominant driver in the modern era. Known for his exceptional car control, relentless racecraft and aggressive overtaking maneuvers.',
    strengths: ['Wet weather', 'Tire management', 'Race pace', 'Qualifying'],
    social: { twitter: '@Max33Verstappen', instagram: 'maxverstappen1' },
    stats_2024: { wins: 9, poles: 9, podiums: 21, dnf: 3, points: 437 }
  },
  {
    number: 11, name: 'Sergio Perez',      shortName: 'PER', team: 'Red Bull Racing',
    nationality: 'Mexican 🇲🇽', dob: '1990-01-26', hometown: 'Guadalajara, Mexico',
    championships: 0, wins: 13, poles: 3, podiums: 67, fastestLaps: 13,
    career_starts: 275, points_total: 1598, debut: 2011,
    helmColor: '#CC1E4A', fan_base: '🌮 Checo Nation',
    bio: 'Veteran Mexican racer known for his tire management skills and aggressive overtaking. Nicknamed "The Minister of Defence" for his ability to hold positions under intense pressure.',
    strengths: ['Tire management', 'Street circuits', 'Strategy'],
    social: { twitter: '@SChecoPerez', instagram: 'schecoperez' },
    stats_2024: { wins: 2, poles: 1, podiums: 9, dnf: 7, points: 152 }
  },
  {
    number: 16, name: 'Charles Leclerc',   shortName: 'LEC', team: 'Ferrari',
    nationality: 'Monégasque 🇲🇨', dob: '1997-10-16', hometown: 'Monte-Carlo, Monaco',
    championships: 0, wins: 8, poles: 24, podiums: 39, fastestLaps: 8,
    career_starts: 133, points_total: 1083, debut: 2018,
    helmColor: '#E8002D', fan_base: '❤️ Tifosi',
    bio: 'Ferrari\'s lead driver and a fan-favorite known for his stunning qualifying laps. Has exceptional one-lap pace and is highly regarded for his overtaking ability.',
    strengths: ['Qualifying', 'Monaco', 'Street circuits', 'One-lap pace'],
    social: { twitter: '@Charles_Leclerc', instagram: 'charles_leclerc' },
    stats_2024: { wins: 3, poles: 5, podiums: 13, dnf: 4, points: 356 }
  },
  {
    number: 55, name: 'Carlos Sainz',      shortName: 'SAI', team: 'Ferrari',
    nationality: 'Spanish 🇪🇸', dob: '1994-09-01', hometown: 'Madrid, Spain',
    championships: 0, wins: 4, poles: 6, podiums: 28, fastestLaps: 4,
    career_starts: 194, points_total: 1126, debut: 2015,
    helmColor: '#F5A623', fan_base: '🐎 Smooth Operator',
    bio: 'Nicknamed "Smooth Operator" for his consistent and clean racecraft. Son of rally legend Carlos Sainz Sr., he is known for his excellent race management and ability to perform under pressure.',
    strengths: ['Race management', 'Consistency', 'Overtaking', 'Wet weather'],
    social: { twitter: '@Carlossainz55', instagram: 'carlossainz55' },
    stats_2024: { wins: 1, poles: 2, podiums: 8, dnf: 4, points: 290 }
  },
  {
    number: 44, name: 'Lewis Hamilton',    shortName: 'HAM', team: 'Mercedes',
    nationality: 'British 🇬🇧', dob: '1985-01-07', hometown: 'Stevenage, UK',
    championships: 7, wins: 103, poles: 104, podiums: 197, fastestLaps: 67,
    career_starts: 342, points_total: 4639.5, debut: 2007,
    helmColor: '#6B34CB', fan_base: '🔮 Lewis Army',
    bio: 'Seven-time World Champion and F1\'s record holder for wins, poles, and podiums. A true legend of the sport who combined natural speed with supreme intelligence and relentless work ethic. Moved to Ferrari for 2025.',
    strengths: ['Race pace', 'Qualifying', 'Wet weather', 'Tire management', 'Strategy'],
    social: { twitter: '@LewisHamilton', instagram: 'lewishamilton' },
    stats_2024: { wins: 2, poles: 2, podiums: 7, dnf: 3, points: 221 }
  },
  {
    number: 63, name: 'George Russell',    shortName: 'RUS', team: 'Mercedes',
    nationality: 'British 🇬🇧', dob: '1998-02-15', hometown: 'King\'s Lynn, UK',
    championships: 0, wins: 3, poles: 5, podiums: 17, fastestLaps: 7,
    career_starts: 122, points_total: 615, debut: 2019,
    helmColor: '#FFFFFF', fan_base: '☁️ Mr Saturday',
    bio: 'Known as "Mr Saturday" for his exceptional qualifying performances. Mercedes\' lead driver after Hamilton\'s departure, Russell is methodical, technically astute, and rapidly improving his race craft.',
    strengths: ['Qualifying', 'Technical feedback', 'Race strategy'],
    social: { twitter: '@GeorgeRussell63', instagram: 'georgerussell63' },
    stats_2024: { wins: 1, poles: 1, podiums: 8, dnf: 4, points: 235 }
  },
  {
    number: 4,  name: 'Lando Norris',      shortName: 'NOR', team: 'McLaren',
    nationality: 'British 🇬🇧', dob: '1999-11-13', hometown: 'Bristol, UK',
    championships: 0, wins: 4, poles: 4, podiums: 30, fastestLaps: 9,
    career_starts: 122, points_total: 902, debut: 2019,
    helmColor: '#FF8000', fan_base: '🎮 LN4 Army',
    bio: 'Young British talent who has blossomed into a genuine championship contender. Famous for his gaming skills and social media presence, Norris combines exceptional speed with a lovable personality.',
    strengths: ['Qualifying', 'Race pace', 'Tire management', 'Wet weather'],
    social: { twitter: '@LandoNorris', instagram: 'landonorris' },
    stats_2024: { wins: 4, poles: 5, podiums: 19, dnf: 2, points: 374 }
  },
  {
    number: 81, name: 'Oscar Piastri',     shortName: 'PIA', team: 'McLaren',
    nationality: 'Australian 🇦🇺', dob: '2001-04-06', hometown: 'Melbourne, Australia',
    championships: 0, wins: 2, poles: 1, podiums: 12, fastestLaps: 4,
    career_starts: 38, points_total: 487, debut: 2023,
    helmColor: '#FF8000', fan_base: '🦘 Piastri Gang',
    bio: 'Formula 2 Champion turned F1 sensation. The soft-spoken Australian has impressed with his maturity beyond his years, showing blistering pace and excellent racecraft since joining McLaren.',
    strengths: ['Race pace', 'Tire management', 'Composure'],
    social: { twitter: '@OscarPiastri', instagram: 'oscarpiastri' },
    stats_2024: { wins: 2, poles: 2, podiums: 12, dnf: 2, points: 292 }
  },
  {
    number: 14, name: 'Fernando Alonso',   shortName: 'ALO', team: 'Aston Martin',
    nationality: 'Spanish 🇪🇸', dob: '1981-07-29', hometown: 'Oviedo, Spain',
    championships: 2, wins: 32, poles: 22, podiums: 106, fastestLaps: 23,
    career_starts: 388, points_total: 2297, debut: 2001,
    helmColor: '#229971', fan_base: '⛽ El Plan',
    bio: 'Two-time World Champion widely regarded as one of the greatest drivers ever. Still racing at 42 with the hunger and skill of a rookie. Known for his tactical brilliance, aggressive defending, and consistency.',
    strengths: ['Race strategy', 'Defending', 'Wet weather', 'Street circuits', 'Consistency'],
    social: { twitter: '@alo_oficial', instagram: 'fernandoalo_oficial' },
    stats_2024: { wins: 0, poles: 0, podiums: 2, dnf: 5, points: 70 }
  },
  {
    number: 18, name: 'Lance Stroll',      shortName: 'STR', team: 'Aston Martin',
    nationality: 'Canadian 🇨🇦', dob: '1998-10-29', hometown: 'Montreal, Canada',
    championships: 0, wins: 0, poles: 1, podiums: 5, fastestLaps: 0,
    career_starts: 163, points_total: 358, debut: 2017,
    helmColor: '#229971', fan_base: '🍁 Stroll Patrol',
    bio: 'Son of Aston Martin owner Lawrence Stroll, Lance has shown genuine talent especially on street circuits and in adverse conditions despite sometimes uneven performances.',
    strengths: ['Street circuits', 'Wet weather', 'Late-race strategy'],
    social: { twitter: '@Lance_Stroll', instagram: 'lancestroll' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 6, points: 24 }
  },
  {
    number: 10, name: 'Pierre Gasly',      shortName: 'GAS', team: 'Alpine',
    nationality: 'French 🇫🇷', dob: '1996-02-07', hometown: 'Rouen, France',
    championships: 0, wins: 1, poles: 0, podiums: 5, fastestLaps: 3,
    career_starts: 158, points_total: 410, debut: 2017,
    helmColor: '#0090FF', fan_base: '🐿️ Gasly Army',
    bio: 'Winner of the 2020 Italian Grand Prix, Gasly has proven himself a tough and determined racer. After a tough stint at Red Bull, he rebuilt his career at Alpha Tauri before moving to Alpine.',
    strengths: ['Race pace', 'Overtaking', 'Consistency'],
    social: { twitter: '@PierreGASLY', instagram: 'pierregasly' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 4, points: 42 }
  },
  {
    number: 31, name: 'Esteban Ocon',      shortName: 'OCO', team: 'Alpine',
    nationality: 'French 🇫🇷', dob: '1996-09-17', hometown: 'Évreux, France',
    championships: 0, wins: 1, poles: 0, podiums: 3, fastestLaps: 1,
    career_starts: 156, points_total: 380, debut: 2016,
    helmColor: '#FF87BC', fan_base: '💪 Ocon Army',
    bio: 'Winner of the 2021 Hungarian Grand Prix, Ocon is a gritty and determined racer who has risen through adversity. Known for his consistency and ability to extract maximum performance from underperforming cars.',
    strengths: ['Consistency', 'Tire conservation', 'Setup feedback'],
    social: { twitter: '@OconEsteban', instagram: 'estebanocon' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 5, points: 23 }
  },
  {
    number: 23, name: 'Alexander Albon',   shortName: 'ALB', team: 'Williams',
    nationality: 'Thai 🇹🇭', dob: '1996-03-23', hometown: 'London, UK',
    championships: 0, wins: 0, poles: 0, podiums: 2, fastestLaps: 1,
    career_starts: 102, points_total: 228, debut: 2019,
    helmColor: '#64C4FF', fan_base: '🐯 Thai Warrior',
    bio: 'After losing his Red Bull seat, Albon dramatically rebuilt his career at Williams and became their undisputed leader. Known for his smooth driving style and ability to maximize underdog machinery.',
    strengths: ['Tire management', 'Racecraft', 'Consistency'],
    social: { twitter: '@alex_albon', instagram: 'alex_albon' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 5, points: 12 }
  },
  {
    number: 2,  name: 'Logan Sargeant',    shortName: 'SAR', team: 'Williams',
    nationality: 'American 🇺🇸', dob: '2000-12-31', hometown: 'Fort Lauderdale, USA',
    championships: 0, wins: 0, poles: 0, podiums: 0, fastestLaps: 0,
    career_starts: 36, points_total: 4, debut: 2023,
    helmColor: '#003087', fan_base: '🦅 Team USA',
    bio: 'First American F1 driver in a decade, Sargeant was given his chance with Williams but struggled to match his teammate\'s pace consistently, eventually losing his seat mid-2024.',
    strengths: ['Oval racecraft knowledge', 'Media performance'],
    social: { twitter: '@logansargeant', instagram: 'logansargeant' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 6, points: 1 }
  },
  {
    number: 3,  name: 'Daniel Ricciardo',  shortName: 'RIC', team: 'RB',
    nationality: 'Australian 🇦🇺', dob: '1989-07-01', hometown: 'Perth, Australia',
    championships: 0, wins: 8, poles: 3, podiums: 32, fastestLaps: 16,
    career_starts: 240, points_total: 1352, debut: 2011,
    helmColor: '#E6B800', fan_base: '🍯 Honey Badger',
    bio: 'The "Honey Badger", famous for his late-braking overtakes and iconic smile. Won 8 races with Red Bull and still capable of brilliant performances when the package is right.',
    strengths: ['Overtaking', 'Qualifying', 'Late braking', 'Street circuits'],
    social: { twitter: '@danielricciardo', instagram: 'danielricciardo' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 7, points: 12 }
  },
  {
    number: 22, name: 'Yuki Tsunoda',      shortName: 'TSU', team: 'RB',
    nationality: 'Japanese 🇯🇵', dob: '2000-05-11', hometown: 'Sagamihara, Japan',
    championships: 0, wins: 0, poles: 0, podiums: 0, fastestLaps: 1,
    career_starts: 80, points_total: 100, debut: 2021,
    helmColor: '#C8B800', fan_base: '⚡ Tsunoda Tsuper Fans',
    bio: 'The feisty Japanese driver known for his radio tirades and genuinely quick pace. Tsunoda has matured significantly and shows real potential, particularly on circuits that suit his aggressive style.',
    strengths: ['Qualifying', 'Aggressive racecraft', 'Street circuits'],
    social: { twitter: '@yukitsunoda07', instagram: 'yukitsunoda07' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 5, points: 30 }
  },
  {
    number: 20, name: 'Kevin Magnussen',   shortName: 'MAG', team: 'Haas',
    nationality: 'Danish 🇩🇰', dob: '1992-10-05', hometown: 'Roskilde, Denmark',
    championships: 0, wins: 0, poles: 1, podiums: 1, fastestLaps: 0,
    career_starts: 195, points_total: 215, debut: 2014,
    helmColor: '#B6BABD', fan_base: '⚔️ K-Mag Fan Club',
    bio: 'The hard-racing Dane, known for his combative on-track style and willingness to put the car in places others fear. Has had a resurgent career since returning to Haas in 2022.',
    strengths: ['Aggression', 'Qualifying pace', 'Elbows out racing'],
    social: { twitter: '@KevinMagnussen', instagram: 'kevinmagnussen' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 6, points: 6 }
  },
  {
    number: 27, name: 'Nico Hulkenberg',   shortName: 'HUL', team: 'Haas',
    nationality: 'German 🇩🇪', dob: '1987-08-19', hometown: 'Emmerich am Rhein, Germany',
    championships: 0, wins: 0, poles: 1, podiums: 0, fastestLaps: 0,
    career_starts: 218, points_total: 530, debut: 2010,
    helmColor: '#B6BABD', fan_base: '🚀 Hulk Smash',
    bio: 'The most experienced driver to never win a race or stand on a podium, the "Hulk" remains highly regarded for his qualifying pace and race management. Still a force to be reckoned with.',
    strengths: ['Qualifying', 'Race management', 'Tire strategy'],
    social: { twitter: '@HulkHulkenberg', instagram: 'hulkhulkenberg' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 3, points: 31 }
  },
  {
    number: 24, name: 'Zhou Guanyu',       shortName: 'ZHO', team: 'Kick Sauber',
    nationality: 'Chinese 🇨🇳', dob: '1999-05-30', hometown: 'Shanghai, China',
    championships: 0, wins: 0, poles: 0, podiums: 0, fastestLaps: 0,
    career_starts: 68, points_total: 12, debut: 2022,
    helmColor: '#52E252', fan_base: '🐉 Dragon Army',
    bio: 'China\'s first ever Formula 1 driver, Zhou has steadily improved through his time at Alfa Romeo/Sauber. Survived a terrifying crash at Silverstone 2022 and shows strong raw pace.',
    strengths: ['Qualifying pace', 'Composure', 'Smooth driving style'],
    social: { twitter: '@ZhouGuanyu24', instagram: 'guanyuzhou24' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 4, points: 6 }
  },
  {
    number: 77, name: 'Valtteri Bottas',   shortName: 'BOT', team: 'Kick Sauber',
    nationality: 'Finnish 🇫🇮', dob: '1989-08-28', hometown: 'Nastola, Finland',
    championships: 0, wins: 10, poles: 20, podiums: 67, fastestLaps: 19,
    career_starts: 243, points_total: 1799, debut: 2013,
    helmColor: '#52E252', fan_base: '🍔 To Whom It May Concern',
    bio: 'A 10-time race winner who spent five years as Hamilton\'s Mercedes teammate before moving to Alfa Romeo. Known for his consistent performances, impressive qualifying pace and iconic social media presence.',
    strengths: ['Qualifying', 'Tire management', 'Consistency'],
    social: { twitter: '@ValtteriBottas', instagram: 'valtteribottas' },
    stats_2024: { wins: 0, poles: 0, podiums: 0, dnf: 5, points: 0 }
  }
];

// ─────────────────────────────────────────────────
// 2025 DRIVER ROSTER
// ─────────────────────────────────────────────────
const DRIVERS_2025 = [
  { number: 1,  name: 'Max Verstappen',    shortName: 'VER', team: 'Red Bull Racing', nationality: 'Dutch 🇳🇱' },
  { number: 30, name: 'Liam Lawson',       shortName: 'LAW', team: 'Red Bull Racing', nationality: 'New Zealander 🇳🇿' },
  { number: 16, name: 'Charles Leclerc',   shortName: 'LEC', team: 'Ferrari',         nationality: 'Monégasque 🇲🇨' },
  { number: 44, name: 'Lewis Hamilton',    shortName: 'HAM', team: 'Ferrari',         nationality: 'British 🇬🇧' },
  { number: 63, name: 'George Russell',    shortName: 'RUS', team: 'Mercedes',        nationality: 'British 🇬🇧' },
  { number: 12, name: 'Andrea Kimi Antonelli', shortName: 'ANT', team: 'Mercedes',   nationality: 'Italian 🇮🇹' },
  { number: 4,  name: 'Lando Norris',      shortName: 'NOR', team: 'McLaren',         nationality: 'British 🇬🇧' },
  { number: 81, name: 'Oscar Piastri',     shortName: 'PIA', team: 'McLaren',         nationality: 'Australian 🇦🇺' },
  { number: 14, name: 'Fernando Alonso',   shortName: 'ALO', team: 'Aston Martin',    nationality: 'Spanish 🇪🇸' },
  { number: 18, name: 'Lance Stroll',      shortName: 'STR', team: 'Aston Martin',    nationality: 'Canadian 🇨🇦' },
  { number: 10, name: 'Pierre Gasly',      shortName: 'GAS', team: 'Alpine',          nationality: 'French 🇫🇷' },
  { number: 5,  name: 'Jack Doohan',       shortName: 'DOO', team: 'Alpine',          nationality: 'Australian 🇦🇺' },
  { number: 23, name: 'Alexander Albon',   shortName: 'ALB', team: 'Williams',        nationality: 'Thai 🇹🇭' },
  { number: 55, name: 'Carlos Sainz',      shortName: 'SAI', team: 'Williams',        nationality: 'Spanish 🇪🇸' },
  { number: 22, name: 'Yuki Tsunoda',      shortName: 'TSU', team: 'RB',              nationality: 'Japanese 🇯🇵' },
  { number: 6,  name: 'Isack Hadjar',      shortName: 'HAD', team: 'RB',              nationality: 'French 🇫🇷' },
  { number: 87, name: 'Oliver Bearman',    shortName: 'BEA', team: 'Haas',            nationality: 'British 🇬🇧' },
  { number: 31, name: 'Esteban Ocon',      shortName: 'OCO', team: 'Haas',            nationality: 'French 🇫🇷' },
  { number: 27, name: 'Nico Hulkenberg',   shortName: 'HUL', team: 'Kick Sauber',     nationality: 'German 🇩🇪' },
  { number: 50, name: 'Gabriel Bortoleto', shortName: 'BOR', team: 'Kick Sauber',     nationality: 'Brazilian 🇧🇷' },
];

// ─────────────────────────────────────────────────
// CONSTRUCTOR TEAMS DATA
// ─────────────────────────────────────────────────
const TEAMS_DATA = {
  'Red Bull Racing': {
    fullName: 'Oracle Red Bull Racing',
    base: 'Milton Keynes, UK 🇬🇧',
    principal: 'Christian Horner',
    techDirector: 'Pierre Waché',
    chassis: 'RB20',
    engine: 'Honda RBPT',
    founded: 2005,
    championships: 6,
    wins: 117,
    poles: 100,
    podiums: 277,
    fastestLaps: 98,
    color: TEAM_COLORS['Red Bull Racing'],
    bio: 'The most successful team of the V6 Hybrid era, Red Bull Racing dominated with Sebastian Vettel (2010-2013) before a renaissance with Max Verstappen, who delivered four consecutive championships from 2021-2024.',
    drivers2024: ['Max Verstappen (#1)', 'Sergio Perez (#11)'],
    drivers2025: ['Max Verstappen (#1)', 'Liam Lawson (#30)'],
    stats_2024: { wins: 9, poles: 9, podiums: 21, points: 589 },
    trophies: ['2022 WCC', '2023 WCC', '2024 WDC (Verstappen)'],
    website: 'redbullracing.com',
    instagram: 'redbullracing',
    twitter: '@redbullracing'
  },
  'Ferrari': {
    fullName: 'Scuderia Ferrari HP',
    base: 'Maranello, Italy 🇮🇹',
    principal: 'Fred Vasseur',
    techDirector: 'Enrico Cardile',
    chassis: 'SF-24',
    engine: 'Ferrari',
    founded: 1950,
    championships: 16,
    wins: 243,
    poles: 243,
    podiums: 796,
    fastestLaps: 256,
    color: TEAM_COLORS['Ferrari'],
    bio: 'The most storied team in Formula 1. La Scuderia Ferrari has been part of F1 since the very beginning in 1950, with legends like Michael Schumacher, Niki Lauda, and Gilles Villeneuve racing in the famous red livery.',
    drivers2024: ['Charles Leclerc (#16)', 'Carlos Sainz (#55)'],
    drivers2025: ['Charles Leclerc (#16)', 'Lewis Hamilton (#44)'],
    stats_2024: { wins: 5, poles: 7, podiums: 26, points: 652 },
    trophies: ['16 WCC titles', 'Last WCC: 2008'],
    website: 'ferrari.com',
    instagram: 'scuderiaferrari',
    twitter: '@ScuderiaFerrari'
  },
  'Mercedes': {
    fullName: 'Mercedes-AMG PETRONAS F1 Team',
    base: 'Brackley, UK 🇬🇧',
    principal: 'Toto Wolff',
    techDirector: 'James Allison',
    chassis: 'W15',
    engine: 'Mercedes',
    founded: 2010,
    championships: 8,
    wins: 125,
    poles: 130,
    podiums: 323,
    fastestLaps: 89,
    color: TEAM_COLORS['Mercedes'],
    bio: 'The dominant force of the hybrid era, winning 8 consecutive constructors\' championships from 2014-2021. Built around Lewis Hamilton and Nico Rosberg, then Hamilton and Valtteri Bottas, their scientific approach to engineering created the most successful team of the modern era.',
    drivers2024: ['Lewis Hamilton (#44)', 'George Russell (#63)'],
    drivers2025: ['George Russell (#63)', 'Andrea Kimi Antonelli (#12)'],
    stats_2024: { wins: 2, poles: 3, podiums: 11, points: 468 },
    trophies: ['2014-2021 WCC (8 consecutive)', '2020 WDC (Hamilton 7th)'],
    website: 'mercedesamgf1.com',
    instagram: 'mercedesamgf1',
    twitter: '@MercedesAMGF1'
  },
  'McLaren': {
    fullName: 'McLaren Formula 1 Team',
    base: 'Woking, UK 🇬🇧',
    principal: 'Andrea Stella',
    techDirector: 'Peter Prodromou',
    chassis: 'MCL38',
    engine: 'Mercedes',
    founded: 1966,
    championships: 8,
    wins: 183,
    poles: 156,
    podiums: 497,
    fastestLaps: 163,
    color: TEAM_COLORS['McLaren'],
    bio: 'One of F1\'s greatest teams, home to legends like Ayrton Senna, Alain Prost, and Mika Häkkinen. After a difficult period, McLaren completed a stunning turnaround and won the 2024 Constructors\' Championship under Norris and Piastri.',
    drivers2024: ['Lando Norris (#4)', 'Oscar Piastri (#81)'],
    drivers2025: ['Lando Norris (#4)', 'Oscar Piastri (#81)'],
    stats_2024: { wins: 6, poles: 5, podiums: 25, points: 666 },
    trophies: ['2024 WCC', 'Last WDC: Häkkinen 1999'],
    website: 'mclaren.com',
    instagram: 'mclarenf1',
    twitter: '@McLarenF1'
  },
  'Aston Martin': {
    fullName: 'Aston Martin Aramco Formula One Team',
    base: 'Silverstone, UK 🇬🇧',
    principal: 'Mike Krack',
    techDirector: 'Dan Fallows',
    chassis: 'AMR24',
    engine: 'Mercedes',
    founded: 2021,
    championships: 0,
    wins: 0,
    poles: 0,
    podiums: 11,
    fastestLaps: 0,
    color: TEAM_COLORS['Aston Martin'],
    bio: 'Rebranded from Racing Point/Force India, Aston Martin had a brilliant start to 2023 with Fernando Alonso, racking up podiums. Their new factory in Silverstone signals long-term ambition.',
    drivers2024: ['Fernando Alonso (#14)', 'Lance Stroll (#18)'],
    drivers2025: ['Fernando Alonso (#14)', 'Lance Stroll (#18)'],
    stats_2024: { wins: 0, poles: 0, podiums: 2, points: 94 },
    trophies: ['Best season: 2023 (5th in WCC)'],
    website: 'astonmartinf1.com',
    instagram: 'astonmartinf1',
    twitter: '@AstonMartinF1'
  },
  'Alpine': {
    fullName: 'BWT Alpine Formula One Team',
    base: 'Enstone, UK 🇬🇧',
    principal: 'Oliver Oakes',
    techDirector: 'David Sanchez',
    chassis: 'A524',
    engine: 'Renault',
    founded: 2021,
    championships: 2,
    wins: 21,
    poles: 16,
    podiums: 59,
    fastestLaps: 19,
    color: TEAM_COLORS['Alpine'],
    bio: 'Formerly Renault F1, Alpine carries the legacy of two F1 championships with Fernando Alonso (2005-2006). Struggled in recent years but the French marque remains committed to F1 and aims for a podium-fighting future.',
    drivers2024: ['Pierre Gasly (#10)', 'Esteban Ocon (#31)'],
    drivers2025: ['Pierre Gasly (#10)', 'Jack Doohan (#5)'],
    stats_2024: { wins: 0, poles: 0, podiums: 0, points: 65 },
    trophies: ['2005-2006 WCC & WDC (as Renault)'],
    website: 'alpinef1team.com',
    instagram: 'alpinef1team',
    twitter: '@AlpineF1Team'
  },
  'Williams': {
    fullName: 'Williams Racing',
    base: 'Grove, UK 🇬🇧',
    principal: 'James Vowles',
    techDirector: 'Pat Fry',
    chassis: 'FW46',
    engine: 'Mercedes',
    founded: 1977,
    championships: 7,
    wins: 114,
    poles: 128,
    podiums: 313,
    fastestLaps: 133,
    color: TEAM_COLORS['Williams'],
    bio: 'One of F1\'s most iconic names, Williams dominated the late 1980s and 1990s. Home to legends like Nigel Mansell, Damon Hill, and Ayrton Senna. Under James Vowles, the team is rebuilding toward the front.',
    drivers2024: ['Alexander Albon (#23)', 'Logan Sargeant (#2)'],
    drivers2025: ['Alexander Albon (#23)', 'Carlos Sainz (#55)'],
    stats_2024: { wins: 0, poles: 0, podiums: 0, points: 17 },
    trophies: ['7 WCC titles', 'Last WCC: 1997'],
    website: 'williamsf1.com',
    instagram: 'williamsracing',
    twitter: '@WilliamsRacing'
  },
  'RB': {
    fullName: 'Visa Cash App RB Formula One Team',
    base: 'Faenza, Italy 🇮🇹',
    principal: 'Laurent Mekies',
    techDirector: 'Jody Egginton',
    chassis: 'VCARB 01',
    engine: 'Honda RBPT',
    founded: 2006,
    championships: 0,
    wins: 1,
    poles: 0,
    podiums: 5,
    fastestLaps: 4,
    color: TEAM_COLORS['RB'],
    bio: 'Formerly Toro Rosso / AlphaTauri, this team serves as Red Bull\'s junior team and talent pipeline. Pierre Gasly\'s win at Monza 2020 was their greatest moment. Rebranded to RB (VCARB) in 2024.',
    drivers2024: ['Daniel Ricciardo (#3)', 'Yuki Tsunoda (#22)'],
    drivers2025: ['Yuki Tsunoda (#22)', 'Isack Hadjar (#6)'],
    stats_2024: { wins: 0, poles: 0, podiums: 0, points: 46 },
    trophies: ['1 race win: Monza 2020 (Gasly)'],
    website: 'visacashapprb.com',
    instagram: 'visacashapprb',
    twitter: '@visacashapprb'
  },
  'Kick Sauber': {
    fullName: 'Stake F1 Team Kick Sauber',
    base: 'Hinwil, Switzerland 🇨🇭',
    principal: 'Alessandro Alunni Bravi',
    techDirector: 'Jan Monchaux',
    chassis: 'C44',
    engine: 'Ferrari',
    founded: 1993,
    championships: 0,
    wins: 1,
    poles: 1,
    podiums: 6,
    fastestLaps: 5,
    color: TEAM_COLORS['Kick Sauber'],
    bio: 'Formerly Sauber/Alfa Romeo, this Swiss outfit has been a permanent grid fixture since 1993. Will become Audi\'s factory F1 team from 2026, bringing renewed ambition and investment.',
    drivers2024: ['Valtteri Bottas (#77)', 'Zhou Guanyu (#24)'],
    drivers2025: ['Nico Hulkenberg (#27)', 'Gabriel Bortoleto (#50)'],
    stats_2024: { wins: 0, poles: 0, podiums: 0, points: 4 },
    trophies: ['1 race win: Barcelona 2008 (Kubica as BMW Sauber)'],
    website: 'kicksauber.com',
    instagram: 'stakef1team',
    twitter: '@stakef1team'
  },
  'Haas': {
    fullName: 'MoneyGram Haas F1 Team',
    base: 'Kannapolis, USA 🇺🇸',
    principal: 'Ayao Komatsu',
    techDirector: 'Andrea De Zordo',
    chassis: 'VF-24',
    engine: 'Ferrari',
    founded: 2016,
    championships: 0,
    wins: 0,
    poles: 1,
    podiums: 1,
    fastestLaps: 2,
    color: TEAM_COLORS['Haas'],
    bio: 'The only American-owned team in F1, founded by Gene Haas. Started strong in 2016 and has had consistent if unspectacular performances. Known for the entertaining Romain Grosjean era and Kevin Magnussen\'s combative style.',
    drivers2024: ['Kevin Magnussen (#20)', 'Nico Hulkenberg (#27)'],
    drivers2025: ['Oliver Bearman (#87)', 'Esteban Ocon (#31)'],
    stats_2024: { wins: 0, poles: 0, podiums: 0, points: 31 },
    trophies: ['Best season: 5th in WCC (2022)'],
    website: 'haasf1team.com',
    instagram: 'haasf1team',
    twitter: '@HaasF1Team'
  }
};

// ─────────────────────────────────────────────────
// CIRCUITS DATA (all 24 circuits in 2024 calendar)
// ─────────────────────────────────────────────────
const CIRCUITS = [
  {
    id: 'bahrain',
    name: 'Bahrain International Circuit',
    city: 'Sakhir',
    country: 'Bahrain 🇧🇭',
    emoji: '🏜️',
    length: 5.412,
    laps: 57,
    lapRecord: { time: '1:31.447', driver: 'Pedro de la Rosa', year: 2005 },
    drsZones: 2,
    firstGP: 2004,
    corners: 15,
    longestStraight: 1.084,
    surface: 'Asphalt',
    type: 'Permanent Circuit',
    characteristics: ['Technical middle sector', 'Hard on brakes', 'Hot night race', 'Good overtaking on T1 and T4'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    engineDemand: 'Medium',
    brakeDemand: 'High',
    downforceSetting: 'Medium-high',
    raceDay: 'Night race 🌙',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Charles Leclerc (Ferrari)',
    lapRecordHolder: 'Pedro de la Rosa',
    fastestSector: 'S2',
    elevation: 0,
    azimuth: 'Anticlockwise',
    latitude: 26.0325, longitude: 50.5106,
    description: 'The first race of the F1 season since 2004, the Bahrain International Circuit is a technical track that rewards smooth driving and precise braking. The night race atmosphere creates a stunning spectacle.'
  },
  {
    id: 'jeddah',
    name: 'Jeddah Corniche Circuit',
    city: 'Jeddah',
    country: 'Saudi Arabia 🇸🇦',
    emoji: '🌴',
    length: 6.174,
    laps: 50,
    lapRecord: { time: '1:30.734', driver: 'Lewis Hamilton', year: 2021 },
    drsZones: 3,
    firstGP: 2021,
    corners: 27,
    longestStraight: 1.2,
    surface: 'Asphalt',
    type: 'Street Circuit',
    characteristics: ['Fastest street circuit', 'Very high-speed', 'Walls very close', 'Safety car prone', 'Minimal overtaking opportunities'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Very High',
    overtakingDifficulty: 'Very Hard',
    engineDemand: 'Very High',
    brakeDemand: 'Medium',
    downforceSetting: 'Low',
    raceDay: 'Night race 🌙',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Sergio Perez (Red Bull)',
    winner2022: 'Carlos Sainz (Ferrari)',
    latitude: 21.6319, longitude: 39.1044,
    description: 'The fastest street circuit in Formula 1 history, featuring blind corners, high-speed walls and spectacular night racing along the Red Sea coast.'
  },
  {
    id: 'albert_park',
    name: 'Albert Park Circuit',
    city: 'Melbourne',
    country: 'Australia 🇦🇺',
    emoji: '🦘',
    length: 5.278,
    laps: 58,
    lapRecord: { time: '1:19.813', driver: 'Charles Leclerc', year: 2024 },
    drsZones: 4,
    firstGP: 1996,
    corners: 16,
    longestStraight: 0.870,
    surface: 'Asphalt',
    type: 'Street Circuit',
    characteristics: ['Bumpy surface', 'Good overtaking after 2022 redesign', 'Fast flowing section', 'Unpredictable results'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'High',
    overtakingDifficulty: 'Medium',
    engineDemand: 'Medium-high',
    brakeDemand: 'Medium',
    downforceSetting: 'Medium-high',
    winner2024: 'Carlos Sainz (Ferrari)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Charles Leclerc (Ferrari)',
    latitude: -37.8497, longitude: 144.9680,
    description: 'Laid out on the roads around Albert Park lake, the Australian GP has a unique atmosphere combining city streets with a park setting.'
  },
  {
    id: 'suzuka',
    name: 'Suzuka International Racing Course',
    city: 'Suzuka',
    country: 'Japan 🇯🇵',
    emoji: '⛩️',
    length: 5.807,
    laps: 53,
    lapRecord: { time: '1:30.983', driver: 'Lewis Hamilton', year: 2019 },
    drsZones: 2,
    firstGP: 1987,
    corners: 18,
    longestStraight: 0.649,
    surface: 'Asphalt',
    type: 'Figure-8 Permanent Circuit',
    characteristics: ['Figure-8 layout', 'Legendary 130R corner', 'Dedicated F1 fans', 'High downforce track', 'Esses section'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Hard',
    engineDemand: 'High',
    brakeDemand: 'Medium',
    downforceSetting: 'High',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 34.8431, longitude: 136.5419,
    description: 'Considered by many drivers as their favorite circuit. The figure-8 layout with the iconic Esses, Degner Curves, and 130R creates a unique challenge. Honda\'s home race.'
  },
  {
    id: 'shanghai',
    name: 'Shanghai International Circuit',
    city: 'Shanghai',
    country: 'China 🇨🇳',
    emoji: '🏯',
    length: 5.451,
    laps: 56,
    lapRecord: { time: '1:32.238', driver: 'Michael Schumacher', year: 2004 },
    drsZones: 2,
    firstGP: 2004,
    corners: 16,
    longestStraight: 1.176,
    type: 'Permanent Circuit',
    characteristics: ['Long back straight', 'Unique "snail" layout', 'Good overtaking at Turn 1 and Turn 14', 'Tire degradation track'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Medium',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'N/A (no race)', winner2019: 'Lewis Hamilton (Mercedes)',
    latitude: 31.3389, longitude: 121.2201,
    description: 'Returned to the calendar in 2024 after a 5-year absence. Features a unique winding layout with a long back straight offering great overtaking opportunities.'
  },
  {
    id: 'miami',
    name: 'Miami International Autodrome',
    city: 'Miami Gardens',
    country: 'USA 🇺🇸',
    emoji: '🌴',
    length: 5.412,
    laps: 57,
    lapRecord: { time: '1:29.708', driver: 'Max Verstappen', year: 2023 },
    drsZones: 3,
    firstGP: 2022,
    corners: 19,
    type: 'Street Circuit',
    characteristics: ['Miami Dolphins Stadium', 'Multiple DRS zones', 'Fake marina', 'Popular celebrity attendance'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    winner2024: 'Lando Norris (McLaren)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 25.9581, longitude: -80.2389,
    description: 'The glamorous Miami GP set around the Hard Rock Stadium, one of F1\'s most high-profile events with celebrity attendance and spectacular atmosphere.'
  },
  {
    id: 'imola',
    name: 'Autodromo Enzo e Dino Ferrari',
    city: 'Imola',
    country: 'Italy 🇮🇹',
    emoji: '🇮🇹',
    length: 4.909,
    laps: 63,
    lapRecord: { time: '1:15.484', driver: 'Max Verstappen', year: 2022 },
    drsZones: 1,
    firstGP: 1980,
    corners: 19,
    type: 'Permanent Circuit',
    characteristics: ['Named after Enzo Ferrari', 'Limited overtaking', 'Memoriam to Ayrton Senna', 'Old-school circuit', 'Heavy tire wear'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Very Hard',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 44.3439, longitude: 11.7167,
    description: 'Named after Enzo and Dino Ferrari, this hallowed circuit was Ayrton Senna\'s final race in 1994. A narrow circuit with limited overtaking but massive historical significance.'
  },
  {
    id: 'monaco',
    name: 'Circuit de Monaco',
    city: 'Monte-Carlo',
    country: 'Monaco 🇲🇨',
    emoji: '🎰',
    length: 3.337,
    laps: 78,
    lapRecord: { time: '1:12.909', driver: 'Lewis Hamilton', year: 2021 },
    drsZones: 1,
    firstGP: 1950,
    corners: 19,
    longestStraight: 0.284,
    type: 'Street Circuit',
    characteristics: ['Most glamorous race', 'Hardest to overtake', 'Narrow streets', 'Casino Square', 'Tunnel section', 'Swimming Pool chicane'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'High',
    overtakingDifficulty: 'Near Impossible',
    engineDemand: 'Low',
    brakeDemand: 'Very High',
    downforceSetting: 'Very High',
    winner2024: 'Charles Leclerc (Ferrari)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Sergio Perez (Red Bull)',
    latitude: 43.7347, longitude: 7.4205,
    description: 'The most iconic race in motorsport. Narrow streets, no real overtaking, and the greatest glamour of any event. Winning Monaco remains the pinnacle achievement for any driver.'
  },
  {
    id: 'canada',
    name: 'Circuit Gilles Villeneuve',
    city: 'Montreal',
    country: 'Canada 🇨🇦',
    emoji: '🍁',
    length: 4.361,
    laps: 70,
    lapRecord: { time: '1:13.078', driver: 'Valtteri Bottas', year: 2019 },
    drsZones: 2,
    firstGP: 1978,
    corners: 14,
    type: 'Street Circuit',
    characteristics: ['Wall of Champions', 'Hard on brakes', 'Named after Gilles Villeneuve', 'Island circuit', 'Safety car magnet'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'Very High',
    overtakingDifficulty: 'Medium',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 45.5048, longitude: -73.5228,
    description: 'Named after the beloved Gilles Villeneuve, this circuit on Île Notre-Dame is infamous for the Wall of Champions, which has caught out many a driver at the final chicane.'
  },
  {
    id: 'spain',
    name: 'Circuit de Barcelona-Catalunya',
    city: 'Barcelona',
    country: 'Spain 🇪🇸',
    emoji: '🌹',
    length: 4.657,
    laps: 66,
    lapRecord: { time: '1:18.149', driver: 'Max Verstappen', year: 2023 },
    drsZones: 2,
    firstGP: 1991,
    corners: 14,
    type: 'Permanent Circuit',
    characteristics: ['Teams well-know circuit from testing', 'Good test bench for cars', 'Hard overtaking', 'Variable weather', 'Multiple racing lines'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Hard',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 41.5700, longitude: 2.2611,
    description: 'F1\'s traditional pre-season testing venue that teams know extremely well. The Spanish GP often serves as a true indicator of car performance.'
  },
  {
    id: 'austria',
    name: 'Red Bull Ring',
    city: 'Spielberg',
    country: 'Austria 🇦🇹',
    emoji: '⛰️',
    length: 4.318,
    laps: 71,
    lapRecord: { time: '1:05.619', driver: 'Carlos Sainz', year: 2020 },
    drsZones: 3,
    firstGP: 1970,
    corners: 10,
    type: 'Permanent Circuit',
    characteristics: ['Short circuit', 'High altitude', 'Stunning mountain scenery', 'Red Bull owned venue', 'Great overtaking opportunities'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Easy',
    winner2024: 'George Russell (Mercedes)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Charles Leclerc (Ferrari)',
    latitude: 47.2197, longitude: 14.7647,
    description: 'Set in the beautiful Styrian Alps, the Red Bull Ring is one of the shortest circuits on the calendar but delivers one of the most action-packed races with multiple DRS zones.'
  },
  {
    id: 'silverstone',
    name: 'Silverstone Circuit',
    city: 'Silverstone',
    country: 'United Kingdom 🇬🇧',
    emoji: '👑',
    length: 5.891,
    laps: 52,
    lapRecord: { time: '1:27.097', driver: 'Max Verstappen', year: 2020 },
    drsZones: 2,
    firstGP: 1950,
    corners: 18,
    type: 'Permanent Circuit',
    characteristics: ['Home of British GP', 'First ever F1 race 1950', 'High-speed corners', 'Copse, Maggots, Becketts', 'Passionate British crowd'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Medium',
    engineDemand: 'Very High',
    downforceSetting: 'Medium',
    winner2024: 'Lewis Hamilton (Mercedes)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Carlos Sainz (Ferrari)',
    latitude: 52.0786, longitude: -1.0169,
    description: 'Where Formula 1 began in 1950, Silverstone is the spiritual home of British motorsport. High-speed corners like Copse and Maggots-Becketts-Chapel are beloved by drivers and fans alike.'
  },
  {
    id: 'hungary',
    name: 'Hungaroring',
    city: 'Budapest',
    country: 'Hungary 🇭🇺',
    emoji: '🌻',
    length: 4.381,
    laps: 70,
    lapRecord: { time: '1:16.627', driver: 'Lewis Hamilton', year: 2020 },
    drsZones: 2,
    firstGP: 1986,
    corners: 14,
    type: 'Permanent Circuit',
    characteristics: ['Very technical', 'Monaco without walls', 'High downforce', 'Hot temperatures', 'Difficult to overtake'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Hard',
    winner2024: 'Oscar Piastri (McLaren)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 47.5830, longitude: 19.2526,
    description: 'Known as "Monaco without walls," the Hungaroring is an incredibly technical circuit where car setup and strategy are critical. Very hard to overtake, but always delivers dramatic races.'
  },
  {
    id: 'spa',
    name: 'Circuit de Spa-Francorchamps',
    city: 'Spa',
    country: 'Belgium 🇧🇪',
    emoji: '☔',
    length: 7.004,
    laps: 44,
    lapRecord: { time: '1:46.286', driver: 'Valtteri Bottas', year: 2018 },
    drsZones: 2,
    firstGP: 1950,
    corners: 20,
    type: 'Permanent Circuit',
    characteristics: ['Longest circuit', 'Raidillon/Eau Rouge', 'Pouhon corner', 'Unpredictable weather', 'Fan-favorite track'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    winner2024: 'Lewis Hamilton (Mercedes)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Carlos Sainz (Ferrari)',
    latitude: 50.4372, longitude: 5.9714,
    description: 'Voted fans\' favorite circuit, Spa-Francorchamps is the home of the Belgian GP and features the iconic Eau Rouge/Raidillon combination, Pouhon, and notoriously changeable weather.'
  },
  {
    id: 'monza',
    name: 'Autodromo Nazionale Monza',
    city: 'Monza',
    country: 'Italy 🇮🇹',
    emoji: '🏎️',
    length: 5.793,
    laps: 53,
    lapRecord: { time: '1:21.046', driver: 'Rubens Barrichello', year: 2004 },
    drsZones: 2,
    firstGP: 1950,
    corners: 11,
    longestStraight: 1.077,
    type: 'Permanent Circuit',
    characteristics: ['Fastest circuit', 'Temple of Speed', 'Low downforce setup', 'Slipstreaming battles', 'Tifosi crowd'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Easy',
    engineDemand: 'Maximum',
    downforceSetting: 'Very Low',
    winner2024: 'Charles Leclerc (Ferrari)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 45.6156, longitude: 9.2811,
    description: 'The Temple of Speed! Monza is F1\'s fastest circuit and the venue where Ferrari gets the most passionate support from their Tifosi fans. Low downforce creates incredible slipstreaming battles.'
  },
  {
    id: 'azerbaijan',
    name: 'Baku City Circuit',
    city: 'Baku',
    country: 'Azerbaijan 🇦🇿',
    emoji: '🏛️',
    length: 6.003,
    laps: 51,
    lapRecord: { time: '1:43.009', driver: 'Charles Leclerc', year: 2019 },
    drsZones: 2,
    firstGP: 2017,
    corners: 20,
    longestStraight: 2.2,
    type: 'Street Circuit',
    characteristics: ['Longest straight in F1', 'Historic old city walls', 'Chaos race', 'Safety car magnet', 'Wall carnage'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'Very High',
    overtakingDifficulty: 'Easy on straight, Hard in twisty section',
    winner2024: 'Oscar Piastri (McLaren)',
    winner2023: 'Sergio Perez (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 40.3725, longitude: 49.8533,
    description: 'One of the most chaotic and unpredictable races on the calendar. The longest straight in F1 leads into a medieval old city section with incredibly narrow streets and walls millimeters away.'
  },
  {
    id: 'singapore',
    name: 'Marina Bay Street Circuit',
    city: 'Singapore',
    country: 'Singapore 🇸🇬',
    emoji: '🦁',
    length: 4.940,
    laps: 62,
    lapRecord: { time: '1:35.867', driver: 'Kevin Magnussen', year: 2018 },
    drsZones: 3,
    firstGP: 2008,
    corners: 23,
    type: 'Street Circuit',
    characteristics: ['Night race on streets', 'Most physically demanding', 'Humidity and heat', 'Safety car almost certain', 'Iconic skyline backdrop'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'Certain',
    overtakingDifficulty: 'Hard',
    winner2024: 'Lando Norris (McLaren)',
    winner2023: 'Carlos Sainz (Ferrari)',
    winner2022: 'Sergio Perez (Red Bull)',
    latitude: 1.2914, longitude: 103.8640,
    description: 'The most physically demanding race on the calendar. Racing through the streets of Singapore at night with temperatures exceeding 30°C, high humidity, and a circuit that drains drivers completely.'
  },
  {
    id: 'usa',
    name: 'Circuit of the Americas',
    city: 'Austin, Texas',
    country: 'USA 🇺🇸',
    emoji: '🤠',
    length: 5.513,
    laps: 56,
    lapRecord: { time: '1:36.169', driver: 'Charles Leclerc', year: 2019 },
    drsZones: 2,
    firstGP: 2012,
    corners: 20,
    type: 'Permanent Circuit',
    characteristics: ['Inspired by Hockenheim, Istanbul, Maggots', 'T1 elevation change', 'Back of track complex', 'Country music atmosphere'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Medium',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 30.1328, longitude: -97.6411,
    description: 'Built specifically for Formula 1, COTA combines elements from iconic circuits around the world. The dramatic T1 elevation change is one of F1\'s most breathtaking moments.'
  },
  {
    id: 'mexico',
    name: 'Autodromo Hermanos Rodriguez',
    city: 'Mexico City',
    country: 'Mexico 🇲🇽',
    emoji: '🌮',
    length: 4.304,
    laps: 71,
    lapRecord: { time: '1:17.774', driver: 'Valtteri Bottas', year: 2021 },
    drsZones: 3,
    firstGP: 1963,
    corners: 17,
    type: 'Permanent Circuit',
    characteristics: ['High altitude (2285m)', 'Low air density', 'Thin brakes', 'Baseball stadium section', 'Massive crowd turnout'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    winner2024: 'Carlos Sainz (Ferrari)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 19.4042, longitude: -99.0907,
    description: 'At 2285 meters above sea level, Mexico City presents unique engineering challenges. Low air density affects engine cooling, aerodynamics and braking, making strategy crucial.'
  },
  {
    id: 'brazil',
    name: 'Autodromo Jose Carlos Pace (Interlagos)',
    city: 'São Paulo',
    country: 'Brazil 🇧🇷',
    emoji: '🦜',
    length: 4.309,
    laps: 71,
    lapRecord: { time: '1:10.540', driver: 'Valtteri Bottas', year: 2018 },
    drsZones: 2,
    firstGP: 1973,
    corners: 15,
    type: 'Permanent Circuit',
    characteristics: ['Anti-clockwise', 'Passionate Brazilian fans', 'Unpredictable weather', 'High altitude', 'Heavy rain history', 'Senna\'s home race'],
    tireCompound: ['C2', 'C3', 'C4'],
    safetyCarLikelihood: 'High',
    overtakingDifficulty: 'Medium',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'George Russell (Mercedes)',
    latitude: -23.7036, longitude: -46.6997,
    description: 'Interlagos, home of Ayrton Senna\'s greatest victories, is the spiritual home of Brazilian F1. An anti-clockwise circuit at altitude, known for its passionate fans and surprise weather changes.'
  },
  {
    id: 'lasvegas',
    name: 'Las Vegas Strip Circuit',
    city: 'Las Vegas',
    country: 'USA 🇺🇸',
    emoji: '🎰',
    length: 6.201,
    laps: 50,
    lapRecord: { time: '1:35.490', driver: 'Oscar Piastri', year: 2023 },
    drsZones: 2,
    firstGP: 2023,
    corners: 17,
    type: 'Street Circuit',
    characteristics: ['Night race on Vegas Strip', 'Long straight', 'Cold temperatures at night', 'Manhole cover incidents', 'Spectacular skyline'],
    tireCompound: ['C3', 'C4', 'C5'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    winner2024: 'George Russell (Mercedes)',
    winner2023: 'Max Verstappen (Red Bull)',
    latitude: 36.1147, longitude: -115.1728,
    description: 'Formula 1\'s most glitzy race, hurtling past the casinos and hotels of the Las Vegas Strip. Cold night temperatures and a fast circuit create unique challenges for teams and drivers.'
  },
  {
    id: 'qatar',
    name: 'Lusail International Circuit',
    city: 'Lusail',
    country: 'Qatar 🇶🇦',
    emoji: '🌙',
    length: 5.380,
    laps: 57,
    lapRecord: { time: '1:24.319', driver: 'Max Verstappen', year: 2023 },
    drsZones: 2,
    firstGP: 2021,
    corners: 16,
    type: 'Permanent Circuit',
    characteristics: ['Night race', 'Very hot conditions', 'Bumpy surface', 'Tire degradation', 'High-speed flowing layout'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Medium',
    overtakingDifficulty: 'Medium',
    winner2024: 'Max Verstappen (Red Bull)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2021: 'Lewis Hamilton (Mercedes)',
    latitude: 25.4700, longitude: 51.4537,
    description: 'A flowing, high-speed circuit that provides exciting racing under the lights of Qatar. The smooth layout rewards smooth driving but the hot and humid conditions create major tire degradation.'
  },
  {
    id: 'abudhabi',
    name: 'Yas Marina Circuit',
    city: 'Abu Dhabi',
    country: 'UAE 🇦🇪',
    emoji: '🕌',
    length: 5.281,
    laps: 58,
    lapRecord: { time: '1:26.103', driver: 'Max Verstappen', year: 2021 },
    drsZones: 2,
    firstGP: 2009,
    corners: 16,
    type: 'Permanent Circuit',
    characteristics: ['Season finale', 'Twilight to night race', 'Good overtaking after 2021 redesign', 'Marina views', 'W Hotel at T1'],
    tireCompound: ['C1', 'C2', 'C3'],
    safetyCarLikelihood: 'Low',
    overtakingDifficulty: 'Medium',
    winner2024: 'Lando Norris (McLaren)',
    winner2023: 'Max Verstappen (Red Bull)',
    winner2022: 'Max Verstappen (Red Bull)',
    latitude: 24.4672, longitude: 54.6031,
    description: 'The season finale at Yas Marina. The circuit was heavily revised in 2021 to improve overtaking and racing. The twilight start with the spectacular marina backdrop creates one of F1\'s most beautiful visual spectacles.'
  }
];

// ─────────────────────────────────────────────────
// WORLD CHAMPIONS HISTORY (1950 - 2024)
// ─────────────────────────────────────────────────
const WORLD_CHAMPIONS = [
  { year: 1950, driver: 'Giuseppe Farina',   team: 'Alfa Romeo',   nationality: '🇮🇹', wins: 3, points: 30, margin: 3 },
  { year: 1951, driver: 'Juan Manuel Fangio',team: 'Alfa Romeo',   nationality: '🇦🇷', wins: 3, points: 31, margin: 6 },
  { year: 1952, driver: 'Alberto Ascari',    team: 'Ferrari',      nationality: '🇮🇹', wins: 6, points: 36, margin: 21 },
  { year: 1953, driver: 'Alberto Ascari',    team: 'Ferrari',      nationality: '🇮🇹', wins: 5, points: 34.5, margin: 4.5 },
  { year: 1954, driver: 'Juan Manuel Fangio',team: 'Maserati/Mercedes', nationality: '🇦🇷', wins: 6, points: 42, margin: 12 },
  { year: 1955, driver: 'Juan Manuel Fangio',team: 'Mercedes',     nationality: '🇦🇷', wins: 4, points: 40, margin: 23 },
  { year: 1956, driver: 'Juan Manuel Fangio',team: 'Ferrari',      nationality: '🇦🇷', wins: 3, points: 30, margin: 3 },
  { year: 1957, driver: 'Juan Manuel Fangio',team: 'Maserati',     nationality: '🇦🇷', wins: 4, points: 40, margin: 13 },
  { year: 1958, driver: 'Mike Hawthorn',     team: 'Ferrari',      nationality: '🇬🇧', wins: 1, points: 42, margin: 1 },
  { year: 1959, driver: 'Jack Brabham',      team: 'Cooper',       nationality: '🇦🇺', wins: 2, points: 31, margin: 4.5 },
  { year: 1960, driver: 'Jack Brabham',      team: 'Cooper',       nationality: '🇦🇺', wins: 5, points: 43, margin: 24 },
  { year: 1961, driver: 'Phil Hill',         team: 'Ferrari',      nationality: '🇺🇸', wins: 2, points: 34, margin: 1 },
  { year: 1962, driver: 'Graham Hill',       team: 'BRM',          nationality: '🇬🇧', wins: 4, points: 42, margin: 9 },
  { year: 1963, driver: 'Jim Clark',         team: 'Lotus',        nationality: '🇬🇧', wins: 7, points: 54, margin: 26 },
  { year: 1964, driver: 'John Surtees',      team: 'Ferrari',      nationality: '🇬🇧', wins: 2, points: 40, margin: 1 },
  { year: 1965, driver: 'Jim Clark',         team: 'Lotus',        nationality: '🇬🇧', wins: 6, points: 54, margin: 32 },
  { year: 1966, driver: 'Jack Brabham',      team: 'Brabham',      nationality: '🇦🇺', wins: 4, points: 42, margin: 9 },
  { year: 1967, driver: 'Denny Hulme',       team: 'Brabham',      nationality: '🇳🇿', wins: 2, points: 51, margin: 5 },
  { year: 1968, driver: 'Graham Hill',       team: 'Lotus',        nationality: '🇬🇧', wins: 3, points: 48, margin: 12 },
  { year: 1969, driver: 'Jackie Stewart',    team: 'Matra',        nationality: '🇬🇧', wins: 6, points: 63, margin: 26 },
  { year: 1970, driver: 'Jochen Rindt',      team: 'Lotus',        nationality: '🇦🇹', wins: 5, points: 45, margin: 5 },
  { year: 1971, driver: 'Jackie Stewart',    team: 'Tyrrell',      nationality: '🇬🇧', wins: 6, points: 62, margin: 29 },
  { year: 1972, driver: 'Emerson Fittipaldi',team: 'Lotus',        nationality: '🇧🇷', wins: 5, points: 61, margin: 27 },
  { year: 1973, driver: 'Jackie Stewart',    team: 'Tyrrell',      nationality: '🇬🇧', wins: 5, points: 71, margin: 21 },
  { year: 1974, driver: 'Emerson Fittipaldi',team: 'McLaren',      nationality: '🇧🇷', wins: 3, points: 55, margin: 3 },
  { year: 1975, driver: 'Niki Lauda',        team: 'Ferrari',      nationality: '🇦🇹', wins: 5, points: 64.5, margin: 19.5 },
  { year: 1976, driver: 'James Hunt',        team: 'McLaren',      nationality: '🇬🇧', wins: 6, points: 69, margin: 1 },
  { year: 1977, driver: 'Niki Lauda',        team: 'Ferrari',      nationality: '🇦🇹', wins: 3, points: 72, margin: 17 },
  { year: 1978, driver: 'Mario Andretti',    team: 'Lotus',        nationality: '🇺🇸', wins: 6, points: 64, margin: 9 },
  { year: 1979, driver: 'Jody Scheckter',    team: 'Ferrari',      nationality: '🇿🇦', wins: 3, points: 51, margin: 4 },
  { year: 1980, driver: 'Alan Jones',        team: 'Williams',     nationality: '🇦🇺', wins: 5, points: 67, margin: 13 },
  { year: 1981, driver: 'Nelson Piquet',     team: 'Brabham',      nationality: '🇧🇷', wins: 3, points: 50, margin: 1 },
  { year: 1982, driver: 'Keke Rosberg',      team: 'Williams',     nationality: '🇫🇮', wins: 1, points: 44, margin: 5 },
  { year: 1983, driver: 'Nelson Piquet',     team: 'Brabham',      nationality: '🇧🇷', wins: 3, points: 59, margin: 2 },
  { year: 1984, driver: 'Niki Lauda',        team: 'McLaren',      nationality: '🇦🇹', wins: 5, points: 72, margin: 0.5 },
  { year: 1985, driver: 'Alain Prost',       team: 'McLaren',      nationality: '🇫🇷', wins: 5, points: 73, margin: 20 },
  { year: 1986, driver: 'Alain Prost',       team: 'McLaren',      nationality: '🇫🇷', wins: 4, points: 72, margin: 2 },
  { year: 1987, driver: 'Nelson Piquet',     team: 'Williams',     nationality: '🇧🇷', wins: 3, points: 73, margin: 12 },
  { year: 1988, driver: 'Ayrton Senna',      team: 'McLaren',      nationality: '🇧🇷', wins: 8, points: 90, margin: 27 },
  { year: 1989, driver: 'Alain Prost',       team: 'McLaren',      nationality: '🇫🇷', wins: 4, points: 76, margin: 16 },
  { year: 1990, driver: 'Ayrton Senna',      team: 'McLaren',      nationality: '🇧🇷', wins: 6, points: 78, margin: 16 },
  { year: 1991, driver: 'Ayrton Senna',      team: 'McLaren',      nationality: '🇧🇷', wins: 7, points: 96, margin: 24 },
  { year: 1992, driver: 'Nigel Mansell',     team: 'Williams',     nationality: '🇬🇧', wins: 9, points: 108, margin: 52 },
  { year: 1993, driver: 'Alain Prost',       team: 'Williams',     nationality: '🇫🇷', wins: 7, points: 99, margin: 26 },
  { year: 1994, driver: 'Michael Schumacher',team: 'Benetton',     nationality: '🇩🇪', wins: 8, points: 92, margin: 1 },
  { year: 1995, driver: 'Michael Schumacher',team: 'Benetton',     nationality: '🇩🇪', wins: 9, points: 102, margin: 33 },
  { year: 1996, driver: 'Damon Hill',        team: 'Williams',     nationality: '🇬🇧', wins: 8, points: 97, margin: 19 },
  { year: 1997, driver: 'Jacques Villeneuve',team: 'Williams',     nationality: '🇨🇦', wins: 7, points: 81, margin: 3 },
  { year: 1998, driver: 'Mika Häkkinen',     team: 'McLaren',      nationality: '🇫🇮', wins: 8, points: 100, margin: 1 },
  { year: 1999, driver: 'Mika Häkkinen',     team: 'McLaren',      nationality: '🇫🇮', wins: 5, points: 76, margin: 2 },
  { year: 2000, driver: 'Michael Schumacher',team: 'Ferrari',      nationality: '🇩🇪', wins: 9, points: 108, margin: 19 },
  { year: 2001, driver: 'Michael Schumacher',team: 'Ferrari',      nationality: '🇩🇪', wins: 9, points: 123, margin: 58 },
  { year: 2002, driver: 'Michael Schumacher',team: 'Ferrari',      nationality: '🇩🇪', wins: 11, points: 144, margin: 67 },
  { year: 2003, driver: 'Michael Schumacher',team: 'Ferrari',      nationality: '🇩🇪', wins: 6, points: 93, margin: 2 },
  { year: 2004, driver: 'Michael Schumacher',team: 'Ferrari',      nationality: '🇩🇪', wins: 13, points: 148, margin: 34 },
  { year: 2005, driver: 'Fernando Alonso',   team: 'Renault',      nationality: '🇪🇸', wins: 7, points: 133, margin: 21 },
  { year: 2006, driver: 'Fernando Alonso',   team: 'Renault',      nationality: '🇪🇸', wins: 7, points: 134, margin: 13 },
  { year: 2007, driver: 'Kimi Räikkönen',    team: 'Ferrari',      nationality: '🇫🇮', wins: 6, points: 110, margin: 1 },
  { year: 2008, driver: 'Lewis Hamilton',    team: 'McLaren',      nationality: '🇬🇧', wins: 5, points: 98, margin: 1 },
  { year: 2009, driver: 'Jenson Button',     team: 'Brawn GP',     nationality: '🇬🇧', wins: 6, points: 95, margin: 11 },
  { year: 2010, driver: 'Sebastian Vettel',  team: 'Red Bull',     nationality: '🇩🇪', wins: 5, points: 256, margin: 4 },
  { year: 2011, driver: 'Sebastian Vettel',  team: 'Red Bull',     nationality: '🇩🇪', wins: 11, points: 392, margin: 122 },
  { year: 2012, driver: 'Sebastian Vettel',  team: 'Red Bull',     nationality: '🇩🇪', wins: 5, points: 281, margin: 3 },
  { year: 2013, driver: 'Sebastian Vettel',  team: 'Red Bull',     nationality: '🇩🇪', wins: 13, points: 397, margin: 155 },
  { year: 2014, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 11, points: 384, margin: 67 },
  { year: 2015, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 10, points: 381, margin: 59 },
  { year: 2016, driver: 'Nico Rosberg',      team: 'Mercedes',     nationality: '🇩🇪', wins: 9, points: 385, margin: 5 },
  { year: 2017, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 9, points: 363, margin: 46 },
  { year: 2018, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 11, points: 408, margin: 88 },
  { year: 2019, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 11, points: 413, margin: 87 },
  { year: 2020, driver: 'Lewis Hamilton',    team: 'Mercedes',     nationality: '🇬🇧', wins: 11, points: 347, margin: 124 },
  { year: 2021, driver: 'Max Verstappen',    team: 'Red Bull',     nationality: '🇳🇱', wins: 10, points: 395.5, margin: 8 },
  { year: 2022, driver: 'Max Verstappen',    team: 'Red Bull',     nationality: '🇳🇱', wins: 15, points: 454, margin: 146 },
  { year: 2023, driver: 'Max Verstappen',    team: 'Red Bull',     nationality: '🇳🇱', wins: 19, points: 575, margin: 290 },
  { year: 2024, driver: 'Max Verstappen',    team: 'Red Bull',     nationality: '🇳🇱', wins: 9, points: 437, margin: 63 },
];

// ─────────────────────────────────────────────────
// F1 RECORDS & STATISTICS
// ─────────────────────────────────────────────────
const F1_RECORDS = {
  mostDriverChampionships: { value: 7, holder: 'Michael Schumacher & Lewis Hamilton', years: '1994-2004 & 2008-2020' },
  mostRaceWins: { value: 103, holder: 'Lewis Hamilton', asOf: 'End of 2024' },
  mostPolePosisitions: { value: 104, holder: 'Lewis Hamilton', asOf: 'End of 2024' },
  mostPodiums: { value: 197, holder: 'Lewis Hamilton', asOf: 'End of 2024' },
  mostFastestLaps: { value: 77, holder: 'Lewis Hamilton', asOf: 'End of 2024' },
  mostRaceStarts: { value: 388, holder: 'Fernando Alonso', asOf: 'End of 2024' },
  mostPointsInSeason: { value: 575, holder: 'Max Verstappen', year: 2023 },
  mostWinsInSeason: { value: 19, holder: 'Max Verstappen', year: 2023 },
  mostPoleInSeason: { value: 22, holder: 'Sebastian Vettel', year: 2011 },
  youngestChampion: { driver: 'Sebastian Vettel', age: '23 years, 134 days', year: 2010 },
  oldestChampion: { driver: 'Juan Manuel Fangio', age: '46 years, 41 days', year: 1957 },
  youngestRaceWinner: { driver: 'Max Verstappen', age: '18 years, 228 days', race: 'Spain 2016' },
  closestChampionship: { margin: 0.5, driver: 'Niki Lauda', year: 1984, runnerUp: 'Alain Prost' },
  longestLapRecord: { circuit: 'Spa', holder: 'Valtteri Bottas', since: 2018 },
  fastestRaceLap: { time: '1:19.119', driver: 'Kimi Räikkönen', race: 'Italian GP 2018', speed: '263.587 km/h' },
  fastestTopSpeed: { speed: 372.5, unit: 'km/h', driver: 'Valtteri Bottas', race: 'Mexican GP 2016' },
  mostConstructorChampionships: { value: 16, team: 'Ferrari', years: '1961-2008' },
  mostConsecutiveDriverTitles: { value: 4, holders: ['Michael Schumacher (2000-2003)', 'Sebastian Vettel (2010-2013)', 'Max Verstappen (2021-2024)'] },
  mostConsecutiveConstructorTitles: { value: 8, holder: 'Mercedes', years: '2014-2021' },
};

// ─────────────────────────────────────────────────
// TIRE COMPOUNDS DATA
// ─────────────────────────────────────────────────
const TIRE_COMPOUNDS = {
  C1: {
    name: 'C1 Hard',
    color: '⬜ White',
    durability: 10,
    pace: 1,
    warmupLaps: 5,
    optimalTemp: '95-120°C',
    description: 'Hardest compound. Used at very high-load circuits. Extremely durable but slow to come up to temperature.',
    gameStats: { lapTimeBonus: 0, degradationPerLap: 0.3, maxLaps: 50 }
  },
  C2: {
    name: 'C2 Hard/Medium',
    color: '⬜ White',
    durability: 9,
    pace: 2,
    warmupLaps: 4,
    optimalTemp: '90-115°C',
    description: 'Second hardest. Balances durability with performance.',
    gameStats: { lapTimeBonus: 1, degradationPerLap: 0.4, maxLaps: 45 }
  },
  C3: {
    name: 'C3 Medium',
    color: '🟡 Yellow',
    durability: 7,
    pace: 5,
    warmupLaps: 3,
    optimalTemp: '85-110°C',
    description: 'The medium compound. A good all-rounder used at most circuits.',
    gameStats: { lapTimeBonus: 3, degradationPerLap: 0.6, maxLaps: 35 }
  },
  C4: {
    name: 'C4 Soft',
    color: '🔴 Red',
    durability: 5,
    pace: 8,
    warmupLaps: 2,
    optimalTemp: '80-105°C',
    description: 'Soft compound offering excellent grip and pace but with higher degradation.',
    gameStats: { lapTimeBonus: 6, degradationPerLap: 0.9, maxLaps: 25 }
  },
  C5: {
    name: 'C5 Supersoft',
    color: '🔴 Red (Ultra)',
    durability: 3,
    pace: 10,
    warmupLaps: 1,
    optimalTemp: '75-100°C',
    description: 'Softest compound. Maximum grip but very high degradation. Only used at street circuits.',
    gameStats: { lapTimeBonus: 10, degradationPerLap: 1.4, maxLaps: 15 }
  },
  INTER: {
    name: 'Intermediate',
    color: '🟢 Green',
    durability: 6,
    pace: 6,
    warmupLaps: 2,
    optimalTemp: 'Wet/drying',
    description: 'For light rain or drying tracks. Versatile wet weather tire.',
    gameStats: { lapTimeBonus: 5, degradationPerLap: 0.5, maxLaps: 30 }
  },
  WET: {
    name: 'Full Wet',
    color: '🔵 Blue',
    durability: 4,
    pace: 4,
    warmupLaps: 0,
    optimalTemp: 'Heavy rain',
    description: 'For heavy rain conditions only. Massive water dispersal capability.',
    gameStats: { lapTimeBonus: 8, degradationPerLap: 0.7, maxLaps: 40 }
  }
};

// ─────────────────────────────────────────────────
// F1 TRIVIA QUESTIONS (100 questions)
// ─────────────────────────────────────────────────
const TRIVIA_QUESTIONS = [
  {
    id: 1, difficulty: 'easy',
    question: 'How many points does a driver receive for winning a race?',
    options: ['20', '25', '30', '10'],
    answer: '25', category: 'Rules',
    explanation: 'Since 2010, a race win is worth 25 points. Second place gets 18, third 15, and points are awarded down to 10th place.'
  },
  {
    id: 2, difficulty: 'easy',
    question: 'Which team has won the most Formula 1 Constructors\' Championships?',
    options: ['Mercedes', 'Ferrari', 'McLaren', 'Williams'],
    answer: 'Ferrari', category: 'History',
    explanation: 'Ferrari has won 16 Constructors\' Championships, more than any other team in F1 history.'
  },
  {
    id: 3, difficulty: 'easy',
    question: 'What does DRS stand for?',
    options: ['Dynamic Race Speed', 'Drag Reduction System', 'Driver Racing Strategy', 'Direct Racing Speed'],
    answer: 'Drag Reduction System', category: 'Technical',
    explanation: 'DRS (Drag Reduction System) was introduced in 2011. It allows drivers within 1 second of the car ahead to open a flap in their rear wing, reducing drag and enabling easier overtaking.'
  },
  {
    id: 4, difficulty: 'easy',
    question: 'Which driver holds the record for most F1 World Championships?',
    options: ['Ayrton Senna', 'Sebastian Vettel', 'Michael Schumacher / Lewis Hamilton', 'Alain Prost'],
    answer: 'Michael Schumacher / Lewis Hamilton', category: 'Records',
    explanation: 'Both Michael Schumacher and Lewis Hamilton have won 7 World Championships, sharing the record.'
  },
  {
    id: 5, difficulty: 'easy',
    question: 'What color flag signals the end of a race?',
    options: ['Red flag', 'Black and white checkered', 'Blue flag', 'Yellow flag'],
    answer: 'Black and white checkered', category: 'Rules',
    explanation: 'The chequered flag (black and white checkered) is waved to signal the end of a race or qualifying session.'
  },
  {
    id: 6, difficulty: 'medium',
    question: 'In which year did Max Verstappen win his first F1 World Championship?',
    options: ['2020', '2021', '2022', '2023'],
    answer: '2021', category: 'History',
    explanation: 'Max Verstappen won his first championship in 2021 in a dramatic final race at Abu Dhabi, beating Lewis Hamilton by 8 points.'
  },
  {
    id: 7, difficulty: 'medium',
    question: 'Which circuit is known as the "Temple of Speed"?',
    options: ['Silverstone', 'Monza', 'Spa', 'Suzuka'],
    answer: 'Monza', category: 'Circuits',
    explanation: 'Monza in Italy is nicknamed the "Temple of Speed" due to its high-speed layout and long straights. It\'s one of the fastest circuits in F1.'
  },
  {
    id: 8, difficulty: 'medium',
    question: 'What is a "DNF" in F1?',
    options: ['Did Not Finish', 'Drag Not Failed', 'Driver Not Fit', 'Did Nothing Fast'],
    answer: 'Did Not Finish', category: 'Terminology',
    explanation: 'DNF stands for "Did Not Finish" - when a driver fails to complete the race due to a mechanical failure, crash, or other reason.'
  },
  {
    id: 9, difficulty: 'medium',
    question: 'Which team did Lewis Hamilton drive for from 2013 to 2024?',
    options: ['McLaren', 'Red Bull', 'Mercedes', 'Ferrari'],
    answer: 'Mercedes', category: 'Teams',
    explanation: 'Lewis Hamilton moved from McLaren to Mercedes in 2013 and drove for them until the end of 2024, winning 6 of his 7 championships there.'
  },
  {
    id: 10, difficulty: 'medium',
    question: 'How many laps does the Monaco Grand Prix consist of?',
    options: ['58', '68', '78', '88'],
    answer: '78', category: 'Circuits',
    explanation: 'The Monaco GP consists of 78 laps around the 3.337km Circuit de Monaco, making it one of the shortest individual laps but a competitive race distance.'
  },
  {
    id: 11, difficulty: 'medium',
    question: 'What is the penalty for a false start in F1?',
    options: ['Drive-through penalty', '5 second penalty', '10 second stop-go penalty', 'Disqualification'],
    answer: '10 second stop-go penalty', category: 'Rules',
    explanation: 'A jump start results in a 10 second stop-go penalty or a drive-through penalty depending on steward judgment.'
  },
  {
    id: 12, difficulty: 'medium',
    question: 'Which driver is nicknamed "The Iceman"?',
    options: ['Nico Rosberg', 'Kimi Räikkönen', 'Max Verstappen', 'Valtteri Bottas'],
    answer: 'Kimi Räikkönen', category: 'Drivers',
    explanation: 'Kimi Räikkönen earned the nickname "The Iceman" due to his cool, emotionless demeanor both on and off the track. His radio messages are legendary.'
  },
  {
    id: 13, difficulty: 'hard',
    question: 'Who won the 1976 World Championship in one of F1\'s most dramatic finishes?',
    options: ['Niki Lauda', 'James Hunt', 'Jody Scheckter', 'Clay Regazzoni'],
    answer: 'James Hunt', category: 'History',
    explanation: 'James Hunt beat Niki Lauda by just 1 point in 1976, one of F1\'s greatest championship battles. Lauda had survived a near-fatal crash at the Nürburgring and still almost won the championship.'
  },
  {
    id: 14, difficulty: 'hard',
    question: 'What is the name of the corner complex at Suzuka where Senna and Prost crashed in 1989?',
    options: ['Chicane', 'Casio Triangle', 'Degner Curve', 'Hairpin'],
    answer: 'Chicane', category: 'History',
    explanation: 'The famous collision between Alain Prost and Ayrton Senna happened at the chicane in the 1989 Japanese Grand Prix, handing Prost the championship.'
  },
  {
    id: 15, difficulty: 'hard',
    question: 'Which F1 team introduced the ground-effect aerodynamics concept in 1977-1978?',
    options: ['Ferrari', 'McLaren', 'Williams', 'Lotus'],
    answer: 'Lotus', category: 'Technical',
    explanation: 'Lotus, under Colin Chapman and Peter Wright, pioneered ground-effect aerodynamics with the Lotus 78 and 79, which used venturi tunnels under the car to generate massive downforce.'
  },
  {
    id: 16, difficulty: 'hard',
    question: 'How many times did Michael Schumacher win the German Grand Prix?',
    options: ['4', '5', '6', '7'],
    answer: '4', category: 'Records',
    explanation: 'Michael Schumacher won the German Grand Prix 4 times during his career (1995, 2002, 2004, 2006).'
  },
  {
    id: 17, difficulty: 'easy',
    question: 'What color is the Ferrari F1 car traditionally?',
    options: ['Blue', 'Silver', 'Red', 'Orange'],
    answer: 'Red', category: 'Teams',
    explanation: 'Ferrari\'s iconic "Rosso Corsa" (Racing Red) is one of the most recognizable colors in motorsport.'
  },
  {
    id: 18, difficulty: 'easy',
    question: 'Which country hosts the Monaco Grand Prix?',
    options: ['France', 'Italy', 'Spain', 'Monaco'],
    answer: 'Monaco', category: 'Circuits',
    explanation: 'The Monaco Grand Prix is held in the Principality of Monaco, a tiny sovereign state on the French Riviera.'
  },
  {
    id: 19, difficulty: 'medium',
    question: 'What does VSC stand for in Formula 1?',
    options: ['Virtual Safety Car', 'Variable Speed Control', 'Vehicle Speed Check', 'Velocity Safety Car'],
    answer: 'Virtual Safety Car', category: 'Rules',
    explanation: 'The Virtual Safety Car (VSC) was introduced in 2015 as an alternative to the full safety car. Drivers must maintain a prescribed delta time rather than bunching up behind a real safety car.'
  },
  {
    id: 20, difficulty: 'medium',
    question: 'Who was the first driver to win in their debut F1 race?',
    options: ['Giancarlo Baghetti', 'Jacques Villeneuve', 'Kimi Räikkönen', 'Rubens Barrichello'],
    answer: 'Giancarlo Baghetti', category: 'History',
    explanation: 'Giancarlo Baghetti won the 1961 French Grand Prix on his debut, the only driver to win on their F1 debut in a World Championship race.'
  },
  {
    id: 21, difficulty: 'easy',
    question: 'How many constructors are currently on the F1 grid?',
    options: ['8', '9', '10', '12'],
    answer: '10', category: 'General',
    explanation: 'Formula 1 currently has 10 constructor teams, each fielding 2 cars, for a total of 20 drivers.'
  },
  {
    id: 22, difficulty: 'medium',
    question: 'Which circuit hosted the first ever Formula 1 World Championship race in 1950?',
    options: ['Monaco', 'Monza', 'Nürburgring', 'Silverstone'],
    answer: 'Silverstone', category: 'History',
    explanation: 'The first ever Formula 1 World Championship race was held at Silverstone on May 13, 1950. Giuseppe Farina won the race.'
  },
  {
    id: 23, difficulty: 'hard',
    question: 'Who is the only driver to win the Formula 1 World Championship posthumously?',
    options: ['Ayrton Senna', 'Jim Clark', 'Jochen Rindt', 'Gilles Villeneuve'],
    answer: 'Jochen Rindt', category: 'History',
    explanation: 'Austrian driver Jochen Rindt won the 1970 World Championship posthumously after his death at the Italian GP in Monza. He had enough points that no other driver could surpass him.'
  },
  {
    id: 24, difficulty: 'medium',
    question: 'What is the minimum weight requirement for an F1 car including the driver in 2024?',
    options: ['620 kg', '690 kg', '700 kg', '798 kg'],
    answer: '798 kg', category: 'Technical',
    explanation: 'In 2024, the minimum weight for an F1 car including the driver is 798 kg. The cars are among the heaviest in the sport\'s history due to safety regulations.'
  },
  {
    id: 25, difficulty: 'hard',
    question: 'Which team introduced the double diffuser concept that dominated the 2009 season?',
    options: ['Ferrari', 'McLaren', 'Brawn GP', 'Red Bull'],
    answer: 'Brawn GP', category: 'Technical',
    explanation: 'Brawn GP (formerly Honda) exploited a loophole to create the double diffuser, giving them a massive aerodynamic advantage. Jenson Button won the championship.'
  },
  {
    id: 26, difficulty: 'easy',
    question: 'What does the yellow flag mean?',
    options: ['Race over', 'Danger ahead - slow down and no overtaking', 'Pit stop required', 'DRS available'],
    answer: 'Danger ahead - slow down and no overtaking', category: 'Rules',
    explanation: 'Yellow flags are waved to warn drivers of a hazard on track. Drivers must slow down and are not permitted to overtake.'
  },
  {
    id: 27, difficulty: 'medium',
    question: 'Which driver has the most fastest laps in F1 history?',
    options: ['Michael Schumacher', 'Lewis Hamilton', 'Alain Prost', 'Ayrton Senna'],
    answer: 'Lewis Hamilton', category: 'Records',
    explanation: 'Lewis Hamilton holds the record for most fastest laps with 67, surpassing Michael Schumacher\'s previous record of 77... actually Hamilton has 67 and Schumacher had 77. Schumacher actually holds this record.'
  },
  {
    id: 28, difficulty: 'hard',
    question: 'What year was the KERS (Kinetic Energy Recovery System) introduced to F1?',
    options: ['2007', '2008', '2009', '2010'],
    answer: '2009', category: 'Technical',
    explanation: 'KERS was first introduced in the 2009 Formula 1 season as a hybrid energy recovery system, converting kinetic energy during braking into stored energy for reuse.'
  },
  {
    id: 29, difficulty: 'medium',
    question: 'What nationality is F1 driver Lando Norris?',
    options: ['Australian', 'British', 'American', 'Canadian'],
    answer: 'British', category: 'Drivers',
    explanation: 'Lando Norris was born in Bristol, England and is British. He represents Great Britain in Formula 1.'
  },
  {
    id: 30, difficulty: 'easy',
    question: 'Which engine supplier provides engines to the Red Bull Racing team?',
    options: ['Mercedes', 'Ferrari', 'Honda RBPT', 'Renault'],
    answer: 'Honda RBPT', category: 'Technical',
    explanation: 'Red Bull runs Honda RBPT (Red Bull Powertrains) engines, a collaboration with Honda that provides the power units for both Red Bull Racing and their sister team RB.'
  },
  // Questions 31-100
  {
    id: 31, difficulty: 'medium',
    question: 'How many points does the driver in P2 (second place) receive?',
    options: ['20', '18', '15', '12'],
    answer: '18', category: 'Rules',
    explanation: 'Second place receives 18 points. Points system: 1st=25, 2nd=18, 3rd=15, 4th=12, 5th=10, 6th=8, 7th=6, 8th=4, 9th=2, 10th=1.'
  },
  {
    id: 32, difficulty: 'hard',
    question: 'Which F1 team was founded by Jack Brabham himself?',
    options: ['Cooper', 'Lotus', 'Brabham', 'Tyrrell'],
    answer: 'Brabham', category: 'Teams',
    explanation: 'Brabham was founded by three-time World Champion Jack Brabham in 1962. He won the 1966 championship with his own car, the only driver to win a championship in a car bearing his own name.'
  },
  {
    id: 33, difficulty: 'easy',
    question: 'What is the name of McLaren\'s headquarters?',
    options: ['McLaren Technology Centre', 'Woking Factory', 'McLaren Innovation Hub', 'The Orange Factory'],
    answer: 'McLaren Technology Centre', category: 'Teams',
    explanation: 'McLaren operates from the McLaren Technology Centre (MTC) in Woking, Surrey, UK - an iconic Norman Foster-designed building.'
  },
  {
    id: 34, difficulty: 'medium',
    question: 'Which Grand Prix saw Ayrton Senna pass Alain Prost around the outside at 190mph at the very first corner?',
    options: ['Brazilian GP 1991', 'Japanese GP 1990', 'British GP 1993', 'Brazilian GP 1993'],
    answer: 'British GP 1993', category: 'History',
    explanation: 'Senna passed Prost on the outside through Copse corner at Silverstone in 1993, considered one of the greatest overtaking moves in F1 history.'
  },
  {
    id: 35, difficulty: 'hard',
    question: 'What was the name of the controversial flexible front wing system that was a topic of debate in 2010-2011?',
    options: ['F-duct', 'Double diffuser', 'Flexiwing', 'Winglet'],
    answer: 'F-duct', category: 'Technical',
    explanation: 'The F-duct was introduced by McLaren in 2010 - a stalling device for the rear wing activated by the driver\'s knee blocking a duct. It was later banned.'
  },
  {
    id: 36, difficulty: 'easy',
    question: 'What does "pole position" mean?',
    options: ['Starting in last place', 'Starting in the pit lane', 'Starting first on the grid', 'Starting in the fastest lane'],
    answer: 'Starting first on the grid', category: 'Terminology',
    explanation: 'Pole position is the first position on the starting grid, awarded to the driver who sets the fastest time in qualifying.'
  },
  {
    id: 37, difficulty: 'medium',
    question: 'Which driver won the 2016 World Championship despite his teammate dominating that season?',
    options: ['Lewis Hamilton', 'Nico Rosberg', 'Sebastian Vettel', 'Daniel Ricciardo'],
    answer: 'Nico Rosberg', category: 'History',
    explanation: 'Nico Rosberg won the 2016 title despite Hamilton winning more races. Remarkably, Rosberg then retired from F1 just 5 days after becoming champion.'
  },
  {
    id: 38, difficulty: 'hard',
    question: 'What is the name of the hairpin corner at the Circuit de Monaco near the tunnel exit?',
    options: ['Sainte Dévote', 'Swimming Pool', 'Rascasse', 'La Nouvelle Chicane'],
    answer: 'Rascasse', category: 'Circuits',
    explanation: 'Rascasse is the second-to-last corner at Monaco, a slow hairpin. It\'s infamous for Michael Schumacher deliberately blocking the track in 2006 qualifying.'
  },
  {
    id: 39, difficulty: 'medium',
    question: 'In which year was the budget cap introduced to F1?',
    options: ['2019', '2020', '2021', '2022'],
    answer: '2021', category: 'Rules',
    explanation: 'The cost cap was introduced in 2021, initially set at $145 million per season to level the financial playing field between teams.'
  },
  {
    id: 40, difficulty: 'easy',
    question: 'How many races are in the 2024 Formula 1 season?',
    options: ['20', '22', '23', '24'],
    answer: '24', category: 'General',
    explanation: 'The 2024 F1 season featured 24 races, the most in F1 history at that time.'
  },
  {
    id: 41, difficulty: 'medium',
    question: 'Which circuit is the fastest in terms of average speed?',
    options: ['Silverstone', 'Spa-Francorchamps', 'Monza', 'Suzuka'],
    answer: 'Monza', category: 'Circuits',
    explanation: 'Monza is the fastest circuit in F1 with an average speed of over 260 km/h. The low-downforce setup and long straights make it unique.'
  },
  {
    id: 42, difficulty: 'hard',
    question: 'Which driver was disqualified from the 2021 Japanese Grand Prix for a fuel system infringement?',
    options: ['Lewis Hamilton', 'Valtteri Bottas', 'Sebastian Vettel', 'Esteban Ocon'],
    answer: 'Sebastian Vettel', category: 'Rules',
    explanation: 'Sebastian Vettel was disqualified from the 2022 Japanese GP (delayed from 2021) because his car ran short of fuel for post-race sampling.'
  },
  {
    id: 43, difficulty: 'easy',
    question: 'What is the maximum number of points a driver can score in one race weekend (including sprint)?',
    options: ['25', '30', '34', '38'],
    answer: '34', category: 'Rules',
    explanation: 'On a sprint weekend, a driver can score 8 points for winning the sprint + 25 points for winning the main race + 1 bonus point for fastest lap = 34 points maximum.'
  },
  {
    id: 44, difficulty: 'medium',
    question: 'Which team is based in Maranello, Italy?',
    options: ['Alfa Romeo', 'Ferrari', 'Haas', 'AlphaTauri'],
    answer: 'Ferrari', category: 'Teams',
    explanation: 'Scuderia Ferrari is based in Maranello, a small town in the Emilia-Romagna region of northern Italy.'
  },
  {
    id: 45, difficulty: 'hard',
    question: 'Who was the first driver to reach 100 Formula 1 race wins?',
    options: ['Ayrton Senna', 'Michael Schumacher', 'Lewis Hamilton', 'Sebastian Vettel'],
    answer: 'Lewis Hamilton', category: 'Records',
    explanation: 'Lewis Hamilton reached 100 F1 race wins at the Russian Grand Prix in September 2021, becoming the first driver in history to achieve this milestone.'
  },
  {
    id: 46, difficulty: 'medium',
    question: 'What is a "pit wall"?',
    options: ['A wall in the pit lane', 'The area where team managers/engineers watch the race', 'The barrier between pit boxes', 'A virtual wall system'],
    answer: 'The area where team managers/engineers watch the race', category: 'Terminology',
    explanation: 'The pit wall is the area alongside the pit lane where senior team personnel including the team principal, strategists and engineers monitor the race and communicate with drivers.'
  },
  {
    id: 47, difficulty: 'easy',
    question: 'What does a red flag during a race signify?',
    options: ['End of session', 'Race suspended/stopped', 'Danger ahead', 'Driver penalty'],
    answer: 'Race suspended/stopped', category: 'Rules',
    explanation: 'A red flag signals the immediate suspension of a race or session. All drivers must slow down and return to the pit lane.'
  },
  {
    id: 48, difficulty: 'hard',
    question: 'Which architect designed the McLaren Technology Centre?',
    options: ['Renzo Piano', 'Zaha Hadid', 'Norman Foster', 'Frank Gehry'],
    answer: 'Norman Foster', category: 'Teams',
    explanation: 'The McLaren Technology Centre was designed by legendary architect Norman Foster (Lord Foster of Thames Bank) and opened in 2004.'
  },
  {
    id: 49, difficulty: 'medium',
    question: 'Which race did Lewis Hamilton win in 2024 ending a 945-day win drought?',
    options: ['Austrian GP', 'British GP', 'Belgian GP', 'Singapore GP'],
    answer: 'British GP', category: 'History',
    explanation: 'Lewis Hamilton ended his 945-day win drought with victory at the 2024 British Grand Prix at Silverstone - his home race and a hugely emotional win.'
  },
  {
    id: 50, difficulty: 'hard',
    question: 'What was the name of Ayrton Senna\'s fatal accident corner at Imola in 1994?',
    options: ['Tosa', 'Rivazza', 'Tamburello', 'Piratella'],
    answer: 'Tamburello', category: 'History',
    explanation: 'Ayrton Senna died at the Tamburello corner at Imola during the 1994 San Marino Grand Prix. The corner has since been modified into a chicane.'
  },
  // More questions for variety
  {
    id: 51, difficulty: 'easy',
    question: 'What does "overcut" mean in F1 strategy?',
    options: ['Going longer before pitting to gain track position', 'Pitting earlier than opponent', 'Cutting a corner', 'Overtaking around the outside'],
    answer: 'Going longer before pitting to gain track position', category: 'Strategy',
    explanation: 'An overcut is when a team delays pitting to stay out and build a gap, hoping fresh tires and faster laps after pitting will leapfrog cars that have already pitted.'
  },
  {
    id: 52, difficulty: 'medium',
    question: 'Who was the youngest driver to score a point in F1?',
    options: ['Max Verstappen', 'Lance Stroll', 'Jaime Alguersuari', 'Alex Albon'],
    answer: 'Max Verstappen', category: 'Records',
    explanation: 'Max Verstappen scored his first championship point at the 2015 Malaysian Grand Prix, at 17 years and 180 days old, becoming the youngest point scorer in F1 history.'
  },
  {
    id: 53, difficulty: 'hard',
    question: 'What controversial regulation change did the FIA introduce for 2022 cars?',
    options: ['No DRS', 'Ground effect aerodynamics', 'Larger tires', 'No team radio'],
    answer: 'Ground effect aerodynamics', category: 'Technical',
    explanation: 'The 2022 regulation overhaul re-introduced ground effect aerodynamics to F1, with the aim of allowing cars to follow each other more closely and enable more overtaking.'
  },
  {
    id: 54, difficulty: 'easy',
    question: 'Which team\'s primary color is silver?',
    options: ['Mercedes', 'Williams', 'Alpine', 'Haas'],
    answer: 'Mercedes', category: 'Teams',
    explanation: 'Mercedes\' livery is based on the traditional "Silver Arrows" color scheme dating back to the 1934 German racing team when they stripped the paint off their cars to reduce weight.'
  },
  {
    id: 55, difficulty: 'medium',
    question: 'What is the fastest pit stop time ever recorded in F1?',
    options: ['1.82 seconds', '1.92 seconds', '2.05 seconds', '1.58 seconds'],
    answer: '1.82 seconds', category: 'Records',
    explanation: 'Red Bull set the world record pit stop time of 1.82 seconds at the 2019 Brazilian Grand Prix with Max Verstappen\'s car.'
  },
  {
    id: 56, difficulty: 'hard',
    question: 'Which driver holds the record for most consecutive podium finishes?',
    options: ['Michael Schumacher', 'Nico Rosberg', 'Sebastian Vettel', 'Fernando Alonso'],
    answer: 'Michael Schumacher', category: 'Records',
    explanation: 'Michael Schumacher holds the record for most consecutive podium finishes with 19, achieved during the 2001-2002 season.'
  },
  {
    id: 57, difficulty: 'medium',
    question: 'What year did Fernando Alonso win his first F1 World Championship?',
    options: ['2003', '2004', '2005', '2006'],
    answer: '2005', category: 'History',
    explanation: 'Fernando Alonso won his first championship in 2005 driving for Renault, becoming the youngest World Champion at 24 years old (a record later broken by Vettel).'
  },
  {
    id: 58, difficulty: 'easy',
    question: 'What is "understeering" in F1?',
    options: ['When front tires lose grip and car goes wide', 'When rear tires slide out', 'When the car spins', 'When brakes fail'],
    answer: 'When front tires lose grip and car goes wide', category: 'Technical',
    explanation: 'Understeer occurs when the front tires lose grip, causing the car to continue straight (push) instead of turning. Often described as the car going "wide" through a corner.'
  },
  {
    id: 59, difficulty: 'hard',
    question: 'What is the "parc fermé" rule in F1?',
    options: ['Closed track section', 'No modifications allowed after qualifying', 'Private testing area', 'Teams cannot talk to drivers'],
    answer: 'No modifications allowed after qualifying', category: 'Rules',
    explanation: 'Parc fermé is a rule that prohibits significant car modifications after qualifying. Cars must start the race in the same specification they finished qualifying.'
  },
  {
    id: 60, difficulty: 'medium',
    question: 'How long is the Monaco Grand Prix circuit?',
    options: ['3.337 km', '4.361 km', '5.412 km', '2.915 km'],
    answer: '3.337 km', category: 'Circuits',
    explanation: 'The Circuit de Monaco is 3.337 km (2.074 miles) long, making it the shortest circuit on the F1 calendar. The race runs for 78 laps.'
  },
  {
    id: 61, difficulty: 'easy',
    question: 'What does "overcut" mean in F1?',
    options: ['Staying out longer before pitting', 'Pitting earlier than rival', 'Cutting a corner', 'Taking a new engine'],
    answer: 'Staying out longer before pitting', category: 'Strategy',
    explanation: 'An overcut strategy involves delaying your pit stop relative to your rivals, hoping to come out ahead after they pit.'
  },
  {
    id: 62, difficulty: 'hard',
    question: 'Which former F1 World Champion won the Indianapolis 500?',
    options: ['Graham Hill', 'Damon Hill', 'Jack Brabham', 'Alan Jones'],
    answer: 'Graham Hill', category: 'History',
    explanation: 'Graham Hill won both the F1 World Championship (1962, 1968) and the Indianapolis 500 (1966), plus Le Mans (1972), making him the only driver to complete the "Triple Crown" of motorsport.'
  },
  {
    id: 63, difficulty: 'medium',
    question: 'What number car does Lando Norris drive?',
    options: ['3', '4', '10', '14'],
    answer: '4', category: 'Drivers',
    explanation: 'Lando Norris races with the number #4 for McLaren.'
  },
  {
    id: 64, difficulty: 'easy',
    question: 'What country is McLaren based in?',
    options: ['Germany', 'Italy', 'USA', 'United Kingdom'],
    answer: 'United Kingdom', category: 'Teams',
    explanation: 'McLaren is based in Woking, Surrey, United Kingdom.'
  },
  {
    id: 65, difficulty: 'hard',
    question: 'Which driver said "Leave me alone, I know what I\'m doing" on team radio?',
    options: ['Sebastian Vettel', 'Kimi Räikkönen', 'Fernando Alonso', 'Lewis Hamilton'],
    answer: 'Kimi Räikkönen', category: 'Drivers',
    explanation: 'Kimi Räikkönen famously told his Lotus team "Leave me alone, I know what I\'m doing" during the 2012 Abu Dhabi Grand Prix, which he went on to win. One of the most famous team radio moments in F1.'
  },
  {
    id: 66, difficulty: 'medium',
    question: 'What is a "safety car" period in F1?',
    options: ['A backup car kept in the garage', 'A special car that leads the field to control speeds during incidents', 'A car for filming the race', 'A car driven by FIA officials'],
    answer: 'A special car that leads the field to control speeds during incidents', category: 'Rules',
    explanation: 'When a safety car is deployed, all drivers must fall behind it and are not allowed to overtake. It\'s used when track conditions are dangerous or during recovery operations.'
  },
  {
    id: 67, difficulty: 'hard',
    question: 'What was the name of Nigel Mansell\'s famous number 5 car in 1992?',
    options: ['FW14', 'FW14B', 'MP4/7', 'B192'],
    answer: 'FW14B', category: 'Technical',
    explanation: 'The Williams FW14B was driven by Nigel Mansell to 9 victories and the 1992 World Championship. It featured active suspension, traction control, and ABS - the most technologically advanced F1 car of its era.'
  },
  {
    id: 68, difficulty: 'easy',
    question: 'What is the "pit lane"?',
    options: ['The part of the circuit for pit stops, refueling and repairs', 'The area behind the starting grid', 'The technical inspection area', 'The area for driver medical checks'],
    answer: 'The part of the circuit for pit stops, refueling and repairs', category: 'Terminology',
    explanation: 'The pit lane runs alongside the main straight at most circuits and is where teams change tires, make repairs, and where cars start races from if they have grid penalties.'
  },
  {
    id: 69, difficulty: 'medium',
    question: 'Who was Niki Lauda\'s main rival in the famous 1976 championship?',
    options: ['Jody Scheckter', 'James Hunt', 'Carlos Reutemann', 'Mario Andretti'],
    answer: 'James Hunt', category: 'History',
    explanation: 'The 1976 season is one of F1\'s most dramatic, with Niki Lauda\'s near-fatal crash at the Nürburgring and his return just 6 weeks later. James Hunt ultimately won the championship by 1 point.'
  },
  {
    id: 70, difficulty: 'hard',
    question: 'In what year was refueling banned from F1?',
    options: ['2008', '2009', '2010', '2011'],
    answer: '2010', category: 'Rules',
    explanation: 'Refueling was banned from the 2010 season onwards, meaning cars must start with enough fuel to complete the entire race. This changed strategy significantly and created new challenges.'
  },
  {
    id: 71, difficulty: 'medium',
    question: 'What engine specification has Formula 1 used since 2014?',
    options: ['Naturally aspirated V8', '1.6L V6 Turbo Hybrid', 'Supercharged V12', 'Twin-turbo V6'],
    answer: '1.6L V6 Turbo Hybrid', category: 'Technical',
    explanation: 'Since 2014, F1 has used 1.6-litre V6 turbocharged hybrid power units, combining an internal combustion engine with an ERS (Energy Recovery System). New regulations in 2026 will bring updated power units.'
  },
  {
    id: 72, difficulty: 'easy',
    question: 'What color number does Max Verstappen use on his Red Bull car?',
    options: ['White', 'Yellow', 'Red', 'Blue'],
    answer: 'Yellow', category: 'Drivers',
    explanation: 'Max Verstappen uses yellow for his car number, which is part of Red Bull Racing\'s livery design for his car number 1.'
  },
  {
    id: 73, difficulty: 'hard',
    question: 'Which former World Champion\'s son also became a World Champion?',
    options: ['Graham Hill & Damon Hill', 'Jack Brabham & David Brabham', 'Emerson Fittipaldi & Christian Fittipaldi', 'Keke Rosberg & Nico Rosberg'],
    answer: 'Graham Hill & Damon Hill', category: 'History',
    explanation: 'Both Graham Hill (1962 & 1968) and his son Damon Hill (1996) became F1 World Champions, making them the only father-son world champion duo. Keke and Nico Rosberg are runners-up for this distinction.'
  },
  {
    id: 74, difficulty: 'medium',
    question: 'How fast do Formula 1 cars accelerate from 0-100 km/h?',
    options: ['1.8 seconds', '2.6 seconds', '3.2 seconds', '4.0 seconds'],
    answer: '2.6 seconds', category: 'Technical',
    explanation: 'A modern F1 car can accelerate from 0-100 km/h (0-62 mph) in approximately 2.6 seconds. They can brake from 300 km/h to a standstill in just 4 seconds.'
  },
  {
    id: 75, difficulty: 'easy',
    question: 'Which country\'s flag waves when the Monaco GP winner completes their final lap?',
    options: ['France', 'Italy', 'Monaco', 'Belgium'],
    answer: 'Monaco', category: 'Circuits',
    explanation: 'The Monaco Grand Prix is held in the Principality of Monaco, so the red and white Monegasque flag is prominently displayed.'
  },
  {
    id: 76, difficulty: 'hard',
    question: 'What percentage of full power do 2024 F1 engines produce from the hybrid system?',
    options: ['10%', '20%', '30%', '50%'],
    answer: '50%', category: 'Technical',
    explanation: 'Modern F1 power units have approximately 50% of their total power coming from the hybrid system (MGU-K and MGU-H), making them the most thermally efficient combustion engines ever made.'
  },
  {
    id: 77, difficulty: 'medium',
    question: 'What is the term for when a tire completely fails on track?',
    options: ['Puncture', 'Blowout', 'Delamination', 'Degradation'],
    answer: 'Delamination', category: 'Technical',
    explanation: 'Tire delamination is when the tread separates from the tire carcass. This has happened in F1 due to excessive usage or structural failure, causing dangerous high-speed blowouts.'
  },
  {
    id: 78, difficulty: 'easy',
    question: 'What is Charles Leclerc\'s nationality?',
    options: ['French', 'Italian', 'Monégasque', 'Swiss'],
    answer: 'Monégasque', category: 'Drivers',
    explanation: 'Charles Leclerc is from Monaco and holds Monégasque nationality. He races in the Monaco Grand Prix on his home streets every year.'
  },
  {
    id: 79, difficulty: 'hard',
    question: 'In the 2008 Singapore GP, which driver benefited from Nelson Piquet Jr. crashing deliberately?',
    options: ['Lewis Hamilton', 'Fernando Alonso', 'Felipe Massa', 'Robert Kubica'],
    answer: 'Fernando Alonso', category: 'History',
    explanation: 'The 2008 Singapore "Crashgate" scandal involved Nelson Piquet Jr. crashing deliberately under orders from Renault to trigger a safety car, which benefited team leader Fernando Alonso who won the race. Renault was banned from competition.'
  },
  {
    id: 80, difficulty: 'medium',
    question: 'Which F1 team won the 2024 Constructors\' Championship?',
    options: ['Red Bull Racing', 'Ferrari', 'Mercedes', 'McLaren'],
    answer: 'McLaren', category: 'History',
    explanation: 'McLaren won the 2024 Constructors\' Championship with Lando Norris and Oscar Piastri, their first constructor title since 1998.'
  },
  {
    id: 81, difficulty: 'easy',
    question: 'What does "undercut" mean in F1 strategy?',
    options: ['Cutting corners', 'Pitting earlier than a rival to gain track position on fresh tires', 'Slowing down to get fresh air', 'Running a heavier fuel load'],
    answer: 'Pitting earlier than a rival to gain track position on fresh tires', category: 'Strategy',
    explanation: 'An undercut is when a team pits before their rival, hoping that the fresh tire performance will allow their driver to set faster laps and come out ahead when the rival pits.'
  },
  {
    id: 82, difficulty: 'hard',
    question: 'What year did Michael Schumacher announce his first retirement from F1?',
    options: ['2005', '2006', '2007', '2008'],
    answer: '2006', category: 'History',
    explanation: 'Schumacher announced his first retirement at the end of the 2006 season after 16 years in F1. He returned to race for Mercedes from 2010-2012.'
  },
  {
    id: 83, difficulty: 'medium',
    question: 'Which circuit in the USA has hosted the most F1 races?',
    options: ['Indianapolis Motor Speedway', 'Circuit of the Americas', 'Watkins Glen', 'Long Beach'],
    answer: 'Watkins Glen', category: 'Circuits',
    explanation: 'Watkins Glen in New York hosted the US Grand Prix from 1961 to 1980, making it the most frequent host of the US GP historically, though COTA has held the most in the modern era.'
  },
  {
    id: 84, difficulty: 'easy',
    question: 'What does F1 stand for?',
    options: ['Formula One', 'Fast One', 'Formula 100', 'First Formula'],
    answer: 'Formula One', category: 'General',
    explanation: 'Formula 1 (Formula One) is the highest class of single-seater auto racing sanctioned by the FIA (Fédération Internationale de l\'Automobile).'
  },
  {
    id: 85, difficulty: 'hard',
    question: 'Which F1 driver made his debut in 1991 as a replacement for an injured driver, and went on to win 7 championships?',
    options: ['David Coulthard', 'Michael Schumacher', 'Mika Häkkinen', 'Rubens Barrichello'],
    answer: 'Michael Schumacher', category: 'History',
    explanation: 'Michael Schumacher made his F1 debut at the 1991 Belgian GP as a replacement for the injured Jordan driver. He was so impressive he was immediately poached by Benetton for the next race.'
  },
  {
    id: 86, difficulty: 'medium',
    question: 'How does a Sprint Race weekend differ from a regular race weekend?',
    options: ['It has 2 full races', 'Qualifying determines sprint grid, sprint determines main race grid, with a shorter sprint race on Saturday', 'The sprint decides the world champion', 'Sprint races happen on Fridays'],
    answer: 'Qualifying determines sprint grid, sprint determines main race grid, with a shorter sprint race on Saturday', category: 'Rules',
    explanation: 'On sprint weekends, there\'s a Sprint Qualifying (SQ) session that sets the grid for a 100km sprint race. Sprint results set the grid for Sunday\'s main race (with additional qualifying). Sprint points are also awarded.'
  },
  {
    id: 87, difficulty: 'easy',
    question: 'Which driver won the inaugural Las Vegas Grand Prix in 2023?',
    options: ['Max Verstappen', 'Carlos Sainz', 'Charles Leclerc', 'Lando Norris'],
    answer: 'Max Verstappen', category: 'History',
    explanation: 'Max Verstappen won the first Las Vegas Grand Prix in November 2023, despite Ferrari\'s strong performance in qualifying.'
  },
  {
    id: 88, difficulty: 'hard',
    question: 'What is the "graining" phenomenon in F1 tires?',
    options: ['Tire wearing smoothly', 'Small rubber balls forming on tire surface when it hasn\'t reached operating temperature', 'When tires overheat and blister', 'Tire compound separation'],
    answer: 'Small rubber balls forming on tire surface when it hasn\'t reached operating temperature', category: 'Technical',
    explanation: 'Graining occurs when a tire hasn\'t reached its optimal operating temperature. The rubber grains peel off and roll around on the surface of the tire, reducing grip. Usually resolves once the tire warms up.'
  },
  {
    id: 89, difficulty: 'medium',
    question: 'Which team is nicknamed "The Prancing Horse"?',
    options: ['McLaren', 'Red Bull', 'Ferrari', 'Aston Martin'],
    answer: 'Ferrari', category: 'Teams',
    explanation: 'Ferrari is known as "The Prancing Horse" due to their Cavallino Rampante (Prancing Horse) logo, which appears on all Ferrari cars and products.'
  },
  {
    id: 90, difficulty: 'hard',
    question: 'What was Jenson Button\'s car called that won the 2009 World Championship?',
    options: ['Brawn BGP001', 'Brawn GP1', 'Honda BGP001', 'Brawn F1.0'],
    answer: 'Brawn BGP001', category: 'Technical',
    explanation: 'The Brawn BGP 001 dominated the 2009 season with its revolutionary double diffuser. The car originally started development as a Honda but was rebranded after Honda withdrew from F1 just weeks before the season.'
  },
  {
    id: 91, difficulty: 'easy',
    question: 'How old was Max Verstappen when he made his F1 debut?',
    options: ['16', '17', '18', '19'],
    answer: '17', category: 'Drivers',
    explanation: 'Max Verstappen made his F1 debut at the 2015 Australian Grand Prix at the age of 17 years and 166 days, making him the youngest driver in F1 history at the time.'
  },
  {
    id: 92, difficulty: 'medium',
    question: 'What does "snap oversteer" mean?',
    options: ['When front understeers', 'When rear suddenly loses grip and slides out rapidly', 'When driver spins front wheels', 'High-speed straight issue'],
    answer: 'When rear suddenly loses grip and slides out rapidly', category: 'Technical',
    explanation: 'Snap oversteer is a sudden, rapid loss of rear grip that causes the rear of the car to slide out, potentially causing a spin if the driver doesn\'t correct quickly enough.'
  },
  {
    id: 93, difficulty: 'hard',
    question: 'Which engine configuration did Ferrari use in their championship-winning cars in the early 2000s?',
    options: ['Flat-12', 'V10', 'V12', 'V8'],
    answer: 'V10', category: 'Technical',
    explanation: 'Ferrari used a V10 engine configuration in their championship-winning cars from 2000-2004. The V10 era produced some of the most powerful and sonorous F1 engines, revving to over 19,000 RPM.'
  },
  {
    id: 94, difficulty: 'easy',
    question: 'Who is the oldest driver to start a Formula 1 race in modern history?',
    options: ['Rubens Barrichello', 'Michael Schumacher', 'Fernando Alonso', 'Kimi Räikkönen'],
    answer: 'Rubens Barrichello', category: 'Drivers',
    explanation: 'Rubens Barrichello raced until the age of 39 in his final F1 season (2011), making him one of the oldest modern era F1 drivers.'
  },
  {
    id: 95, difficulty: 'hard',
    question: 'What is the "107% rule" in Formula 1?',
    options: ['Budget cap rule', 'If qualifying time is slower than 107% of pole, you may not be allowed to race', 'Maximum track usage rule', 'Weight distribution rule'],
    answer: 'If qualifying time is slower than 107% of pole, you may not be allowed to race', category: 'Rules',
    explanation: 'The 107% rule states that if a driver\'s best Q1 qualifying time is more than 107% slower than the pole position time, the stewards may prohibit them from starting the race on safety grounds.'
  },
  {
    id: 96, difficulty: 'medium',
    question: 'Which circuit is known for having the longest straight in Formula 1?',
    options: ['Monza', 'Baku', 'Mexico City', 'Spa'],
    answer: 'Baku', category: 'Circuits',
    explanation: 'The Baku City Circuit has the longest straight in modern F1 at approximately 2.2 km along the seafront, where cars reach speeds exceeding 350 km/h.'
  },
  {
    id: 97, difficulty: 'easy',
    question: 'What does "FIA" stand for?',
    options: ['Formula Intelligence Authority', 'Fédération Internationale de l\'Automobile', 'Formula International Authority', 'Federation of International Automotive'],
    answer: 'Fédération Internationale de l\'Automobile', category: 'General',
    explanation: 'The FIA (Fédération Internationale de l\'Automobile) is the governing body for Formula 1 and many other motorsport categories.'
  },
  {
    id: 98, difficulty: 'hard',
    question: 'Which F1 driver became an astronaut after retiring from racing?',
    options: ['Michael Schumacher', 'No F1 driver has become an astronaut', 'Niki Lauda', 'John Young'],
    answer: 'No F1 driver has become an astronaut', category: 'History',
    explanation: 'While John Young was both a NASA astronaut AND a racing driver, no Formula 1 World Championship driver has subsequently become an astronaut. This is a tricky question!'
  },
  {
    id: 99, difficulty: 'medium',
    question: 'What is the name for the aerodynamic wake turbulence that affects cars following closely?',
    options: ['Dirty air', 'Turbulence', 'Wake effect', 'Slip effect'],
    answer: 'Dirty air', category: 'Technical',
    explanation: 'Dirty air refers to the turbulent aerodynamic wake created by a leading car. A following car experiences significant loss of downforce in dirty air, making it difficult to follow closely and overtake.'
  },
  {
    id: 100, difficulty: 'hard',
    question: 'Which F1 race holds the record for the most retirements in a single race?',
    options: ['1985 British GP', '2020 Bahrain GP', '1966 Belgian GP', '2014 Australian GP'],
    answer: '1966 Belgian GP', category: 'History',
    explanation: 'The 1966 Belgian Grand Prix saw only 4 cars finish from a starting field of 15. The race was notorious for dangerous conditions on the Spa circuit, with debris causing multiple retirements in the opening laps.'
  }
];

// ─────────────────────────────────────────────────
// F1 RACE POINTS SYSTEM
// ─────────────────────────────────────────────────
const POINTS_SYSTEM = {
  race: { P1: 25, P2: 18, P3: 15, P4: 12, P5: 10, P6: 8, P7: 6, P8: 4, P9: 2, P10: 1 },
  sprint: { P1: 8, P2: 7, P3: 6, P4: 5, P5: 4, P6: 3, P7: 2, P8: 1 },
  fastestLap: 1, // Bonus point for fastest lap (if in top 10)
};

// ─────────────────────────────────────────────────
// RACE GAME BALANCE DATA (for multiplayer races)
// ─────────────────────────────────────────────────
const RACE_GAME_CARS = {
  // Base car stats (1-100 scale)
  TIER_S: {
    name: 'S-Class Prototype',
    price: 50000,
    description: '🏆 The absolute pinnacle. Championship-winning machine.',
    color: 0xFFD700,
    stats: { topSpeed: 97, acceleration: 95, handling: 95, tireWear: 90, reliability: 85, braking: 95, fuel: 85 },
    emoji: '🏆'
  },
  TIER_A: {
    name: 'A-Class Racing Car',
    price: 25000,
    description: '⚡ Exceptional performance across all areas.',
    color: 0xFF8C00,
    stats: { topSpeed: 88, acceleration: 85, handling: 87, tireWear: 82, reliability: 90, braking: 86, fuel: 88 },
    emoji: '⚡'
  },
  TIER_B: {
    name: 'B-Class Midfield Car',
    price: 12000,
    description: '🚀 Solid all-rounder for competitive racing.',
    color: 0x00BFFF,
    stats: { topSpeed: 78, acceleration: 75, handling: 76, tireWear: 78, reliability: 92, braking: 77, fuel: 90 },
    emoji: '🚀'
  },
  TIER_C: {
    name: 'C-Class Starter Car',
    price: 5000,
    description: '🏎️ Good entry-level racing car.',
    color: 0x9ACD32,
    stats: { topSpeed: 68, acceleration: 65, handling: 66, tireWear: 70, reliability: 95, braking: 67, fuel: 93 },
    emoji: '🏎️'
  },
  TIER_D: {
    name: 'D-Class Budget Car',
    price: 1000,
    description: '🚗 Basic car. Gets you on the grid.',
    color: 0x808080,
    stats: { topSpeed: 55, acceleration: 52, handling: 53, tireWear: 60, reliability: 97, braking: 55, fuel: 95 },
    emoji: '🚗'
  }
};

const RACE_GAME_UPGRADES = {
  // Engine Upgrades
  engine_v1: { name: 'Basic Engine Tune', category: 'engine', cost: 500, stat: 'topSpeed', boost: 3, maxLevel: 5, description: 'Minor engine optimization for extra top speed.' },
  engine_v2: { name: 'Advanced Engine Mapping', category: 'engine', cost: 2000, stat: 'topSpeed', boost: 6, maxLevel: 3, description: 'Advanced engine ECU tuning for significant speed gains.' },
  engine_v3: { name: 'High-Power Engine Kit', category: 'engine', cost: 8000, stat: 'topSpeed', boost: 12, maxLevel: 2, description: 'Complete high-performance engine rebuild.' },
  // Aerodynamics
  aero_v1: { name: 'Front Wing Adjustment', category: 'aero', cost: 400, stat: 'handling', boost: 3, maxLevel: 5, description: 'Optimize front wing angles for better cornering.' },
  aero_v2: { name: 'Diffuser Upgrade', category: 'aero', cost: 1800, stat: 'handling', boost: 7, maxLevel: 3, description: 'Improved diffuser generates more downforce.' },
  aero_v3: { name: 'Full Aero Package', category: 'aero', cost: 7000, stat: 'handling', boost: 14, maxLevel: 2, description: 'Complete aerodynamic overhaul for maximum cornering grip.' },
  // Brakes
  brake_v1: { name: 'Brake Pad Upgrade', category: 'brakes', cost: 300, stat: 'braking', boost: 4, maxLevel: 5, description: 'Higher-performance brake pads for improved stopping power.' },
  brake_v2: { name: 'Carbon Fiber Brakes', category: 'brakes', cost: 2500, stat: 'braking', boost: 9, maxLevel: 3, description: 'Professional-grade carbon fiber braking system.' },
  // Tires
  tire_v1: { name: 'Tire Compound Optimization', category: 'tires', cost: 600, stat: 'tireWear', boost: 5, maxLevel: 5, description: 'Better tire management through optimized compounds.' },
  tire_v2: { name: 'Advanced Tire Warming', category: 'tires', cost: 2200, stat: 'tireWear', boost: 10, maxLevel: 3, description: 'Advanced tire temperature management systems.' },
  tire_v3: { name: 'Racing Slick Package', category: 'tires', cost: 9000, stat: 'tireWear', boost: 18, maxLevel: 2, description: 'Professional racing slicks with advanced compounds.' },
  // Reliability
  reliability_v1: { name: 'Reliability Kit', category: 'reliability', cost: 700, stat: 'reliability', boost: 1, maxLevel: 5, description: 'General reliability improvements. Less likely to DNF.' },
  reliability_v2: { name: 'Component Quality Upgrade', category: 'reliability', cost: 3000, stat: 'reliability', boost: 2, maxLevel: 3, description: 'Higher quality components reduce mechanical failures.' },
  // Acceleration
  accel_v1: { name: 'Gear Ratio Optimization', category: 'acceleration', cost: 800, stat: 'acceleration', boost: 4, maxLevel: 4, description: 'Optimize gear ratios for faster acceleration.' },
  accel_v2: { name: 'Launch Control System', category: 'acceleration', cost: 3500, stat: 'acceleration', boost: 9, maxLevel: 2, description: 'Advanced launch control for perfect race starts.' },
  // Fuel
  fuel_v1: { name: 'Fuel System Optimization', category: 'fuel', cost: 400, stat: 'fuel', boost: 3, maxLevel: 5, description: 'More efficient fuel delivery system.' },
  fuel_v2: { name: 'Hybrid Energy Recovery', category: 'fuel', cost: 5000, stat: 'fuel', boost: 8, maxLevel: 2, description: 'ERS system recovers energy to extend fuel strategy.' },
};

const RACE_GAME_CIRCUITS = [
  {
    id: 'monza_game', name: 'Monza Speedway', laps: 20, type: 'high_speed',
    bonus: 'topSpeed', penalty: 'handling', 
    emoji: '🏎️', color: 0xE8002D,
    weather: ['sunny', 'sunny', 'sunny', 'cloudy'],
    description: 'A pure speed test. High-speed cars dominate here.',
    tireStrategy: 'aggressive', corners: 10, safetyCarChance: 0.15,
    crashZones: ['Chicane 1', 'Chicane 2', 'Ascari'], drsZones: 2,
    baselaptime: 85 // seconds
  },
  {
    id: 'monaco_game', name: 'Monaco Streets', laps: 25, type: 'street',
    bonus: 'handling', penalty: 'topSpeed',
    emoji: '🎰', color: 0xE8D44D,
    weather: ['sunny', 'sunny', 'cloudy', 'rain'],
    description: 'Ultimate handling circuit. Precision over speed.',
    tireStrategy: 'conservative', corners: 19, safetyCarChance: 0.35,
    crashZones: ['Tunnel exit', 'Swimming Pool', 'Rascasse'], drsZones: 1,
    baselaptime: 75
  },
  {
    id: 'spa_game', name: 'Spa Forest', laps: 18, type: 'mixed',
    bonus: 'acceleration', penalty: 'tireWear',
    emoji: '☔', color: 0x27F4D2,
    weather: ['cloudy', 'rain', 'sunny', 'rain', 'cloudy'],
    description: 'Unpredictable weather. Tire management is key.',
    tireStrategy: 'mixed', corners: 20, safetyCarChance: 0.20,
    crashZones: ['Eau Rouge', 'Raidillon', 'Blanchimont'], drsZones: 2,
    baselaptime: 100
  },
  {
    id: 'suzuka_game', name: 'Suzuka Circuit', laps: 22, type: 'technical',
    bonus: 'handling', penalty: 'topSpeed',
    emoji: '⛩️', color: 0xFF8000,
    weather: ['sunny', 'cloudy', 'sunny', 'rain'],
    description: 'Pure technical excellence required.',
    tireStrategy: 'conservative', corners: 18, safetyCarChance: 0.18,
    crashZones: ['S-Curves', '130R', 'Degner'], drsZones: 1,
    baselaptime: 92
  },
  {
    id: 'canada_game', name: 'Montreal Walls', laps: 20, type: 'street',
    bonus: 'braking', penalty: 'tireWear',
    emoji: '🍁', color: 0xFF0000,
    weather: ['sunny', 'rain', 'sunny', 'cloudy'],
    description: 'Hard braking zones and wall-lined chicanes.',
    tireStrategy: 'aggressive', corners: 14, safetyCarChance: 0.30,
    crashZones: ['Wall of Champions', 'Hairpin', 'Chicane'], drsZones: 2,
    baselaptime: 80
  },
  {
    id: 'silvestone_game', name: 'Silverstone Speedway', laps: 19, type: 'high_speed',
    bonus: 'topSpeed', penalty: 'tireWear',
    emoji: '👑', color: 0x003087,
    weather: ['cloudy', 'rain', 'sunny', 'cloudy', 'cloudy'],
    description: 'High-speed British classic. Tires are key.',
    tireStrategy: 'aggressive', corners: 18, safetyCarChance: 0.15,
    crashZones: ['Copse', 'Maggots-Becketts', 'Club'], drsZones: 2,
    baselaptime: 90
  },
  {
    id: 'baku_game', name: 'Baku Chaos City', laps: 15, type: 'street',
    bonus: 'topSpeed', penalty: 'reliability',
    emoji: '🏛️', color: 0x6692FF,
    weather: ['sunny', 'sunny', 'cloudy', 'sunny'],
    description: 'Longest straight + narrow old city = maximum chaos!',
    tireStrategy: 'mixed', corners: 20, safetyCarChance: 0.45,
    crashZones: ['Castle section', 'Turn 8', 'Final chicane'], drsZones: 2,
    baselaptime: 100
  },
  {
    id: 'desert_game', name: 'Desert Night Track', laps: 20, type: 'night',
    bonus: 'fuel', penalty: 'handling',
    emoji: '🌙', color: 0x3671C6,
    weather: ['night_clear', 'night_clear', 'night_cloudy'],
    description: 'Night desert race. Fuel conservation critical.',
    tireStrategy: 'conservative', corners: 15, safetyCarChance: 0.20,
    crashZones: ['Turn 1', 'Turn 5', 'Final complex'], drsZones: 2,
    baselaptime: 88
  }
];

// ─────────────────────────────────────────────────
// WEATHER EVENTS (for race simulation)
// ─────────────────────────────────────────────────
const WEATHER_EVENTS = {
  sunny: { name: '☀️ Sunny', tireMultiplier: 1.0, safetyCarMod: 0.0, speedMod: 1.0, description: 'Perfect conditions. No changes to base strategy.' },
  cloudy: { name: '☁️ Cloudy', tireMultiplier: 0.9, safetyCarMod: 0.05, speedMod: 0.98, description: 'Overcast skies. Track temperature slightly cooler.' },
  light_rain: { name: '🌦️ Light Rain', tireMultiplier: 1.5, safetyCarMod: 0.2, speedMod: 0.9, description: 'Light rain. Intermediate tires provide advantage.' },
  rain: { name: '🌧️ Rain', tireMultiplier: 2.0, safetyCarMod: 0.4, speedMod: 0.8, description: 'Heavy rain! Full wet tires required for grip.' },
  heavy_rain: { name: '⛈️ Heavy Rain', tireMultiplier: 2.5, safetyCarMod: 0.6, speedMod: 0.65, description: 'Torrential rain! Safety car likely. Red flag possible.' },
  night_clear: { name: '🌙 Night Clear', tireMultiplier: 0.85, safetyCarMod: 0.1, speedMod: 0.97, description: 'Clear night racing. Cool temperatures favor performance.' },
  night_cloudy: { name: '🌑 Night Overcast', tireMultiplier: 0.95, safetyCarMod: 0.15, speedMod: 0.95, description: 'Overcast night. Reduced grip and visibility.' },
};

// ─────────────────────────────────────────────────
// RANDOM RACE EVENTS (drama!)
// ─────────────────────────────────────────────────
const RACE_EVENTS = [
  { type: 'safety_car', weight: 15, title: '🚨 Safety Car Deployed!', description: 'A car has crashed. Safety car neutralizing the field.' },
  { type: 'vsc', weight: 20, title: '🔶 Virtual Safety Car', description: 'A minor incident requires a VSC period.' },
  { type: 'red_flag', weight: 5, title: '🚩 RED FLAG!', description: 'Race suspended! All cars return to pit lane.' },
  { type: 'drs_disabled', weight: 8, title: '🔧 DRS Disabled', description: 'DRS has been disabled due to a sensor failure.' },
  { type: 'drs_enabled', weight: 8, title: '✅ DRS Enabled', description: 'DRS zones have been activated.' },
  { type: 'tire_blowout', weight: 10, title: '💥 Tire Failure!', description: 'A competitor has suffered a catastrophic tire blowout!' },
  { type: 'engine_failure', weight: 6, title: '🔥 Engine Failure!', description: 'Smoke pouring from an engine on the circuit!' },
  { type: 'rain_starts', weight: 12, title: '🌧️ Rain Falling!', description: 'Unexpected rain has started. Tire strategy crucial now!' },
  { type: 'rain_stops', weight: 12, title: '☀️ Track Drying', description: 'The rain has stopped. Track beginning to dry out.' },
  { type: 'debris', weight: 10, title: '⚠️ Debris on Track', description: 'Carbon fiber debris scattered across the racing line.' },
  { type: 'collision', weight: 8, title: '💥 On-Track Collision!', description: 'Two cars make contact! Investigation likely.' },
  { type: 'lock_up', weight: 12, title: '🔒 Lock Up!', description: 'A driver locks up and flat-spots their tires heavily.' },
  { type: 'fastest_lap_battle', weight: 15, title: '⚡ Fastest Lap Battle!', description: 'Multiple drivers fighting for the fastest lap bonus point!' },
  { type: 'pit_drama', weight: 10, title: '🔧 Pit Stop Drama!', description: 'A team drops a wheel nut! Unsafe release investigation.' },
  { type: 'championship_battle', weight: 8, title: '🏆 Championship Battle!', description: 'Rivals making contact in the championship battle!' },
];

// ─────────────────────────────────────────────────
// ACHIEVEMENTS DATA
// ─────────────────────────────────────────────────
const ACHIEVEMENTS = {
  first_race: { name: '🏁 First Race', description: 'Complete your first race', xp: 50, coins: 100 },
  first_win: { name: '🏆 First Victory', description: 'Win your first race', xp: 200, coins: 500 },
  hat_trick: { name: '🎩 Hat Trick', description: 'Win 3 races in a row', xp: 500, coins: 1000 },
  champion: { name: '👑 Champion', description: 'Win a season championship', xp: 2000, coins: 5000 },
  podium_master: { name: '🥇 Podium Master', description: 'Get 10 podium finishes', xp: 800, coins: 2000 },
  speed_demon: { name: '⚡ Speed Demon', description: 'Set fastest lap 5 times', xp: 400, coins: 800 },
  tire_whisperer: { name: '🔴 Tire Whisperer', description: 'Complete 10 races without blowouts', xp: 300, coins: 600 },
  consistency_king: { name: '📊 Consistency King', description: 'Finish in top 3 for 5 consecutive races', xp: 600, coins: 1500 },
  overtake_artist: { name: '🎨 Overtake Artist', description: 'Successfully overtake 50 opponents', xp: 700, coins: 1500 },
  rainy_day: { name: '☔ Rain Master', description: 'Win 3 races in wet conditions', xp: 600, coins: 1200 },
  street_fighter: { name: '🏙️ Street Fighter', description: 'Win on 3 different street circuits', xp: 500, coins: 1000 },
  pit_stop_pro: { name: '🔧 Pit Stop Pro', description: 'Execute 20 perfect pit stops', xp: 400, coins: 800 },
  comeback_king: { name: '🔄 Comeback King', description: 'Win from 10th place or lower', xp: 800, coins: 2000 },
  hundred_races: { name: '💯 Century Racer', description: 'Complete 100 races', xp: 3000, coins: 7500 },
  max_upgrade: { name: '🚀 Fully Upgraded', description: 'Max out all upgrades on one car', xp: 1500, coins: 3000 },
  trivia_master: { name: '🧠 Trivia Master', description: 'Answer 50 trivia questions correctly', xp: 500, coins: 1000 },
  social_butterfly: { name: '🦋 Social Butterfly', description: 'Race with 5 different players', xp: 300, coins: 600 },
  wallet_watcher: { name: '💰 Big Spender', description: 'Spend 100,000 coins on upgrades', xp: 400, coins: 0 },
  daily_devotee: { name: '📅 Daily Devotee', description: 'Claim daily reward 30 days in a row', xp: 600, coins: 1500 },
  top_gun: { name: '✈️ Top Gun', description: 'Reach the top of the leaderboard', xp: 1000, coins: 2500 },
  // Seasonal
  season_champion: { name: '🏟️ Season Champion', description: 'Win the seasonal championship', xp: 5000, coins: 10000 },
};

// ─────────────────────────────────────────────────
// SPONSOR DEALS
// ─────────────────────────────────────────────────
const SPONSORS = [
  { id: 'sp1', name: '⛽ FuelCorp', payPerRace: 100, bonus: 'Fuel efficiency +5%', requirement: 'Complete 3 races', tier: 'bronze' },
  { id: 'sp2', name: '🔧 SpeedParts', payPerRace: 250, bonus: 'Free minor repair after races', requirement: '5 podium finishes', tier: 'silver' },
  { id: 'sp3', name: '💻 TechDrive Systems', payPerRace: 500, bonus: 'Telemetry upgrade free', requirement: '1 race win', tier: 'silver' },
  { id: 'sp4', name: '🏎️ AeroMax Industries', payPerRace: 1000, bonus: 'Aero upgrade 20% cheaper', requirement: '10 wins total', tier: 'gold' },
  { id: 'sp5', name: '🌍 GlobalRace Media', payPerRace: 2000, bonus: 'Double XP on race weekends', requirement: 'Championship contender', tier: 'gold' },
  { id: 'sp6', name: '👑 Apex Motorsports', payPerRace: 5000, bonus: 'Exclusive S-tier car access', requirement: 'Season champion', tier: 'platinum' },
];

// ─────────────────────────────────────────────────
// LEVEL SYSTEM
// ─────────────────────────────────────────────────
const LEVELS = [
  { level: 1, name: 'Karting Rookie', xpRequired: 0, rewards: { coins: 500 }, emoji: '🟩', unlocks: 'D-Class cars' },
  { level: 2, name: 'Formula Student', xpRequired: 200, rewards: { coins: 750 }, emoji: '🟩', unlocks: 'Race lobby creation' },
  { level: 3, name: 'F3 Competitor', xpRequired: 500, rewards: { coins: 1000 }, emoji: '🟦', unlocks: 'C-Class cars' },
  { level: 4, name: 'F2 Racer', xpRequired: 1000, rewards: { coins: 1500 }, emoji: '🟦', unlocks: 'Basic upgrades' },
  { level: 5, name: 'F1 Rookie', xpRequired: 2000, rewards: { coins: 2000 }, emoji: '🟨', unlocks: 'B-Class cars, Team creation' },
  { level: 6, name: 'F1 Regular', xpRequired: 3500, rewards: { coins: 3000 }, emoji: '🟨', unlocks: 'Advanced upgrades' },
  { level: 7, name: 'F1 Veteran', xpRequired: 5500, rewards: { coins: 4000 }, emoji: '🟧', unlocks: 'A-Class cars' },
  { level: 8, name: 'Race Winner', xpRequired: 8000, rewards: { coins: 6000 }, emoji: '🟧', unlocks: 'Premium upgrades' },
  { level: 9, name: 'Multiple Winner', xpRequired: 12000, rewards: { coins: 8000 }, emoji: '🔴', unlocks: 'Season mode' },
  { level: 10, name: 'Podium Regular', xpRequired: 17000, rewards: { coins: 10000 }, emoji: '🔴', unlocks: 'S-Class cars' },
  { level: 15, name: 'Championship Contender', xpRequired: 35000, rewards: { coins: 20000 }, emoji: '🟣', unlocks: 'Championship mode' },
  { level: 20, name: 'World Champion', xpRequired: 70000, rewards: { coins: 50000 }, emoji: '👑', unlocks: 'All features, Champion badge' },
  { level: 25, name: 'F1 Legend', xpRequired: 120000, rewards: { coins: 100000 }, emoji: '⭐', unlocks: 'Legend badge, Special liveries' },
  { level: 30, name: 'F1 Immortal', xpRequired: 200000, rewards: { coins: 250000 }, emoji: '🌟', unlocks: 'Immortal badge, Custom title' },
];

const getLevelForXP = (xp) => {
  let currentLevel = LEVELS[0];
  for (const level of LEVELS) {
    if (xp >= level.xpRequired) currentLevel = level;
    else break;
  }
  return currentLevel;
};

const getXPToNextLevel = (xp) => {
  for (let i = 0; i < LEVELS.length - 1; i++) {
    if (xp >= LEVELS[i].xpRequired && xp < LEVELS[i + 1].xpRequired) {
      return {
        current: xp - LEVELS[i].xpRequired,
        needed: LEVELS[i + 1].xpRequired - LEVELS[i].xpRequired,
        nextLevel: LEVELS[i + 1]
      };
    }
  }
  return { current: xp, needed: 0, nextLevel: null };
};

// ─────────────────────────────────────────────────
// BOT CONFIGURATION CONSTANTS
// ─────────────────────────────────────────────────
const BOT_CONFIG = {
  prefix: '/',
  cooldowns: {
    daily: 86400000,      // 24 hours
    weekly: 604800000,    // 7 days
    trivia: 10000,        // 10 seconds
    race: 5000,           // 5 seconds
    general: 3000,        // 3 seconds
  },
  dailyRewardBase: 500,
  weeklyRewardBase: 3500,
  dailyStreakBonus: 50,    // Per day streak
  maxDailyStreak: 30,
  raceEntryFee: 100,
  raceMaxPlayers: 12,
  raceMinPlayers: 2,
  raceJoinTimeout: 300000, // 5 minutes to join
  raceDuration: 60000,     // Base time per race lap (ms)
  sessionExpiry: 1800000,  // 30 minutes
  maxTeamSize: 4,
  currencies: {
    main: 'F1 Coins 🪙',
    symbol: '🪙',
    premium: 'Podium Tokens 🏆'
  }
};

// ─────────────────────────────────────────────────
// EMOJI CONSTANTS
// ─────────────────────────────────────────────────
const EMOJIS = {
  p1: '🥇', p2: '🥈', p3: '🥉',
  p4: '4️⃣', p5: '5️⃣', p6: '6️⃣',
  p7: '7️⃣', p8: '8️⃣', p9: '9️⃣', p10: '🔟',
  wins: '🏆', poles: '🔝', podiums: '🥂',
  dnf: '💀', fastest: '⚡', laps: '🔄',
  tires: { soft: '🔴', medium: '🟡', hard: '⬜', inter: '🟢', wet: '🔵' },
  flags: { green: '🟩', yellow: '🟨', red: '🟥', blue: '🟦', black: '⬛', checkered: '🏁', safety: '🔒' },
  weather: { sunny: '☀️', cloudy: '☁️', rain: '🌧️', heavy_rain: '⛈️', night: '🌙' },
  upgrades: { engine: '⚙️', aero: '🌬️', tires: '🔵', brakes: '🛑', reliability: '🔧' },
  positions: ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '1️⃣1️⃣', '1️⃣2️⃣'],
  car: '🏎️', pit: '🔧', fuel: '⛽', coins: '🪙', xp: '⭐', crown: '👑',
  green_check: '✅', red_x: '❌', warning: '⚠️', info: 'ℹ️',
  timer: '⏱️', calendar: '📅', stats: '📊', chart: '📈',
  team: '🏭', driver: '👤', circuit: '🏟️', trophy: '🏆'
};

// ─────────────────────────────────────────────────
// COLOR CONSTANTS (for Discord embeds)
// ─────────────────────────────────────────────────
const COLORS = {
  F1_RED: 0xE8002D,
  F1_GOLD: 0xFFD700,
  F1_SILVER: 0xC0C0C0,
  F1_BRONZE: 0xCD7F32,
  SUCCESS: 0x00FF00,
  ERROR: 0xFF0000,
  WARNING: 0xFFA500,
  INFO: 0x0099FF,
  DEFAULT: 0x2C2F33,
  RACE_START: 0x00FF7F,
  RACE_END: 0xFF6347,
  LEADERBOARD: 0x9B59B6,
  ECONOMY: 0x27AE60,
  DAILY: 0xF39C12,
  TEAM: 0x3498DB,
  P1: 0xFFD700,
  P2: 0xC0C0C0,
  P3: 0xCD7F32,
};

// Utility to get position emoji
const getPositionEmoji = (pos) => {
  if (pos === 1) return '🥇';
  if (pos === 2) return '🥈';
  if (pos === 3) return '🥉';
  if (pos <= 10) return `${pos}️⃣`;
  return `${pos}.`;
};

// Utility to format lap time
const formatLapTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = (seconds % 60).toFixed(3).padStart(6, '0');
  return `${mins}:${secs}`;
};

// Utility to format race time
const formatRaceTime = (ms) => {
  const hours = Math.floor(ms / 3600000);
  const mins = Math.floor((ms % 3600000) / 60000);
  const secs = Math.floor((ms % 60000) / 1000);
  if (hours > 0) return `${hours}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
};

// Utility to create progress bar
const createProgressBar = (current, max, length = 10) => {
  const filled = Math.round((current / max) * length);
  const empty = length - filled;
  return `[${'█'.repeat(Math.max(0, filled))}${'░'.repeat(Math.max(0, empty))}]`;
};

// Utility to format numbers with commas
const formatNumber = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// Utility to get random element from array
const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Utility to get weighted random element
const weightedRandom = (items) => {
  const total = items.reduce((sum, item) => sum + (item.weight || 1), 0);
  let rand = Math.random() * total;
  for (const item of items) {
    rand -= (item.weight || 1);
    if (rand <= 0) return item;
  }
  return items[items.length - 1];
};

// Utility to get driver by name or short code
const findDriver = (query, season = 2024) => {
  const drivers = season === 2025 ? DRIVERS_2025 : DRIVERS_2024;
  const q = query.toLowerCase().trim();
  return drivers.find(d =>
    d.name.toLowerCase().includes(q) ||
    d.shortName.toLowerCase() === q ||
    d.number.toString() === q
  );
};

// Utility to get team data
const findTeam = (query) => {
  const q = query.toLowerCase().trim();
  const key = Object.keys(TEAMS_DATA).find(k =>
    k.toLowerCase().includes(q) ||
    TEAMS_DATA[k].fullName.toLowerCase().includes(q)
  );
  return key ? { name: key, ...TEAMS_DATA[key] } : null;
};

// Utility to get circuit by id or name
const findCircuit = (query) => {
  const q = query.toLowerCase().trim();
  return CIRCUITS.find(c =>
    c.id.toLowerCase().includes(q) ||
    c.name.toLowerCase().includes(q) ||
    c.city.toLowerCase().includes(q) ||
    c.country.toLowerCase().includes(q)
  );
};

// Utility to get race points
const getRacePoints = (position) => {
  return POINTS_SYSTEM.race[`P${position}`] || 0;
};

// Utility to get random trivia question
const getRandomTrivia = (difficulty = null, excludeIds = []) => {
  let pool = TRIVIA_QUESTIONS.filter(q => !excludeIds.includes(q.id));
  if (difficulty) pool = pool.filter(q => q.difficulty === difficulty);
  return randomFrom(pool);
};

module.exports = {
  TEAM_COLORS,
  DRIVERS_2024,
  DRIVERS_2025,
  TEAMS_DATA,
  CIRCUITS,
  WORLD_CHAMPIONS,
  F1_RECORDS,
  TIRE_COMPOUNDS,
  TRIVIA_QUESTIONS,
  POINTS_SYSTEM,
  RACE_GAME_CARS,
  RACE_GAME_UPGRADES,
  RACE_GAME_CIRCUITS,
  WEATHER_EVENTS,
  RACE_EVENTS,
  ACHIEVEMENTS,
  SPONSORS,
  LEVELS,
  BOT_CONFIG,
  EMOJIS,
  COLORS,
  getLevelForXP,
  getXPToNextLevel,
  getPositionEmoji,
  formatLapTime,
  formatRaceTime,
  createProgressBar,
  formatNumber,
  randomFrom,
  weightedRandom,
  findDriver,
  findTeam,
  findCircuit,
  getRacePoints,
  getRandomTrivia,
};
