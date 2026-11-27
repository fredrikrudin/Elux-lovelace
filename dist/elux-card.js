/**
 * Elux Card – Lovelace card for the ha-electrolux integration
 * https://github.com/fredrikrudin/Elux-lovelace
 *
 * Shows the connection status and current state of Electrolux / AEG / Frigidaire
 * appliances added through https://github.com/TTLucian/ha-electrolux.
 * Offline appliances get an offline icon; online appliances show their state,
 * remaining time and any entities you pick in the editor.
 */

const CARD_VERSION = "1.2.0";
const INTEGRATION = "electrolux";

console.info(
  `%c ELUX-CARD %c ${CARD_VERSION} `,
  "color:#fff;background:#041e50;font-weight:700;padding:2px 4px;border-radius:3px 0 0 3px",
  "color:#041e50;background:#c8d4e8;font-weight:700;padding:2px 4px;border-radius:0 3px 3px 0"
);

/* ------------------------------------------------------------------ i18n -- */

const STRINGS = {
  en: {
    offline: "Offline",
    online: "Online",
    remaining: "Remaining",
    done_at: "Done",
    last_seen: "Last online",
    no_devices: "No Electrolux appliances found. Is the ha-electrolux integration installed?",
    unknown_device: "Appliance not found",
    editor_title: "Title",
    editor_devices: "Appliances",
    editor_devices_help:
      "Pick the appliances to show. Leave all unticked to show every appliance automatically.",
    editor_name: "Name (optional)",
    editor_icon: "Icon (optional)",
    editor_entities: "Entities to monitor",
    editor_show_state: "Show appliance state",
    editor_show_time: "Show remaining time",
    editor_show_offline_entities: "Show entities while offline",
    editor_hide_unknown: "Hide entities without a value",
    editor_compact: "Compact layout",
    editor_offline_icon: "Offline icon",
    editor_options: "Options",
    editor_suggest: "Suggested",
    mini_none: "No active appliances",
    editor_mini_devices: "Appliances (empty = all)",
    editor_show_when: "Show the card",
    editor_when_active: "Only when something is going on",
    editor_when_always: "Always",
    editor_show_done_at: "Show finish time",
    editor_show_temperature: "Show temperature",
    editor_show_errors: "Show errors",
    editor_show_offline: "Show offline appliances",
    editor_show_name: "Show name",
    editor_show_icon: "Show icon",
    editor_hide_states: "States that count as inactive",
  },
  sv: {
    offline: "Offline",
    online: "Online",
    remaining: "Kvar",
    done_at: "Klar",
    last_seen: "Senast online",
    no_devices: "Inga Electrolux-apparater hittades. Är ha-electrolux installerad?",
    unknown_device: "Apparaten hittades inte",
    editor_title: "Rubrik",
    editor_devices: "Apparater",
    editor_devices_help:
      "Välj vilka apparater som ska visas. Lämna alla omarkerade för att visa alla automatiskt.",
    editor_name: "Namn (valfritt)",
    editor_icon: "Ikon (valfritt)",
    editor_entities: "Entiteter att övervaka",
    editor_show_state: "Visa apparatens status",
    editor_show_time: "Visa återstående tid",
    editor_show_offline_entities: "Visa entiteter när offline",
    editor_hide_unknown: "Dölj entiteter utan värde",
    editor_compact: "Kompakt layout",
    editor_offline_icon: "Offline-ikon",
    editor_options: "Inställningar",
    editor_suggest: "Förslag",
    mini_none: "Inga aktiva apparater",
    editor_mini_devices: "Apparater (tomt = alla)",
    editor_show_when: "Visa kortet",
    editor_when_active: "Bara när något pågår",
    editor_when_always: "Alltid",
    editor_show_done_at: "Visa sluttid",
    editor_show_temperature: "Visa temperatur",
    editor_show_errors: "Visa fel",
    editor_show_offline: "Visa apparater som är offline",
    editor_show_name: "Visa namn",
    editor_show_icon: "Visa ikon",
    editor_hide_states: "Statusar som räknas som inaktiva",
  },
  de: {
    offline: "Offline",
    online: "Online",
    remaining: "Verbleibend",
    done_at: "Fertig",
    last_seen: "Zuletzt online",
    no_devices: "Keine Electrolux-Geräte gefunden. Ist die Integration ha-electrolux installiert?",
    unknown_device: "Gerät nicht gefunden",
    editor_title: "Titel",
    editor_devices: "Geräte",
    editor_devices_help: "Wähle die anzuzeigenden Geräte. Lässt du alle leer, werden alle Geräte automatisch angezeigt.",
    editor_name: "Name (optional)",
    editor_icon: "Symbol (optional)",
    editor_entities: "Zu überwachende Entitäten",
    editor_show_state: "Gerätestatus anzeigen",
    editor_show_time: "Restzeit anzeigen",
    editor_show_offline_entities: "Entitäten auch offline anzeigen",
    editor_hide_unknown: "Entitäten ohne Wert ausblenden",
    editor_compact: "Kompaktes Layout",
    editor_offline_icon: "Offline-Symbol",
    editor_options: "Optionen",
    editor_suggest: "Vorschläge",
    mini_none: "Keine aktiven Geräte",
    editor_mini_devices: "Geräte (leer = alle)",
    editor_show_when: "Karte anzeigen",
    editor_when_active: "Nur wenn etwas läuft",
    editor_when_always: "Immer",
    editor_show_done_at: "Endzeit anzeigen",
    editor_show_temperature: "Temperatur anzeigen",
    editor_show_errors: "Fehler anzeigen",
    editor_show_offline: "Offline-Geräte anzeigen",
    editor_show_name: "Name anzeigen",
    editor_show_icon: "Symbol anzeigen",
    editor_hide_states: "Status, die als inaktiv gelten",
  },
  fr: {
    offline: "Hors ligne",
    online: "En ligne",
    remaining: "Restant",
    done_at: "Fin",
    last_seen: "Dernière connexion",
    no_devices: "Aucun appareil Electrolux trouvé. L'intégration ha-electrolux est-elle installée ?",
    unknown_device: "Appareil introuvable",
    editor_title: "Titre",
    editor_devices: "Appareils",
    editor_devices_help: "Choisissez les appareils à afficher. Si aucun n'est coché, tous les appareils sont affichés automatiquement.",
    editor_name: "Nom (facultatif)",
    editor_icon: "Icône (facultative)",
    editor_entities: "Entités à surveiller",
    editor_show_state: "Afficher l'état de l'appareil",
    editor_show_time: "Afficher le temps restant",
    editor_show_offline_entities: "Afficher les entités hors ligne",
    editor_hide_unknown: "Masquer les entités sans valeur",
    editor_compact: "Affichage compact",
    editor_offline_icon: "Icône hors ligne",
    editor_options: "Options",
    editor_suggest: "Suggestions",
    mini_none: "Aucun appareil actif",
    editor_mini_devices: "Appareils (vide = tous)",
    editor_show_when: "Afficher la carte",
    editor_when_active: "Seulement quand il se passe quelque chose",
    editor_when_always: "Toujours",
    editor_show_done_at: "Afficher l'heure de fin",
    editor_show_temperature: "Afficher la température",
    editor_show_errors: "Afficher les erreurs",
    editor_show_offline: "Afficher les appareils hors ligne",
    editor_show_name: "Afficher le nom",
    editor_show_icon: "Afficher l'icône",
    editor_hide_states: "États considérés comme inactifs",
  },
  es: {
    offline: "Sin conexión",
    online: "En línea",
    remaining: "Restante",
    done_at: "Termina",
    last_seen: "Última conexión",
    no_devices: "No se encontraron electrodomésticos Electrolux. ¿Está instalada la integración ha-electrolux?",
    unknown_device: "Electrodoméstico no encontrado",
    editor_title: "Título",
    editor_devices: "Electrodomésticos",
    editor_devices_help: "Elige los electrodomésticos que se mostrarán. Si no marcas ninguno, se muestran todos automáticamente.",
    editor_name: "Nombre (opcional)",
    editor_icon: "Icono (opcional)",
    editor_entities: "Entidades a supervisar",
    editor_show_state: "Mostrar el estado del electrodoméstico",
    editor_show_time: "Mostrar el tiempo restante",
    editor_show_offline_entities: "Mostrar entidades sin conexión",
    editor_hide_unknown: "Ocultar entidades sin valor",
    editor_compact: "Diseño compacto",
    editor_offline_icon: "Icono sin conexión",
    editor_options: "Opciones",
    editor_suggest: "Sugerencias",
    mini_none: "No hay electrodomésticos activos",
    editor_mini_devices: "Electrodomésticos (vacío = todos)",
    editor_show_when: "Mostrar la tarjeta",
    editor_when_active: "Solo cuando hay actividad",
    editor_when_always: "Siempre",
    editor_show_done_at: "Mostrar la hora de fin",
    editor_show_temperature: "Mostrar la temperatura",
    editor_show_errors: "Mostrar errores",
    editor_show_offline: "Mostrar electrodomésticos sin conexión",
    editor_show_name: "Mostrar el nombre",
    editor_show_icon: "Mostrar el icono",
    editor_hide_states: "Estados que cuentan como inactivos",
  },
  nl: {
    offline: "Offline",
    online: "Online",
    remaining: "Resterend",
    done_at: "Klaar",
    last_seen: "Laatst online",
    no_devices: "Geen Electrolux-apparaten gevonden. Is de integratie ha-electrolux geïnstalleerd?",
    unknown_device: "Apparaat niet gevonden",
    editor_title: "Titel",
    editor_devices: "Apparaten",
    editor_devices_help: "Kies de apparaten die getoond worden. Laat alles leeg om automatisch alle apparaten te tonen.",
    editor_name: "Naam (optioneel)",
    editor_icon: "Pictogram (optioneel)",
    editor_entities: "Te bewaken entiteiten",
    editor_show_state: "Apparaatstatus tonen",
    editor_show_time: "Resterende tijd tonen",
    editor_show_offline_entities: "Entiteiten tonen als offline",
    editor_hide_unknown: "Entiteiten zonder waarde verbergen",
    editor_compact: "Compacte weergave",
    editor_offline_icon: "Offline-pictogram",
    editor_options: "Opties",
    editor_suggest: "Suggesties",
    mini_none: "Geen actieve apparaten",
    editor_mini_devices: "Apparaten (leeg = alle)",
    editor_show_when: "Kaart tonen",
    editor_when_active: "Alleen als er iets gebeurt",
    editor_when_always: "Altijd",
    editor_show_done_at: "Eindtijd tonen",
    editor_show_temperature: "Temperatuur tonen",
    editor_show_errors: "Fouten tonen",
    editor_show_offline: "Offline apparaten tonen",
    editor_show_name: "Naam tonen",
    editor_show_icon: "Pictogram tonen",
    editor_hide_states: "Statussen die als inactief gelden",
  },
  nb: {
    offline: "Frakoblet",
    online: "Tilkoblet",
    remaining: "Gjenstår",
    done_at: "Ferdig",
    last_seen: "Sist tilkoblet",
    no_devices: "Fant ingen Electrolux-apparater. Er integrasjonen ha-electrolux installert?",
    unknown_device: "Fant ikke apparatet",
    editor_title: "Tittel",
    editor_devices: "Apparater",
    editor_devices_help: "Velg hvilke apparater som skal vises. La alle stå umerket for å vise alle automatisk.",
    editor_name: "Navn (valgfritt)",
    editor_icon: "Ikon (valgfritt)",
    editor_entities: "Entiteter som skal overvåkes",
    editor_show_state: "Vis apparatets status",
    editor_show_time: "Vis gjenstående tid",
    editor_show_offline_entities: "Vis entiteter når frakoblet",
    editor_hide_unknown: "Skjul entiteter uten verdi",
    editor_compact: "Kompakt visning",
    editor_offline_icon: "Ikon for frakoblet",
    editor_options: "Innstillinger",
    editor_suggest: "Forslag",
    mini_none: "Ingen aktive apparater",
    editor_mini_devices: "Apparater (tomt = alle)",
    editor_show_when: "Vis kortet",
    editor_when_active: "Bare når noe pågår",
    editor_when_always: "Alltid",
    editor_show_done_at: "Vis sluttid",
    editor_show_temperature: "Vis temperatur",
    editor_show_errors: "Vis feil",
    editor_show_offline: "Vis frakoblede apparater",
    editor_show_name: "Vis navn",
    editor_show_icon: "Vis ikon",
    editor_hide_states: "Statuser som regnes som inaktive",
  },
  da: {
    offline: "Offline",
    online: "Online",
    remaining: "Tilbage",
    done_at: "Færdig",
    last_seen: "Sidst online",
    no_devices: "Ingen Electrolux-apparater fundet. Er integrationen ha-electrolux installeret?",
    unknown_device: "Apparatet blev ikke fundet",
    editor_title: "Titel",
    editor_devices: "Apparater",
    editor_devices_help: "Vælg hvilke apparater der skal vises. Lad alle være umarkerede for at vise alle automatisk.",
    editor_name: "Navn (valgfrit)",
    editor_icon: "Ikon (valgfrit)",
    editor_entities: "Entiteter der skal overvåges",
    editor_show_state: "Vis apparatets status",
    editor_show_time: "Vis resterende tid",
    editor_show_offline_entities: "Vis entiteter når offline",
    editor_hide_unknown: "Skjul entiteter uden værdi",
    editor_compact: "Kompakt layout",
    editor_offline_icon: "Offline-ikon",
    editor_options: "Indstillinger",
    editor_suggest: "Forslag",
    mini_none: "Ingen aktive apparater",
    editor_mini_devices: "Apparater (tom = alle)",
    editor_show_when: "Vis kortet",
    editor_when_active: "Kun når der sker noget",
    editor_when_always: "Altid",
    editor_show_done_at: "Vis sluttidspunkt",
    editor_show_temperature: "Vis temperatur",
    editor_show_errors: "Vis fejl",
    editor_show_offline: "Vis offline-apparater",
    editor_show_name: "Vis navn",
    editor_show_icon: "Vis ikon",
    editor_hide_states: "Statusser der tæller som inaktive",
  },
  fi: {
    offline: "Offline",
    online: "Online",
    remaining: "Jäljellä",
    done_at: "Valmis",
    last_seen: "Viimeksi online",
    no_devices: "Electrolux-laitteita ei löytynyt. Onko ha-electrolux-integraatio asennettu?",
    unknown_device: "Laitetta ei löytynyt",
    editor_title: "Otsikko",
    editor_devices: "Laitteet",
    editor_devices_help: "Valitse näytettävät laitteet. Jos et valitse yhtään, kaikki laitteet näytetään automaattisesti.",
    editor_name: "Nimi (valinnainen)",
    editor_icon: "Kuvake (valinnainen)",
    editor_entities: "Valvottavat entiteetit",
    editor_show_state: "Näytä laitteen tila",
    editor_show_time: "Näytä jäljellä oleva aika",
    editor_show_offline_entities: "Näytä entiteetit offline-tilassa",
    editor_hide_unknown: "Piilota entiteetit ilman arvoa",
    editor_compact: "Tiivis asettelu",
    editor_offline_icon: "Offline-kuvake",
    editor_options: "Asetukset",
    editor_suggest: "Ehdotukset",
    mini_none: "Ei aktiivisia laitteita",
    editor_mini_devices: "Laitteet (tyhjä = kaikki)",
    editor_show_when: "Näytä kortti",
    editor_when_active: "Vain kun jotain on käynnissä",
    editor_when_always: "Aina",
    editor_show_done_at: "Näytä valmistumisaika",
    editor_show_temperature: "Näytä lämpötila",
    editor_show_errors: "Näytä virheet",
    editor_show_offline: "Näytä offline-laitteet",
    editor_show_name: "Näytä nimi",
    editor_show_icon: "Näytä kuvake",
    editor_hide_states: "Tilat, jotka lasketaan passiivisiksi",
  },
  pl: {
    offline: "Offline",
    online: "Online",
    remaining: "Pozostało",
    done_at: "Koniec",
    last_seen: "Ostatnio online",
    no_devices: "Nie znaleziono urządzeń Electrolux. Czy integracja ha-electrolux jest zainstalowana?",
    unknown_device: "Nie znaleziono urządzenia",
    editor_title: "Tytuł",
    editor_devices: "Urządzenia",
    editor_devices_help: "Wybierz urządzenia do wyświetlenia. Jeśli nie zaznaczysz żadnego, wszystkie zostaną pokazane automatycznie.",
    editor_name: "Nazwa (opcjonalnie)",
    editor_icon: "Ikona (opcjonalnie)",
    editor_entities: "Encje do monitorowania",
    editor_show_state: "Pokaż stan urządzenia",
    editor_show_time: "Pokaż pozostały czas",
    editor_show_offline_entities: "Pokaż encje, gdy offline",
    editor_hide_unknown: "Ukryj encje bez wartości",
    editor_compact: "Układ kompaktowy",
    editor_offline_icon: "Ikona offline",
    editor_options: "Opcje",
    editor_suggest: "Sugestie",
    mini_none: "Brak aktywnych urządzeń",
    editor_mini_devices: "Urządzenia (puste = wszystkie)",
    editor_show_when: "Pokaż kartę",
    editor_when_active: "Tylko gdy coś się dzieje",
    editor_when_always: "Zawsze",
    editor_show_done_at: "Pokaż godzinę zakończenia",
    editor_show_temperature: "Pokaż temperaturę",
    editor_show_errors: "Pokaż błędy",
    editor_show_offline: "Pokaż urządzenia offline",
    editor_show_name: "Pokaż nazwę",
    editor_show_icon: "Pokaż ikonę",
    editor_hide_states: "Stany uznawane za nieaktywne",
  },
};

