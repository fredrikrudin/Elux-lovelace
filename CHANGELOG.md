# Changelog

## 1.2.0 – 2026-11-27

- New card: **Elux Mini Status Card** (`custom:elux-mini-card`). Shows only the appliances where something is going on, and hides itself when nothing is
- The mini card lets you choose what to show: state, remaining time, finish time, temperature and errors (problem sensors and alerts list), plus name and icon
- The mini card lets you choose which states count as inactive, and whether to include offline appliances
- Fix: the appliance icon in the main card now takes the colour of its state (for example green while running, red when offline)
- README: added screenshots of both cards
- Fix: numeric values such as temperatures kept their unit on older Home Assistant versions

## 1.1.0 – 2026-11-26

- New languages: German, French, Spanish, Dutch, Norwegian (Bokmål, also used for Nynorsk), Danish, Finnish and Polish

## 1.0.0 – 2026-11-26

First stable release. Same as 1.0.0-beta.1, which was tested with a dishwasher.

## 1.0.0-beta.1 – 2026-11-26

First beta.

- Card for appliances from the ha-electrolux integration, with automatic discovery of the appliances
- Offline detection through the connectivity sensor, with an offline icon and the time the appliance was last online
- Appliance state with colours for each state; live countdown of the remaining time and the finish time
- You choose the entities to monitor for each appliance, with one-click suggestions
- Visual editor: choose the appliances and their order, and set a name and icon for each
- Options: compact layout, hiding empty values, showing entities while offline, a custom offline icon
- English and Swedish
- Tested with a dishwasher only
- Credits to TTLucian/ha-electrolux and a disclaimer that the project is not affiliated with or sponsored by Electrolux
