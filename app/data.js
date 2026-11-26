// NIPPON IN NUMBERS — the data. Prefecture population is the 2020 Census
// final count (thousands of people); area is the Geospatial Information
// Authority of Japan's 2020 figure (km2). National series are the census
// counts and the Statistics Bureau's 2024 estimates. Density and shares
// are computed by the app, never stored, so the numbers cannot drift.

export const PREFECTURES = [
  // [name, region, population (thousands, 2020 census), area (km2)]
  ['Hokkaido', 'Hokkaido', 5225, 83424], ['Aomori', 'Tohoku', 1238, 9646],
  ['Iwate', 'Tohoku', 1211, 15275], ['Miyagi', 'Tohoku', 2302, 7282],
  ['Akita', 'Tohoku', 960, 11638], ['Yamagata', 'Tohoku', 1068, 9323],
  ['Fukushima', 'Tohoku', 1834, 13784], ['Ibaraki', 'Kanto', 2867, 6097],
  ['Tochigi', 'Kanto', 1933, 6408], ['Gunma', 'Kanto', 1939, 6362],
  ['Saitama', 'Kanto', 7345, 3798], ['Chiba', 'Kanto', 6287, 5158],
  ['Tokyo', 'Kanto', 14047, 2194], ['Kanagawa', 'Kanto', 9237, 2416],
  ['Niigata', 'Chubu', 2201, 12584], ['Toyama', 'Chubu', 1035, 4248],
  ['Ishikawa', 'Chubu', 1133, 4186], ['Fukui', 'Chubu', 767, 4191],
  ['Yamanashi', 'Chubu', 810, 4465], ['Nagano', 'Chubu', 2049, 13562],
  ['Gifu', 'Chubu', 1979, 10621], ['Shizuoka', 'Chubu', 3633, 7777],
  ['Aichi', 'Chubu', 7542, 5173], ['Mie', 'Kinki', 1770, 5774],
  ['Shiga', 'Kinki', 1414, 4017], ['Kyoto', 'Kinki', 2578, 4612],
  ['Osaka', 'Kinki', 8838, 1905], ['Hyogo', 'Kinki', 5465, 8401],
  ['Nara', 'Kinki', 1325, 3691], ['Wakayama', 'Kinki', 923, 4725],
  ['Tottori', 'Chugoku', 553, 3507], ['Shimane', 'Chugoku', 671, 6708],
  ['Okayama', 'Chugoku', 1888, 7115], ['Hiroshima', 'Chugoku', 2800, 8479],
  ['Yamaguchi', 'Chugoku', 1342, 6113], ['Tokushima', 'Shikoku', 720, 4147],
  ['Kagawa', 'Shikoku', 950, 1877], ['Ehime', 'Shikoku', 1335, 5676],
  ['Kochi', 'Shikoku', 692, 7104], ['Fukuoka', 'Kyushu', 5135, 4987],
  ['Saga', 'Kyushu', 811, 2441], ['Nagasaki', 'Kyushu', 1312, 4131],
  ['Kumamoto', 'Kyushu', 1739, 7409], ['Oita', 'Kyushu', 1124, 6341],
  ['Miyazaki', 'Kyushu', 1070, 7735], ['Kagoshima', 'Kyushu', 1588, 9187],
  ['Okinawa', 'Kyushu', 1467, 2281],
];

export const HEADLINES = [
  { label: 'Total population', value: '123.8 M', note: '2024 estimate, Statistics Bureau' },
  { label: 'Aged 65 or over', value: '29.3 %', note: 'share of population, 2024 — world highest' },
  { label: 'Life expectancy', value: '84.0 yrs', note: '2023: men 81.1, women 87.1' },
  { label: 'Households', value: '60.9 M', note: '2024 estimate; 2.02 people each' },
  { label: 'Births per year', value: '0.72 M', note: '2024, against 1.62 M deaths' },
  { label: 'Land area', value: '377,975 km²', note: 'about 63% of it forested mountains' },
];

// Census counts, millions of people.
export const POPULATION_TREND = [
  [1920, 56.0], [1930, 64.5], [1940, 73.1], [1950, 84.1], [1960, 94.3],
  [1970, 104.7], [1980, 117.1], [1990, 123.6], [2000, 126.9], [2005, 127.8],
  [2010, 128.1], [2015, 127.1], [2020, 126.1], [2024, 123.8],
];

// Share of the population aged 65+, percent.
export const AGING_TREND = [
  [1950, 4.9], [1960, 5.7], [1970, 7.1], [1980, 9.1], [1990, 12.1],
  [2000, 17.4], [2010, 23.0], [2020, 28.6], [2024, 29.3],
];

// Population pyramid 2024: percent of total population in each 5-year
// band, [age band, male %, female %]. Approximate, from the 2024 estimate.
export const PYRAMID = [
  ['0–4', 1.9, 1.8], ['5–9', 2.1, 2.0], ['10–14', 2.2, 2.1], ['15–19', 2.3, 2.2],
  ['20–24', 2.5, 2.3], ['25–29', 2.6, 2.4], ['30–34', 2.7, 2.5], ['35–39', 2.9, 2.7],
  ['40–44', 3.1, 3.0], ['45–49', 3.6, 3.4], ['50–54', 3.9, 3.7], ['55–59', 3.4, 3.3],
  ['60–64', 3.1, 3.1], ['65–69', 3.2, 3.3], ['70–74', 3.6, 3.9], ['75–79', 3.3, 3.8],
  ['80–84', 2.4, 3.2], ['85–89', 1.4, 2.3], ['90+', 0.6, 1.6],
];

export const SOURCES = 'Sources: Statistics Bureau of Japan, Population Census 2020 and Population Estimates 2024; Geospatial Information Authority of Japan, area survey 2020; Ministry of Health, Labour and Welfare, vital statistics 2024. Figures are official published values; densities and shares are computed from them.';