// Norwegian Nynorsk and the generic "no" code fall back to Bokmål.
STRINGS.nn = STRINGS.nb;
STRINGS.no = STRINGS.nb;

function t(hass, key) {
  const lang = (hass && (hass.locale?.language || hass.language)) || "en";
  const short = lang.split("-")[0];
  return (STRINGS[lang] || STRINGS[short] || STRINGS.en)[key] || STRINGS.en[key] || key;
}

/* ------------------------------------------------------- appliance model -- */

const TYPE_ICONS = {
  WM: "mdi:washing-machine",
  WD: "mdi:washing-machine",
  TD: "mdi:tumble-dryer",
  DW: "mdi:dishwasher",
  OV: "mdi:stove",
  SO: "mdi:stove",
  HB: "mdi:stove",
  HD: "mdi:fan",
  AC: "mdi:air-conditioner",
  CR: "mdi:fridge",
  AP: "mdi:air-purifier",
  DH: "mdi:air-humidifier",
  RVC: "mdi:robot-vacuum",
};

const STATE_CLASS = {
  RUNNING: "running",
  ON: "running",
  ACTIVE: "running",
  CLEANING: "running",
  PAUSED: "paused",
  DELAYED_START: "waiting",
  READY_TO_START: "ready",
  END_OF_CYCLE: "done",
  ALARM: "alarm",
  ERROR: "alarm",
  OFF: "idle",
  IDLE: "idle",
  STOPPED: "idle",
};

