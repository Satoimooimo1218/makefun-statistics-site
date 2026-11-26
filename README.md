# Nippon in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Satoimooimo1218/makefun-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Satoimooimo1218/makefun-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national-statistics site for make.fun's "Make the best
national statistics site" bounty: Japan's official statistics presented
as a readable page instead of a spreadsheet.

## Use

Open `app/index.html` in a browser (desktop or phone). It runs fully
offline — no build step, no network, no external assets.

Four views:

- **Overview** — the six headline numbers (population, ageing, life
  expectancy, households, births, land), the eight largest prefectures
  as bars, and a hand-drawn population pyramid for 2024.
- **47 Prefectures** — every prefecture's 2020 Census population, area,
  computed density and national share, with live search and four sorts.
- **Trends** — a century of census population (1920–2024) and the ageing
  curve, drawn on canvas with axes.
- **Compare** — any two prefectures side by side, with the population
  ratio between them.

## Data

Prefecture populations are the Population Census 2020 final counts;
areas are the Geospatial Information Authority of Japan's 2020 survey;
headline and trend figures are the Statistics Bureau's 2024 estimates
and the Ministry of Health, Labour and Welfare's vital statistics.
Densities and shares are computed in the app from those published
values, so they cannot drift from the sources. Sources are printed in
the page footer and in `app/data.js`.

## Hand-in

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library. Try it with
`MAKEFUN_OUTPUT_DIR=out node main.ts`. The screenshots are real renders
of the running site in headless Chrome (three desktop views and one
390×844 phone view), each under the 256 KiB cap.

## Referral

Building on make.fun too? Join with referral code **jwj4pxny**: https://make.fun/r/jwj4pxny
