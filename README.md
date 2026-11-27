# Elux Card

🇬🇧 **English** · 🇸🇪 [Svenska](README.sv.md)

A Lovelace card for Home Assistant that shows the status of appliances connected through the
[ha-electrolux](https://github.com/TTLucian/ha-electrolux) integration (Electrolux, AEG, Frigidaire and others).

<p>
  <img src="images/main-light.png" alt="Elux Card, light theme" width="400">
  <img src="images/main-dark.png" alt="Elux Card, dark theme" width="400">
</p>

*Screenshots use example data.*

- **Offline:** the appliance gets an offline icon (default `mdi:wifi-off`), a red *Offline* label and the time it was last online.
- **Online:** the appliance shows its current state (Running, Paused, Ready to start, End of cycle and so on), plus a live countdown with the time remaining and the estimated finish time.
- **You choose what to monitor:** pick the appliances and the entities to show for each one in the visual editor.

> **Version 1.2.0.** So far the card has only been tested with a **dishwasher**.
> Other appliance types (washers, dryers, ovens, AC, fridges, purifiers, robot vacuums …) should
> work, because the card only uses entities that all ha-electrolux appliances have, but they are
> untested. Please open an issue if something looks wrong on your appliance.

## Requirements

- Home Assistant 2024.x or newer
- The [ha-electrolux](https://github.com/TTLucian/ha-electrolux) integration, set up with at least one appliance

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

Edit a dashboard → **Add card** → search for **Elux Card**. In the editor you can:

- tick the appliances to show and change their order (if you tick none, every appliance is shown)
- set a custom name or icon for each appliance
- pick the entities to monitor for each appliance, either from the entity picker or with the
  one-click suggestions (cycle phase, program, door, temperature, filter state …)
- turn the state, the remaining time, compact layout, hiding of empty values and so on on or off

### YAML example

```yaml
type: custom:elux-card
title: Electrolux
compact: false
devices:
  - device_id: 0123456789abcdef0123456789abcdef
    name: Dishwasher
    entities:
      - sensor.aeg_dishwasher_cycle_phase
      - entity: binary_sensor.aeg_dishwasher_door_state
        name: Door
        icon: mdi:door
  - device_id: fedcba9876543210fedcba9876543210
```

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | – | Card title |
| `devices` | list | all appliances | Appliances to show (see below) |
| `show_state` | bool | `true` | Show the appliance state label |
| `show_time_to_end` | bool | `true` | Show the remaining time and the finish time while a program is running |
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
| `total_seconds` | number | Optional program length; when set, a progress bar is shown |
| `show_state`, `show_time_to_end`, `show_entities_when_offline`, `hide_unknown`, `offline_icon` | | Override the card-wide setting for this appliance |

Tap an appliance or an entity to open its more-info dialog.

## Mini status card

`custom:elux-mini-card` is a compact card that shows **only the appliances where something is going on**
(running, paused, finished, an error …), one line each. When every appliance is off or idle, the card
hides itself. While you edit the dashboard it stays visible and says "No active appliances".

<p>
  <img src="images/mini-light.png" alt="Elux Mini Status Card, light theme" width="400">
  <img src="images/mini-dark.png" alt="Elux Mini Status Card, dark theme" width="400">
</p>

You choose what each line shows: the state, the remaining time (with or without the finish time), the
temperature and any errors. Errors come from the appliance's "problem" sensors (for example *salt missing*
or *rinse aid low* on a dishwasher) and from the integration's alerts list.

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
| `show_time_to_end` | bool | `true` | Remaining time |
| `show_done_at` | bool | `false` | Finish time next to the remaining time |
| `show_temperature` | bool | `false` | Temperature (found automatically; set `temperature_entity` per appliance to choose one) |
| `show_errors` | bool | `true` | Active errors and alerts. An appliance with an error always counts as active |
| `show_offline` | bool | `false` | Count an offline appliance as active and show it |
| `show_name` / `show_icon` | bool | `true` | Appliance name and icon |
| `hide_states` | list | `[OFF, IDLE, STOPPED]` | States that count as inactive, e.g. add `READY_TO_START` or `END_OF_CYCLE` |

## How it works

ha-electrolux creates one device per appliance. The card finds these entities on each device:

- `binary_sensor.*connectivity_state`: online or offline
- `sensor.*appliance_state`: the current state
- `sensor.*time_to_end`: the remaining time (counted down live in the card)
- `sensor.*alerts` and `binary_sensor.*` with the *problem* device class: errors (mini card)
- `sensor.*` with the *temperature* device class: temperature (mini card)

The *Electrolux Cloud* service device is ignored. The card is available in English, Swedish, German, French, Spanish, Dutch, Norwegian, Danish,
Finnish and Polish, and follows the language set in Home Assistant (other languages fall back to English).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Credits

Big thanks to [TTLucian](https://github.com/TTLucian) for the
[ha-electrolux](https://github.com/TTLucian/ha-electrolux) integration. It does all the work of talking to
the Electrolux cloud, and this card would not exist without it. Please star and support that project.

## Disclaimer

This project is independent and is **not affiliated with, endorsed by or sponsored by Electrolux**
(or AEG, Frigidaire or other Electrolux Group brands), nor by the ha-electrolux project. The brand names
are used only to describe the appliances the card works with. All trademarks belong to their owners.

## License

[CC BY-NC 4.0](LICENSE) © Fredrik Rudin. You may share and adapt the card for non-commercial use, with attribution.

The code was written with the help of Claude AI (Anthropic).