/** Key used by the integration: lower-cased attribute name without separators. */
function entityKey(hass, entityId) {
  const reg = hass.entities?.[entityId];
  if (reg?.translation_key) return String(reg.translation_key).toLowerCase();
  return entityId.split(".")[1].replace(/_/g, "").toLowerCase();
}

/** All appliance devices created by ha-electrolux (skips the "Electrolux Cloud" service device). */
function findElectroluxDevices(hass) {
  if (!hass?.entities || !hass?.devices) return [];
  const ids = new Set();
  for (const ent of Object.values(hass.entities)) {
    if (ent.platform === INTEGRATION && ent.device_id) ids.add(ent.device_id);
  }
  return [...ids]
    .map((id) => hass.devices[id])
    .filter((d) => d && d.entry_type !== "service")
    .sort((a, b) => deviceName(a).localeCompare(deviceName(b)));
}

function deviceName(device) {
  return (device && (device.name_by_user || device.name)) || "";
}

function deviceEntities(hass, deviceId) {
  if (!hass?.entities) return [];
  return Object.values(hass.entities)
    .filter((e) => e.device_id === deviceId && e.platform === INTEGRATION)
    .map((e) => e.entity_id);
}

function applianceType(device) {
  // ha-electrolux sets model to e.g. "Model: WM-914915144_00"
  const m = /(?:Model:\s*)?(?:DAM_)?([A-Z]{2,3})-/.exec(device?.model || "");
  return m ? m[1] : null;
}

/** Locate the well-known entities of one appliance. */
function resolveAppliance(hass, deviceId) {
  const entities = deviceEntities(hass, deviceId);
  let connectivity = null;
  let state = null;
  let timeToEnd = null;
  for (const id of entities) {
    const domain = id.split(".")[0];
    const key = entityKey(hass, id);
    if (domain === "binary_sensor" && key === "connectivitystate") connectivity = id;
    else if (domain === "sensor" && key === "appliancestate") state = id;
    else if (domain === "binary_sensor" && key === "appliancestate" && !state) state = id;
    else if (domain === "sensor" && key === "timetoend") timeToEnd = id;
  }
  if (!connectivity) {
    connectivity =
      entities.find(
        (id) =>
          id.startsWith("binary_sensor.") &&
          hass.states[id]?.attributes?.device_class === "connectivity"
      ) || null;
  }
  if (!timeToEnd) {
    timeToEnd =
      entities.find((id) => id.startsWith("sensor.") && entityKey(hass, id).endsWith("timetoend")) ||
      null;
  }
  return { entities, connectivity, state, timeToEnd };
}

function isOffline(hass, app) {
  if (app.connectivity) {
    const s = hass.states[app.connectivity]?.state;
    if (s === "off" || s === "unavailable") return true;
    if (s === "on") return false;
  }
  if (app.state) {
    const s = hass.states[app.state]?.state;
    if (s === "unavailable") return true;
  }
  // Without any information we treat the appliance as online.
  return false;
}

function isEmptyState(s) {
  return s === undefined || s === null || s === "" || s === "unknown" || s === "unavailable";
}

/* --------------------------------------------------------------- helpers -- */

