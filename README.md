# Elux Card

🇬🇧 **English** · 🇸🇪 [Svenska](README.sv.md)

Lovelace cards for Home Assistant that show the status of Electrolux, AEG, Frigidaire and other
Electrolux Group appliances. They work with both integrations:

- the **official Electrolux integration** in Home Assistant 2026.12 and newer (domain `electrolux`)
- **Electrolux Custom**, [ha-electrolux](https://github.com/TTLucian/ha-electrolux) by TTLucian (domain `electrolux_custom`, formerly `electrolux`)

<p>
  <img src="images/main-light.png" alt="Elux Card, light theme" width="400">
  <img src="images/main-dark.png" alt="Elux Card, dark theme" width="400">
</p>

*Screenshots use example data.*

- **Countdown:** while a program runs, a ring around the appliance icon fills up and the time left
  ticks down second by second, together with the finish time. While the appliance is paused, the time blinks.
- **Logic checks:** the card knows how an appliance should behave. It warns if the door is open while a
  program runs, asks you to close the door for a delayed start, notices when the connection drops during a
  program, and tells you when the washing is done. When the dishwasher opens its door at the end of the
  program to vent, that is shown as venting, not as a fault. Errors from the appliance (for example *salt missing*) are shown too.
- **Usage histogram:** running hours (or number of cycles) per day for the last 7 days, from Home Assistant's history.
- **Tidy layout:** all icons line up in one column, the entities come in a logical order (program, phase,
  door, temperature …), and entities already shown at the top (state, connection, time left) are hidden.
- **Offline:** the appliance gets an offline icon, a red *Offline* label and the time it was last online.
- **You choose what to show:** pick the appliances and the entities for each one in the visual editor.

> **Version 1.3.0.** So far the card has only been tested with a **dishwasher**. Other appliance types
> (washers, dryers, ovens, AC, fridges, purifiers, robot vacuums …) should work, but are untested.
> Please open an issue if something looks wrong on your appliance.

## Requirements

- Home Assistant 2024.1 or newer
- The official **Electrolux** integration (HA 2026.12+) or **Electrolux Custom**
  ([ha-electrolux](https://github.com/TTLucian/ha-electrolux)), with at least one appliance

> **Countdown with the official integration:** its *Time left* and *End at* entities are **disabled by
> default**. Enable one of them (Settings → Devices & services → Electrolux → your appliance → entities)
> to get the countdown. The card editor reminds you when no such entity is found.

## Installation

### HACS / Marketplace (custom repository)

1. Open HACS (or the Marketplace) → ⋮ → **Custom repositories**.
2. Add `https://github.com/fredrikrudin/Elux-lovelace` with the type **Dashboard** (Lovelace/plugin).
3. Install **Elux Card** and reload the browser.

### Manual

1. Download `dist/elux-card.js` and copy it to `<config>/www/elux-card.js`.
2. Go to **Settings → Dashboards → ⋮ → Resources** and add `/local/elux-card.js` as a *JavaScript module*.
3. Reload the browser (clear the cache if the card doesn't show up).

## Usage

The file contains two cards: **Elux Card** (this section) and **Elux Mini Status Card** (see below).
Edit a dashboard → **Add card** → search for **Elux**. In the Elux Card editor you can:

- tick the appliances to show and change their order (if you tick none, every appliance is shown)
- set a custom name or icon for each appliance
- pick the entities to monitor for each appliance, from the entity picker or with one-click suggestions
- turn the countdown, warnings, histogram, logical order, compact layout and so on on or off

### YAML example

```yaml
type: custom:elux-card
title: Electrolux
devices:
  - device_id: 0123456789abcdef0123456789abcdef
    name: Dishwasher
    entities:
      - select.dishwasher_program
      - sensor.dishwasher_cycle_phase
      - entity: binary_sensor.dishwasher_door_state
        name: Door
  - device_id: fedcba9876543210fedcba9876543210
    show_histogram: false
```

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | – | Card title |
| `devices` | list | all appliances | Appliances to show (see below) |
| `show_state` | bool | `true` | Show the appliance state label |
| `show_time_to_end` | bool | `true` | Show the time left and the finish time while a program runs |
| `countdown` | bool | `true` | Show the time left as a ticking countdown with a progress ring (`false` = a plain text line) |
| `show_warnings` | bool | `true` | Show errors, warnings and hints from the logic checks |
| `sort_entities` | bool | `true` | Put the chosen entities in a logical order (`false` = the order you chose) |
| `hide_redundant` | bool | `true` | Hide chosen entities that the top row already shows (state, connection, time left) |
| `show_histogram` | bool | `true` | Show the usage histogram |
| `histogram_days` | number | `7` | Number of days in the histogram (3–31) |
| `histogram_metric` | `hours` / `cycles` | `hours` | Show running hours or number of cycles per day |
| `show_entities_when_offline` | bool | `false` | Keep showing the chosen entities (dimmed) when the appliance is offline |
| `hide_unknown` | bool | `false` | Hide chosen entities that have no value |
| `compact` | bool | `false` | Smaller layout |
| `offline_icon` | icon | `mdi:wifi-off` | Icon shown for an offline appliance |

Options for each appliance (under `devices`):

| Option | Type | Description |
| --- | --- | --- |
| `device_id` | string | **Required.** Home Assistant device ID of the appliance |
| `name` | string | Override the appliance name |
| `icon` | icon | Override the appliance icon (by default it follows the appliance type) |
| `entities` | list | Entities to monitor: an entity ID, or `{entity, name, icon}` |
| any card option above except `title`, `devices` and `compact` | | Override the card-wide setting for this appliance |

Tap an appliance, an entity or a note to open its more-info dialog.

## Mini status card

`custom:elux-mini-card` is a compact card that shows **only the appliances where something is going on**
(running, paused, finished, drying, an error …), one line each. When every appliance is off or idle, the card
hides itself. While you edit the dashboard it stays visible and says "No active appliances".

<p>
  <img src="images/mini-light.png" alt="Elux Mini Status Card, light theme" width="400">
  <img src="images/mini-dark.png" alt="Elux Mini Status Card, dark theme" width="400">
</p>

You choose what each line shows: the state, the time left (a ticking countdown with a small progress bar,
with or without the finish time), the temperature, and errors and warnings from the same logic checks as the main card.

```yaml
type: custom:elux-mini-card
show_state: true
show_time_to_end: true
show_done_at: true
show_temperature: false
show_errors: true
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | – | Card title |
| `devices` | list | all appliances | Device IDs, or `{device_id, name, icon, temperature_entity}` |
| `show_when` | `active` / `always` | `active` | `active` hides inactive appliances (and the card, if none are active) |
| `show_state` | bool | `true` | State label |
| `show_time_to_end` | bool | `true` | Time left |
| `countdown` | bool | `true` | Ticking countdown with a progress bar (`false` = minutes only) |
| `show_done_at` | bool | `false` | Finish time next to the time left |
| `show_temperature` | bool | `false` | Temperature (found automatically; set `temperature_entity` per appliance to choose one) |
| `show_errors` | bool | `true` | Errors, warnings and hints. An appliance with an error or warning always counts as active |
| `show_offline` | bool | `false` | Count an offline appliance as active and show it |
| `show_name` / `show_icon` | bool | `true` | Appliance name and icon |
| `hide_states` | list | `[OFF, IDLE, STOPPED]` | States that count as inactive, e.g. add `READY_TO_START` or `END_OF_CYCLE` |

## How it works

Both integrations create one device per appliance. The card looks for these entities on each device
(the names differ a little between the integrations; the card handles both):

| What | Official integration | Electrolux Custom |
| --- | --- | --- |
| Online / offline | `binary_sensor.*_connection_state` | `binary_sensor.*_connectivity_state` |
| State | `sensor.*_appliance_state` | `sensor.*_appliance_state` |
| Time left | `sensor.*_time_left`, `sensor.*_end_at` (enable them first) | `sensor.*_time_to_end` |
| Door | `binary_sensor.*_door_state` | `*_door_state` |
| Errors | – | `sensor.*_alerts`, *problem* binary sensors |

The appliance type (for the icon and the logic checks) comes from the model with Electrolux Custom. With the
official integration it comes from the appliance's entities, or from its name (for example *Diskmaskin* or *Dishwasher*).
Set `icon` on an appliance if the guess is wrong.

**Logic checks**

| Situation | Shown as |
| --- | --- |
| Door open while a program runs | Error, door row in red |
| Door open with a delayed start | Warning: close the door to start |
| Connection lost while a program runs | Warning |
| Dishwasher door opened at the end of a program, within 20 minutes of the program finishing (shown for up to 6 hours) | Hint: door opened to vent and dry, door row in blue. A door opened by hand later is not counted |
| Washer, dryer or dishwasher finished, door still closed | Hint: done – ready to unload |
| Appliance errors and alerts | Error |

**Histogram:** the card reads the state entity's history through Home Assistant's history API, counts each
start of a program as a cycle and adds up the running time per day. It refreshes after each program and every 15 minutes.
The history only goes back as far as your recorder keeps data (10 days by default).

**Performance:** the card redraws only when one of its appliance's entities changes. The countdown ticks
through one shared timer that updates only the digits and the ring.

The *Electrolux Cloud* service device is ignored. The card is available in English, Swedish, German, French,
Spanish, Dutch, Norwegian, Danish, Finnish and Polish, and follows the language set in Home Assistant
(other languages fall back to English).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Credits

Big thanks to [TTLucian](https://github.com/TTLucian) for the
[ha-electrolux](https://github.com/TTLucian/ha-electrolux) integration (Electrolux Custom). This card started
on top of it and would not exist without it. Please star and support that project. Thanks also to the
Home Assistant team for the official Electrolux integration.

## Disclaimer

This project is independent and is **not affiliated with, endorsed by or sponsored by Electrolux**
(or AEG, Frigidaire or other Electrolux Group brands), nor by the ha-electrolux project or Home Assistant.
The brand names are used only to describe the appliances the card works with. All trademarks belong to their owners.

## License

[CC BY-NC 4.0](LICENSE) © Fredrik Rudin. You may share and adapt the card for non-commercial use, with attribution.

The code was written with the help of Claude AI (Anthropic).
