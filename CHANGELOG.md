# Changelog

## 1.3.1 – 2027-01-01

- When an appliance is offline, all its entities are hidden, because their values are only what the appliance last reported. This also stops the door logic (for example venting) from being shown for an offline appliance
- Removed the `show_entities_when_offline` option

## 1.3.0 – 2027-01-01

- Works with the **official Electrolux integration** (HA 2026.12+, domain `electrolux`) and with **Electrolux Custom** (domain `electrolux_custom`). Before, the card did not find the state, connection and time-left entities of the official integration, so it showed "Online" and a generic icon
- New **countdown**: a progress ring around the appliance icon and a time left that ticks every second, with the finish time. It blinks while paused and uses *End at* or *Time left*
- New **logic checks**: door open while running (error), door open with a delayed start, connection lost during a program, done – ready to unload. A dishwasher door that opens at the end of the program to vent is shown as venting
- New **usage histogram**: running hours or cycles per day for the last 3–31 days, from Home Assistant's history
- **Aligned icons**: everything lines up in one icon column. Entities are sorted in a logical order, and entities that the top row already shows are hidden (`sort_entities`, `hide_redundant`)
- The door row turns green when the door is closed during a program, and red when it is open
- The appliance type is also guessed from the entities and the device name (for example *Diskmaskin*), for the icon and the logic checks
- The editor shows a tip when no *Time left* / *End at* entity is found. With the official integration these are disabled by default
- Mini card: ticking countdown with a small progress bar, plus the same logic checks
- Faster: the cards only redraw when one of their entities changes, appliance lookups are cached, and one shared timer drives all countdowns
- Removed the per-appliance `total_seconds` option; the program length is now worked out automatically
- New texts in all 10 languages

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