function esc(str) {
  return String(str ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}

function prettify(value) {
  const s = String(value ?? "");
  if (!s) return "";
  const words = s.replace(/_/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Raw upper-case enum such as READY_TO_START (but not a plain number). */
function isEnumValue(v) {
  return /^[A-Z0-9_]+$/.test(v) && /[A-Z]/.test(v);
}

function formatState(hass, stateObj) {
  if (!stateObj) return "";
  try {
    if (typeof hass.formatEntityState === "function") {
      const out = hass.formatEntityState(stateObj);
      // Untranslated enum values come back as-is (e.g. "READY_TO_START").
      if (out && out === stateObj.state && isEnumValue(out)) return prettify(out);
      return out;
    }
  } catch (_e) {
    /* fall through */
  }
  const unit = stateObj.attributes?.unit_of_measurement;
  if (isEnumValue(stateObj.state)) return prettify(stateObj.state);
  return unit ? `${stateObj.state} ${unit}` : stateObj.state;
}

function friendlyEntityName(hass, entityId, device) {
  const st = hass.states[entityId];
  let name = st?.attributes?.friendly_name || entityId;
  const dn = deviceName(device);
  if (dn && name.toLowerCase().startsWith(dn.toLowerCase())) {
    name = name.slice(dn.length).trim();
  }
  return name || st?.attributes?.friendly_name || entityId;
}

/** Remaining seconds, counted down live from when the sensor last changed. */
function remainingSeconds(hass, entityId) {
  const st = hass.states[entityId];
  if (!st || isEmptyState(st.state)) return null;
  let secs = Number(st.state);
  if (!Number.isFinite(secs) || secs <= 0) return null;
  const unit = st.attributes?.unit_of_measurement;
  if (unit === "min") secs *= 60;
  else if (unit === "h") secs *= 3600;
  const changed = Date.parse(st.last_changed || st.last_updated || "");
  if (Number.isFinite(changed)) {
    secs -= Math.max(0, (Date.now() - changed) / 1000);
  }
  return Math.max(0, Math.round(secs));
}

function formatDuration(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (h > 0) return `${h} h ${String(m).padStart(2, "0")} min`;
  return `${Math.max(m, secs > 0 ? 1 : 0)} min`;
}

function formatClock(hass, date) {
  const lang = hass.locale?.language || hass.language || undefined;
  try {
    return date.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" });
  } catch (_e) {
    return date.toTimeString().slice(0, 5);
  }
}

function formatRelative(hass, iso) {
  const ts = Date.parse(iso || "");
  if (!Number.isFinite(ts)) return "";
  const diff = Math.round((ts - Date.now()) / 1000);
  const lang = hass.locale?.language || hass.language || "en";
  const abs = Math.abs(diff);
  let rtf;
  try {
    rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
  } catch (_e) {
    return new Date(ts).toLocaleString();
  }
  if (abs < 60) return rtf.format(diff, "second");
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  return rtf.format(Math.round(diff / 86400), "day");
}

function fireEvent(node, type, detail) {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

function normalizeEntityConf(e) {
  return typeof e === "string" ? { entity: e } : e && e.entity ? e : null;
}

/* ------------------------------------------------------------------ card -- */

const CARD_STYLE = `
  :host { display: block; }
  ha-card { overflow: hidden; }
  .header {
    padding: 16px 16px 0;
    font-size: var(--ha-card-header-font-size, 22px);
    font-weight: 400;
    color: var(--ha-card-header-color, var(--primary-text-color));
    line-height: 1.4;
  }
  .devices { padding: 8px 16px 16px; display: flex; flex-direction: column; gap: 12px; }
  .device { --state-color: var(--state-icon-color, var(--paper-item-icon-color, #44739e)); }
  .device + .device { border-top: 1px solid var(--divider-color); padding-top: 12px; }
  .row { display: flex; align-items: center; gap: 12px; cursor: pointer; }
  .icon-wrap {
    flex: none; width: 42px; height: 42px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--state-color) 18%, transparent);
    color: var(--state-color);
  }
  .compact .icon-wrap { width: 34px; height: 34px; }
  .compact .icon-wrap ha-icon { --mdc-icon-size: 20px; }
  .info { flex: 1; min-width: 0; }
  .name { font-weight: 500; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .secondary { color: var(--secondary-text-color); font-size: 13px; margin-top: 2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chip {
    flex: none; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 12px;
    background: color-mix(in srgb, var(--state-color) 18%, transparent);
    color: var(--state-color); white-space: nowrap; max-width: 45%; overflow: hidden; text-overflow: ellipsis;
  }
  .s-running { --state-color: var(--success-color, #43a047); }
  .s-paused  { --state-color: var(--warning-color, #ffa600); }
  .s-waiting { --state-color: var(--info-color, #039be5); }
  .s-ready   { --state-color: var(--info-color, #039be5); }
  .s-done    { --state-color: var(--primary-color, #03a9f4); }
  .s-alarm   { --state-color: var(--error-color, #db4437); }
  .s-idle    { --state-color: var(--disabled-text-color, #9e9e9e); }
  .s-online  { --state-color: var(--state-icon-color, #44739e); }
  .s-offline { --state-color: var(--error-color, #db4437); }
  .progress { height: 4px; border-radius: 2px; margin: 10px 0 2px 54px;
    background: var(--divider-color); overflow: hidden; }
  .compact .progress { margin-left: 46px; }
  .progress > div { height: 100%; background: var(--state-color, var(--primary-color)); transition: width 1s; }
  .entities { margin: 8px 0 0 54px; display: flex; flex-direction: column; }
  .compact .entities { margin-left: 46px; margin-top: 4px; }
  .entity { display: flex; align-items: center; gap: 10px; padding: 4px 0; cursor: pointer; min-height: 28px; }
  .entity ha-state-icon, .entity ha-icon { color: var(--state-icon-color, #44739e); --mdc-icon-size: 20px; flex: none; }
  .entity .ename { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .entity .evalue { color: var(--primary-text-color); text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .entity.dim { opacity: 0.55; }
  .offline .entities { opacity: 0.5; }
  .empty { padding: 16px; color: var(--secondary-text-color); }
  .warning { padding: 8px 16px; color: var(--error-color); }
`;

class EluxCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._signature = "";
    this._timer = null;
  }

  static getConfigElement() {
    return document.createElement("elux-card-editor");
  }

  static getStubConfig(hass) {
    const devices = findElectroluxDevices(hass);
    return {
      title: "Electrolux",
      devices: devices.slice(0, 2).map((d) => ({ device_id: d.id, entities: [] })),
    };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    if (config.devices && !Array.isArray(config.devices)) {
      throw new Error("'devices' must be a list");
    }
    this._config = {
      show_state: true,
      show_time_to_end: true,
      show_entities_when_offline: false,
      hide_unknown: false,
      compact: false,
      offline_icon: "mdi:wifi-off",
      ...config,
    };
    this._signature = "";
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._computeSignature();
    if (sig !== this._signature) {
      this._signature = sig;
      this._render();
    }
  }

  connectedCallback() {
    // Tick once a minute so the countdown stays live between state updates.
    this._timer = setInterval(() => {
      if (this._hasRunningTimer) this._render();
    }, 30000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    this._timer = null;
  }

  getCardSize() {
    const n = this._deviceConfigs().length || 1;
    return 1 + n * 2;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  /* -------- config resolution -------- */

  _deviceConfigs() {
    const hass = this._hass;
    if (!hass || !this._config) return [];
    const conf = this._config;
    if (Array.isArray(conf.devices) && conf.devices.length) {
      return conf.devices.map((d) => (typeof d === "string" ? { device_id: d } : d || {}));
    }
    return findElectroluxDevices(hass).map((d) => ({ device_id: d.id }));
  }

  _computeSignature() {
    const hass = this._hass;
    if (!hass || !this._config) return "";
    const parts = [hass.locale?.language || hass.language, hass.themes?.darkMode];
    for (const dc of this._deviceConfigs()) {
      const app = resolveAppliance(hass, dc.device_id);
      parts.push(dc.device_id, deviceName(hass.devices?.[dc.device_id]));
      const ids = [app.connectivity, app.state, app.timeToEnd];
      for (const e of dc.entities || []) {
        const n = normalizeEntityConf(e);
        if (n) ids.push(n.entity);
      }
      for (const id of ids) {
        if (!id) continue;
        const s = hass.states[id];
        parts.push(id, s?.state, s?.last_changed);
      }
    }
    return parts.join("|");
  }

  /* -------- rendering -------- */

  _render() {
    const hass = this._hass;
    const conf = this._config;
    if (!hass || !conf) return;

    const devices = this._deviceConfigs();
    this._hasRunningTimer = false;

    let body;
    if (!devices.length) {
      body = `<div class="empty">${esc(t(hass, "no_devices"))}</div>`;
    } else {
      body = `<div class="devices ${conf.compact ? "compact" : ""}">${devices
        .map((dc) => this._renderDevice(dc))
        .join("")}</div>`;
    }

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLE}</style>
      <ha-card>
        ${conf.title ? `<div class="header">${esc(conf.title)}</div>` : ""}
        ${body}
      </ha-card>`;

    // Set properties that cannot be expressed as attributes.
    this.shadowRoot.querySelectorAll("ha-state-icon").forEach((el) => {
      el.hass = hass;
      el.stateObj = hass.states[el.dataset.entity];
    });
    this.shadowRoot.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const id = el.dataset.moreInfo;
        if (id) fireEvent(this, "hass-more-info", { entityId: id });
      });
    });
  }

  _renderDevice(dc) {
    const hass = this._hass;
    const conf = this._config;
    const device = hass.devices?.[dc.device_id];
    if (!device) {
      return `<div class="device"><div class="warning">${esc(t(hass, "unknown_device"))}: ${esc(
        dc.device_id
      )}</div></div>`;
    }
    const app = resolveAppliance(hass, dc.device_id);
    const offline = isOffline(hass, app);
    const name = dc.name || deviceName(device);
    const typeIcon = dc.icon || TYPE_ICONS[applianceType(device)] || "mdi:home-automation";
    const showState = dc.show_state ?? conf.show_state;
    const showTime = dc.show_time_to_end ?? conf.show_time_to_end;

    let stateClass = "online";
    let chip = "";
    let secondary = "";
    let progress = "";
    const tapEntity = app.state || app.connectivity || "";

    if (offline) {
      stateClass = "offline";
      chip = t(hass, "offline");
      const since = app.connectivity && hass.states[app.connectivity]?.last_changed;
      if (since) secondary = `${t(hass, "last_seen")} ${formatRelative(hass, since)}`;
    } else {
      const st = app.state ? hass.states[app.state] : null;
      if (showState && st && !isEmptyState(st.state)) {
        const norm = String(st.state).toUpperCase().replace(/\s+/g, "_");
        stateClass = STATE_CLASS[norm] || "online";
        chip = formatState(hass, st);
      } else {
        chip = t(hass, "online");
      }
      if (showTime && app.timeToEnd) {
        const secs = remainingSeconds(hass, app.timeToEnd);
        if (secs !== null && secs > 0) {
          this._hasRunningTimer = true;
          const end = new Date(Date.now() + secs * 1000);
          secondary = `${t(hass, "remaining")} ${formatDuration(secs)} · ${t(
            hass,
            "done_at"
          )} ${formatClock(hass, end)}`;
          const total = Number(dc.total_seconds) || null;
          if (total) {
            const pct = Math.min(100, Math.max(0, 100 - (secs / total) * 100));
            progress = `<div class="progress"><div style="width:${pct.toFixed(1)}%"></div></div>`;
          }
        }
      }
    }

    const icon = offline ? dc.offline_icon || conf.offline_icon : typeIcon;
    const showEntities = !offline || (dc.show_entities_when_offline ?? conf.show_entities_when_offline);
    const entities = showEntities ? this._renderEntities(dc, device) : "";

    return `
      <div class="device s-${stateClass} ${offline ? "offline" : ""}">
        <div class="row" data-more-info="${esc(tapEntity)}">
          <div class="icon-wrap"><ha-icon icon="${esc(icon)}"></ha-icon></div>
          <div class="info">
            <div class="name">${esc(name)}</div>
            ${secondary && !conf.compact ? `<div class="secondary">${esc(secondary)}</div>` : ""}
          </div>
          ${chip ? `<div class="chip" title="${esc(chip)}">${esc(chip)}</div>` : ""}
        </div>
        ${secondary && conf.compact ? `<div class="secondary" style="margin-left:46px">${esc(secondary)}</div>` : ""}
        ${progress}
        ${entities}
      </div>`;
  }

  _renderEntities(dc, device) {
    const hass = this._hass;
    const hideUnknown = dc.hide_unknown ?? this._config.hide_unknown;
    const rows = [];
    for (const raw of dc.entities || []) {
      const ec = normalizeEntityConf(raw);
      if (!ec) continue;
      const st = hass.states[ec.entity];
      if (!st) {
        rows.push(
          `<div class="entity dim"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span class="ename">${esc(
            ec.entity
          )}</span></div>`
        );
        continue;
      }
      const empty = isEmptyState(st.state);
      if (empty && hideUnknown) continue;
      const name = ec.name || friendlyEntityName(hass, ec.entity, device);
      const value = empty ? "–" : formatState(hass, st);
      const iconEl = ec.icon
        ? `<ha-icon icon="${esc(ec.icon)}"></ha-icon>`
        : `<ha-state-icon data-entity="${esc(ec.entity)}"></ha-state-icon>`;
      rows.push(`
        <div class="entity ${empty ? "dim" : ""}" data-more-info="${esc(ec.entity)}">
          ${iconEl}
          <span class="ename">${esc(name)}</span>
          <span class="evalue">${esc(value)}</span>
        </div>`);
    }
    return rows.length ? `<div class="entities">${rows.join("")}</div>` : "";
  }
}

/* ---------------------------------------------------------------- editor -- */

const EDITOR_STYLE = `
  :host { display: block; }
  .section { margin-top: 16px; }
  .section-title { font-weight: 500; margin-bottom: 4px; }
  .help { color: var(--secondary-text-color); font-size: 13px; margin-bottom: 8px; }
  .device { border: 1px solid var(--divider-color); border-radius: 8px; margin-bottom: 8px; }
  .device-head { display: flex; align-items: center; gap: 8px; padding: 8px 12px; }
  .device-head label { flex: 1; cursor: pointer; display: flex; align-items: center; gap: 8px; }
  .device-head .model { color: var(--secondary-text-color); font-size: 12px; }
  .device-head input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--primary-color); cursor: pointer; }
  .move { display: flex; gap: 2px; }
  .move button {
    border: none; background: none; cursor: pointer; color: var(--secondary-text-color);
    padding: 4px; border-radius: 50%; font-size: 16px; line-height: 1;
  }
  .move button:hover { background: var(--secondary-background-color); }
  .move button[disabled] { opacity: 0.3; cursor: default; }
  .device-body { padding: 0 12px 12px; }
  .suggest { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 8px; align-items: center; font-size: 12px;
    color: var(--secondary-text-color); }
  .suggest button {
    border: 1px solid var(--divider-color); background: var(--card-background-color);
    color: var(--primary-text-color); border-radius: 12px; padding: 2px 10px; cursor: pointer; font-size: 12px;
  }
  .suggest button:hover { border-color: var(--primary-color); }
`;

// Entity keys worth offering as one-click suggestions.
const SUGGESTED_KEYS = [
  "cyclephase",
  "cyclesubphase",
  "program",
  "processphase",
  "timetoend",
  "runningtime",
  "starttime",
  "doorstate",
  "dooropen",
  "displaytemperaturec",
  "targettemperaturec",
  "ambienttemperaturec",
  "displayfoodprobetemperaturec",
  "waterfilterstate",
  "airfilterstate",
  "filterstate",
  "pm25",
  "humidity",
  "temperature",
  "batterystatus",
  "alerts",
];

class EluxCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
  }

  async connectedCallback() {
    await this._loadComponents();
    this._build();
  }

  setConfig(config) {
    this._config = { ...config };
    if (this._built) this._build();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this._built) this._build();
    this.shadowRoot.querySelectorAll("ha-form").forEach((f) => (f.hass = hass));
  }

  /** Make sure ha-form and the selectors are loaded (they are lazy in HA). */
  async _loadComponents() {
    if (customElements.get("ha-form") && customElements.get("ha-selector-entity")) return;
    try {
      const helpers = await window.loadCardHelpers?.();
      if (helpers) {
        const c = await helpers.createCardElement({ type: "entities", entities: [] });
        await c?.constructor?.getConfigElement?.();
      }
    } catch (_e) {
      /* ignore – best effort */
    }
    await Promise.race([
      customElements.whenDefined("ha-form"),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
  }

  _emit() {
    fireEvent(this, "config-changed", { config: this._config });
  }

  _selectedDevices() {
    return Array.isArray(this._config?.devices)
      ? this._config.devices.map((d) => (typeof d === "string" ? { device_id: d } : { ...d }))
      : [];
  }

  _setDevices(list) {
    this._config = { ...this._config, devices: list };
    this._emit();
    this._build();
  }

  _build() {
    if (!this._hass || !this._config) return;
    this._built = true;
    const hass = this._hass;
    const root = this.shadowRoot;
    root.innerHTML = `<style>${EDITOR_STYLE}</style>`;

    /* general options */
    const general = document.createElement("ha-form");
    general.hass = hass;
    general.data = {
      title: this._config.title ?? "",
      compact: this._config.compact ?? false,
      show_state: this._config.show_state ?? true,
      show_time_to_end: this._config.show_time_to_end ?? true,
      show_entities_when_offline: this._config.show_entities_when_offline ?? false,
      hide_unknown: this._config.hide_unknown ?? false,
      offline_icon: this._config.offline_icon ?? "mdi:wifi-off",
    };
    general.schema = [
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        name: "",
        title: t(hass, "editor_options"),
        schema: [
          {
            type: "grid",
            name: "",
            schema: [
              { name: "show_state", selector: { boolean: {} } },
              { name: "show_time_to_end", selector: { boolean: {} } },
              { name: "show_entities_when_offline", selector: { boolean: {} } },
              { name: "hide_unknown", selector: { boolean: {} } },
              { name: "compact", selector: { boolean: {} } },
              { name: "offline_icon", selector: { icon: {} } },
            ],
          },
        ],
      },
    ];
    general.computeLabel = (s) =>
      ({
        title: t(hass, "editor_title"),
        show_state: t(hass, "editor_show_state"),
        show_time_to_end: t(hass, "editor_show_time"),
        show_entities_when_offline: t(hass, "editor_show_offline_entities"),
        hide_unknown: t(hass, "editor_hide_unknown"),
        compact: t(hass, "editor_compact"),
        offline_icon: t(hass, "editor_offline_icon"),
      })[s.name] || s.name;
    general.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      const v = ev.detail.value;
      const next = { ...this._config };
      for (const k of Object.keys(v)) {
        if (k === "title" && !v.title) delete next.title;
        else next[k] = v[k];
      }
      this._config = next;
      this._emit();
    });
    root.appendChild(general);

    /* appliances */
    const section = document.createElement("div");
    section.className = "section";
    section.innerHTML = `<div class="section-title">${esc(t(hass, "editor_devices"))}</div>
      <div class="help">${esc(t(hass, "editor_devices_help"))}</div>`;
    root.appendChild(section);

    const selected = this._selectedDevices();
    const all = findElectroluxDevices(hass);
    // Selected devices first (in configured order), then the rest.
    const ordered = [
      ...selected.map((s) => all.find((d) => d.id === s.device_id) || { id: s.device_id, name: s.device_id }),
      ...all.filter((d) => !selected.some((s) => s.device_id === d.id)),
    ];

    if (!ordered.length) {
      const p = document.createElement("div");
      p.className = "help";
      p.textContent = t(hass, "no_devices");
      section.appendChild(p);
      return;
    }

    ordered.forEach((device) => {
      const idx = selected.findIndex((s) => s.device_id === device.id);
      const conf = idx >= 0 ? selected[idx] : null;
      section.appendChild(this._buildDevice(device, conf, idx, selected));
    });
  }

  _buildDevice(device, conf, idx, selected) {
    const hass = this._hass;
    const wrap = document.createElement("div");
    wrap.className = "device";
    const type = applianceType(device);
    const icon = TYPE_ICONS[type] || "mdi:home-automation";

    const head = document.createElement("div");
    head.className = "device-head";
    head.innerHTML = `
      <label>
        <input type="checkbox" ${conf ? "checked" : ""}>
        <ha-icon icon="${esc(icon)}"></ha-icon>
        <span>${esc(deviceName(device))} <span class="model">${esc(type || "")}</span></span>
      </label>
      ${
        conf
          ? `<div class="move">
               <button class="up" title="Up" ${idx === 0 ? "disabled" : ""}>▲</button>
               <button class="down" title="Down" ${idx === selected.length - 1 ? "disabled" : ""}>▼</button>
             </div>`
          : ""
      }`;
    wrap.appendChild(head);

    head.querySelector("input").addEventListener("change", (ev) => {
      const list = this._selectedDevices();
      if (ev.target.checked) list.push({ device_id: device.id, entities: [] });
      else list.splice(list.findIndex((s) => s.device_id === device.id), 1);
      this._setDevices(list);
    });
    head.querySelector(".up")?.addEventListener("click", () => {
      const list = this._selectedDevices();
      [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
      this._setDevices(list);
    });
    head.querySelector(".down")?.addEventListener("click", () => {
      const list = this._selectedDevices();
      [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
      this._setDevices(list);
    });

    if (!conf) return wrap;

    const body = document.createElement("div");
    body.className = "device-body";
    const app = resolveAppliance(hass, device.id);
    const available = app.entities;
    const chosen = (conf.entities || []).map(normalizeEntityConf).filter(Boolean);
    const chosenIds = chosen.map((e) => e.entity);

    // One-click suggestions for common entities not yet added.
    const suggestions = available.filter(
      (id) =>
        !chosenIds.includes(id) &&
        SUGGESTED_KEYS.includes(entityKey(hass, id)) &&
        id !== app.timeToEnd &&
        !id.startsWith("button.")
    );
    if (suggestions.length) {
      const sug = document.createElement("div");
      sug.className = "suggest";
      sug.innerHTML = `<span>${esc(t(hass, "editor_suggest"))}:</span>`;
      suggestions.slice(0, 8).forEach((id) => {
        const b = document.createElement("button");
        b.textContent = friendlyEntityName(hass, id, device);
        b.addEventListener("click", () => {
          const list = this._selectedDevices();
          const d = list[idx];
          d.entities = [...(d.entities || []), id];
          this._setDevices(list);
        });
        sug.appendChild(b);
      });
      body.appendChild(sug);
    }

    const form = document.createElement("ha-form");
    form.hass = hass;
    // Entities configured as objects (with name/icon overrides) are kept as-is.
    const objectConf = Object.fromEntries(
      chosen.filter((e) => Object.keys(e).length > 1).map((e) => [e.entity, e])
    );
    form.data = {
      name: conf.name ?? "",
      icon: conf.icon ?? "",
      entities: chosenIds,
    };
    form.schema = [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ],
      },
      {
        name: "entities",
        selector: { entity: { multiple: true, include_entities: available } },
      },
    ];
    form.computeLabel = (s) =>
      ({
        name: t(hass, "editor_name"),
        icon: t(hass, "editor_icon"),
        entities: t(hass, "editor_entities"),
      })[s.name] || s.name;
    form.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      const v = ev.detail.value;
      const list = this._selectedDevices();
      const d = { ...list[idx] };
      if (v.name) d.name = v.name;
      else delete d.name;
      if (v.icon) d.icon = v.icon;
      else delete d.icon;
      const prevCount = (d.entities || []).length;
      d.entities = (v.entities || []).map((id) => objectConf[id] || id);
      list[idx] = d;
      this._config = { ...this._config, devices: list };
      this._emit();
      // Rebuild only when the entity list changed (keeps focus while typing names).
      if (d.entities.length !== prevCount) this._build();
    });
    body.appendChild(form);
    wrap.appendChild(body);
    return wrap;
  }
}

/* ------------------------------------------------------------- mini card -- */

// States that count as "nothing going on" by default.
const DEFAULT_HIDE_STATES = ["OFF", "IDLE", "STOPPED"];

// Preferred temperature sensors, most useful first.
const TEMPERATURE_KEYS = [
  "displayfoodprobetemperaturec",
  "displaytemperaturec",
  "displaytemperature",
  "temperature",
  "temperaturec",
  "targettemperaturec",
  "ambienttemperaturec",
  "ambienttemperature",
];

function findTemperatureEntity(hass, app) {
  const candidates = app.entities.filter((id) => {
    if (!id.startsWith("sensor.")) return false;
    const st = hass.states[id];
    return st && st.attributes?.device_class === "temperature" && !isEmptyState(st.state);
  });
  if (!candidates.length) return null;
  for (const key of TEMPERATURE_KEYS) {
    const hit = candidates.find((id) => entityKey(hass, id) === key);
    if (hit) return hit;
  }
  // Skip diagnostic sensors when there is something better.
  const primary = candidates.filter((id) => !hass.entities?.[id]?.entity_category);
  return (primary.length ? primary : candidates)[0];
}

function prettifyAlert(code) {
  return prettify(String(code).replace(/^(DISH_ALARM_|ALARM_|ALERT_)/i, ""));
}

/** Active problems: "problem" binary sensors that are on, plus the alerts sensor's list. */
function findErrors(hass, app, device) {
  const errors = [];
  const seen = new Set();
  const add = (text, entityId) => {
    const norm = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!text || seen.has(norm)) return;
    seen.add(norm);
    errors.push({ text, entityId });
  };
  for (const id of app.entities) {
    const st = hass.states[id];
    if (!st) continue;
    if (id.startsWith("binary_sensor.") && st.attributes?.device_class === "problem") {
      // Remember the key so the same alert from the alerts list is not shown twice.
      seen.add(entityKey(hass, id).replace(/[^a-z0-9]/g, ""));
      if (st.state === "on") add(friendlyEntityName(hass, id, device), id);
    }
  }
  for (const id of app.entities) {
    if (!id.startsWith("sensor.") || entityKey(hass, id) !== "alerts") continue;
    const list = hass.states[id]?.attributes?.active_alerts;
    if (Array.isArray(list)) {
      for (const a of list) {
        const code = String(a?.code ?? a);
        const key = code.toLowerCase().replace(/[^a-z0-9]/g, "");
        if ([...seen].some((k) => k && (k === key || k.endsWith(key)))) continue;
        add(prettifyAlert(code), id);
      }
    }
  }
  return errors;
}

const MINI_STYLE = `
  :host { display: block; }
  :host([hidden]) { display: none; }
  ha-card { overflow: hidden; }
  .header { padding: 12px 16px 0; font-size: 16px; font-weight: 500; }
  .list { padding: 8px 12px; display: flex; flex-direction: column; gap: 6px; }
  .item { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; cursor: pointer; min-height: 32px; }
  .item ha-icon.dev { color: var(--state-color); --mdc-icon-size: 22px; flex: none; }
  .name { font-weight: 500; margin-right: 2px; }
  .pill {
    display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 500;
    padding: 3px 9px; border-radius: 12px; white-space: nowrap;
    background: color-mix(in srgb, var(--pill-color, var(--secondary-text-color)) 15%, transparent);
    color: var(--pill-color, var(--primary-text-color));
  }
  .pill ha-icon { --mdc-icon-size: 15px; }
  .pill.state { --pill-color: var(--state-color); }
  .pill.time { --pill-color: var(--primary-text-color); }
  .pill.temp { --pill-color: var(--primary-text-color); }
  .pill.error { --pill-color: var(--error-color, #db4437); }
  .empty { padding: 12px 16px; color: var(--secondary-text-color); font-size: 13px; }
  .s-running { --state-color: var(--success-color, #43a047); }
  .s-paused  { --state-color: var(--warning-color, #ffa600); }
  .s-waiting { --state-color: var(--info-color, #039be5); }
  .s-ready   { --state-color: var(--info-color, #039be5); }
  .s-done    { --state-color: var(--primary-color, #03a9f4); }
  .s-alarm   { --state-color: var(--error-color, #db4437); }
  .s-idle    { --state-color: var(--disabled-text-color, #9e9e9e); }
  .s-online  { --state-color: var(--state-icon-color, #44739e); }
  .s-offline { --state-color: var(--error-color, #db4437); }
`;

class EluxMiniCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._signature = "";
    this._timer = null;
    this._visible = undefined;
  }

  static getConfigElement() {
    return document.createElement("elux-mini-card-editor");
  }

  static getStubConfig() {
    return { show_state: true, show_time_to_end: true, show_temperature: false, show_errors: true };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    if (config.devices && !Array.isArray(config.devices)) throw new Error("'devices' must be a list");
    this._config = {
      show_when: "active",
      show_state: true,
      show_time_to_end: true,
      show_done_at: false,
      show_temperature: false,
      show_errors: true,
      show_offline: false,
      show_name: true,
      show_icon: true,
      hide_states: DEFAULT_HIDE_STATES,
      offline_icon: "mdi:wifi-off",
      ...config,
    };
    this._signature = "";
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._computeSignature();
    if (sig !== this._signature) {
      this._signature = sig;
      this._render();
    }
  }

  // Set by Home Assistant while the dashboard is being edited / in the card picker.
  set editMode(v) {
    this._editMode = v;
    this._signature = "";
    if (this._hass) this._render();
  }

  set preview(v) {
    this._preview = v;
    this._signature = "";
    if (this._hass) this._render();
  }

  connectedCallback() {
    this._timer = setInterval(() => {
      if (this._hasRunningTimer) this._render();
    }, 30000);
    // The first render may have happened before the card was attached: tell HA again.
    if (this._visible !== undefined) {
      fireEvent(this, "card-visibility-changed", { value: this._visible });
    }
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    this._timer = null;
  }

  getCardSize() {
    return this._visible === false ? 0 : 1 + (this._rows || 1);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 3, rows: "auto" };
  }

  _deviceConfigs() {
    const hass = this._hass;
    const conf = this._config;
    if (Array.isArray(conf.devices) && conf.devices.length) {
      return conf.devices.map((d) => (typeof d === "string" ? { device_id: d } : d || {}));
    }
    return findElectroluxDevices(hass).map((d) => ({ device_id: d.id }));
  }

  _computeSignature() {
    const hass = this._hass;
    if (!hass || !this._config) return "";
    const parts = [hass.locale?.language || hass.language, this._editMode, this._preview];
    for (const dc of this._deviceConfigs()) {
      parts.push(dc.device_id);
      for (const id of deviceEntities(hass, dc.device_id)) {
        const s = hass.states[id];
        if (s) parts.push(s.state, s.last_changed);
      }
    }
    return parts.join("|");
  }

  _setVisible(visible) {
    if (this._visible === visible) return;
    this._visible = visible;
    if (visible) this.removeAttribute("hidden");
    else this.setAttribute("hidden", "");
    // Lets Home Assistant collapse the card's slot (same event the conditional card uses).
    fireEvent(this, "card-visibility-changed", { value: visible });
  }

  _itemFor(dc) {
    const hass = this._hass;
    const conf = this._config;
    const opt = (k) => dc[k] ?? conf[k];
    const device = hass.devices?.[dc.device_id];
    if (!device) return null;
    const app = resolveAppliance(hass, dc.device_id);
    const offline = isOffline(hass, app);
    const name = dc.name || deviceName(device);
    const icon = dc.icon || TYPE_ICONS[applianceType(device)] || "mdi:home-automation";
    const pills = [];
    let active = false;
    let stateClass = "online";

    if (offline) {
      if (!opt("show_offline") && opt("show_when") !== "always") return null;
      return {
        name,
        icon: opt("offline_icon"),
        stateClass: "offline",
        tap: app.connectivity,
        pills: [`<span class="pill state">${esc(t(hass, "offline"))}</span>`],
        active: !!opt("show_offline"),
      };
    }

    const st = app.state ? hass.states[app.state] : null;
    const hide = (opt("hide_states") || []).map((s) => String(s).toUpperCase());
    if (st && !isEmptyState(st.state)) {
      const norm = String(st.state).toUpperCase().replace(/\s+/g, "_");
      stateClass = STATE_CLASS[norm] || "online";
      if (!hide.includes(norm)) active = true;
      if (opt("show_state")) {
        pills.push(`<span class="pill state">${esc(formatState(hass, st))}</span>`);
      }
    }

    if (opt("show_time_to_end") && app.timeToEnd) {
      const secs = remainingSeconds(hass, app.timeToEnd);
      if (secs !== null && secs > 0) {
        active = true;
        this._hasRunningTimer = true;
        let text = formatDuration(secs);
        if (opt("show_done_at")) {
          text += ` · ${t(hass, "done_at")} ${formatClock(hass, new Date(Date.now() + secs * 1000))}`;
        }
        pills.push(`<span class="pill time"><ha-icon icon="mdi:timer-outline"></ha-icon>${esc(text)}</span>`);
      }
    }

    if (opt("show_temperature")) {
      const tid = dc.temperature_entity || findTemperatureEntity(hass, app);
      const ts = tid && hass.states[tid];
      if (ts && !isEmptyState(ts.state)) {
        pills.push(
          `<span class="pill temp"><ha-icon icon="mdi:thermometer"></ha-icon>${esc(formatState(hass, ts))}</span>`
        );
      }
    }

    if (opt("show_errors")) {
      const errors = findErrors(hass, app, device);
      if (errors.length || stateClass === "alarm") active = true;
      for (const e of errors) {
        pills.push(`<span class="pill error"><ha-icon icon="mdi:alert-circle"></ha-icon>${esc(e.text)}</span>`);
      }
    }

    if (!active && opt("show_when") !== "always") return null;
    return { name, icon, stateClass, tap: app.state || app.connectivity, pills, active };
  }

  _render() {
    const hass = this._hass;
    const conf = this._config;
    if (!hass || !conf) return;
    this._hasRunningTimer = false;

    const items = this._deviceConfigs()
      .map((dc) => this._itemFor(dc))
      .filter(Boolean);
    this._rows = items.length;
    const editing = !!(this._editMode || this._preview);
    const visible = items.length > 0 || editing;
    this._setVisible(visible);

    const list = items.length
      ? `<div class="list">${items
          .map(
            (it) => `
          <div class="item s-${it.stateClass}" data-more-info="${esc(it.tap || "")}">
            ${conf.show_icon ? `<ha-icon class="dev" icon="${esc(it.icon)}"></ha-icon>` : ""}
            ${conf.show_name ? `<span class="name">${esc(it.name)}</span>` : ""}
            ${it.pills.join("")}
          </div>`
          )
          .join("")}</div>`
      : `<div class="empty">${esc(t(hass, "mini_none"))}</div>`;

    this.shadowRoot.innerHTML = `
      <style>${MINI_STYLE}</style>
      <ha-card>
        ${conf.title ? `<div class="header">${esc(conf.title)}</div>` : ""}
        ${list}
      </ha-card>`;
    this.shadowRoot.querySelectorAll("[data-more-info]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (el.dataset.moreInfo) fireEvent(this, "hass-more-info", { entityId: el.dataset.moreInfo });
      });
    });
  }
}

class EluxMiniCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    await EluxCardEditor.prototype._loadComponents.call(this);
    this._build();
  }

  setConfig(config) {
    this._config = { ...config };
    if (this._form) this._form.data = this._data();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    else if (this.isConnected && customElements.get("ha-form")) this._build();
  }

  _data() {
    const c = this._config || {};
    return {
      title: c.title ?? "",
      devices: (c.devices || []).map((d) => (typeof d === "string" ? d : d.device_id)),
      show_when: c.show_when ?? "active",
      show_state: c.show_state ?? true,
      show_time_to_end: c.show_time_to_end ?? true,
      show_done_at: c.show_done_at ?? false,
      show_temperature: c.show_temperature ?? false,
      show_errors: c.show_errors ?? true,
      show_offline: c.show_offline ?? false,
      show_name: c.show_name ?? true,
      show_icon: c.show_icon ?? true,
      hide_states: c.hide_states ?? DEFAULT_HIDE_STATES,
    };
  }

  _build() {
    if (!this._hass || !this._config || this._form) return;
    const hass = this._hass;
    const L = (k) => t(hass, k);
    const form = document.createElement("ha-form");
    form.hass = hass;
    form.data = this._data();
    const states = [
      "OFF",
      "IDLE",
      "STOPPED",
      "READY_TO_START",
      "DELAYED_START",
      "PAUSED",
      "END_OF_CYCLE",
    ];
    form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "devices", selector: { device: { multiple: true, filter: { integration: INTEGRATION } } } },
      {
        name: "show_when",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "active", label: L("editor_when_active") },
              { value: "always", label: L("editor_when_always") },
            ],
          },
        },
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "show_state", selector: { boolean: {} } },
          { name: "show_time_to_end", selector: { boolean: {} } },
          { name: "show_done_at", selector: { boolean: {} } },
          { name: "show_temperature", selector: { boolean: {} } },
          { name: "show_errors", selector: { boolean: {} } },
          { name: "show_offline", selector: { boolean: {} } },
          { name: "show_name", selector: { boolean: {} } },
          { name: "show_icon", selector: { boolean: {} } },
        ],
      },
      {
        name: "hide_states",
        selector: {
          select: {
            multiple: true,
            mode: "list",
            custom_value: true,
            options: states.map((s) => ({ value: s, label: prettify(s) })),
          },
        },
      },
    ];
    form.computeLabel = (s) =>
      ({
        title: L("editor_title"),
        devices: L("editor_mini_devices"),
        show_when: L("editor_show_when"),
        show_state: L("editor_show_state"),
        show_time_to_end: L("editor_show_time"),
        show_done_at: L("editor_show_done_at"),
        show_temperature: L("editor_show_temperature"),
        show_errors: L("editor_show_errors"),
        show_offline: L("editor_show_offline"),
        show_name: L("editor_show_name"),
        show_icon: L("editor_show_icon"),
        hide_states: L("editor_hide_states"),
      })[s.name] || s.name;
    form.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      const v = ev.detail.value;
      const next = { ...this._config, ...v };
      if (!v.title) delete next.title;
      // Keep per-device objects (name, icon, temperature_entity) that were set in YAML.
      const old = Object.fromEntries(
        (this._config.devices || [])
          .filter((d) => typeof d === "object")
          .map((d) => [d.device_id, d])
      );
      next.devices = (v.devices || []).map((id) => old[id] || id);
      if (!next.devices.length) delete next.devices;
      this._config = next;
      fireEvent(this, "config-changed", { config: next });
    });
    this.shadowRoot.innerHTML = "";
    this.shadowRoot.appendChild(form);
    this._form = form;
  }
}

/* ---------------------------------------------------------- registration -- */

if (!customElements.get("elux-card")) customElements.define("elux-card", EluxCard);
if (!customElements.get("elux-card-editor")) customElements.define("elux-card-editor", EluxCardEditor);
if (!customElements.get("elux-mini-card")) customElements.define("elux-mini-card", EluxMiniCard);
if (!customElements.get("elux-mini-card-editor"))
  customElements.define("elux-mini-card-editor", EluxMiniCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "elux-card")) {
  window.customCards.push({
    type: "elux-card",
    name: "Elux Card",
    description: "Status of Electrolux / AEG appliances from the ha-electrolux integration.",
    preview: true,
    documentationURL: "https://github.com/fredrikrudin/Elux-lovelace",
  });
}
if (!window.customCards.some((c) => c.type === "elux-mini-card")) {
  window.customCards.push({
    type: "elux-mini-card",
    name: "Elux Mini Status Card",
    description: "Compact status of Electrolux / AEG appliances, shown only when something is going on.",
    preview: true,
    documentationURL: "https://github.com/fredrikrudin/Elux-lovelace",
  });
}
