/**
 * Elux Card – Lovelace cards for Electrolux / AEG / Frigidaire appliances
 * https://github.com/fredrikrudin/Elux-lovelace
 *
 * Works with the official Home Assistant Electrolux integration (domain "electrolux",
 * HA 2026.12+) and with TTLucian's ha-electrolux (domain "electrolux_custom").
 *
 *  - custom:elux-card       appliance status, countdown, logic checks, entities, usage histogram
 *  - custom:elux-mini-card  one compact line per appliance, only while something is going on
 */

const CARD_VERSION = "1.3.0";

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
    no_devices: "No Electrolux appliances found. Is the Electrolux or Electrolux Custom integration set up?",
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
    alarm: "Alarm",
    warn_door_running: "Door open while running",
    warn_door_delayed: "Close the door to start",
    warn_offline_running: "Lost connection during a program",
    info_done: "Done – ready to unload",
    hist_last_days: "Last {n} days",
    hist_cycles: "Cycles",
    hist_no_data: "No history yet",
    editor_countdown: "Show countdown",
    editor_histogram: "Usage histogram",
    editor_histogram_days: "Days",
    editor_histogram_metric: "Histogram shows",
    editor_metric_hours: "Running hours",
    editor_metric_cycles: "Number of cycles",
    editor_sort: "Sort entities in a logical order",
    editor_hide_redundant: "Hide entities already shown at the top",
    editor_show_warnings: "Show warnings and errors",
    editor_hint_time_left: "No time-left entity found. In Home Assistant, enable the appliance's \"Time left\" or \"End at\" entity to get a countdown.",
    info_venting: "Door opened to air-dry",
  },
  sv: {
    offline: "Offline",
    online: "Online",
    remaining: "Kvar",
    done_at: "Klar",
    last_seen: "Senast online",
    no_devices: "Inga Electrolux-apparater hittades. Är integrationen Electrolux eller Electrolux Custom installerad?",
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
    alarm: "Larm",
    warn_door_running: "Luckan är öppen under körning",
    warn_door_delayed: "Stäng luckan för att starta",
    warn_offline_running: "Tappade anslutningen under ett program",
    info_done: "Klar – dags att tömma",
    hist_last_days: "Senaste {n} dagarna",
    hist_cycles: "Körningar",
    hist_no_data: "Ingen historik än",
    editor_countdown: "Visa nedräkning",
    editor_histogram: "Användningshistogram",
    editor_histogram_days: "Dagar",
    editor_histogram_metric: "Histogrammet visar",
    editor_metric_hours: "Drifttimmar",
    editor_metric_cycles: "Antal körningar",
    editor_sort: "Sortera entiteter i logisk ordning",
    editor_hide_redundant: "Dölj entiteter som redan visas överst",
    editor_show_warnings: "Visa varningar och fel",
    editor_hint_time_left: "Ingen entitet för återstående tid hittades. Aktivera apparatens entitet \"Återstående tid\" (Time left) eller \"Slutar\" (End at) i Home Assistant för att få en nedräkning.",
    info_venting: "Luckan öppnad för torkning",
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
    alarm: "Alarm",
    warn_door_running: "Tür offen während des Betriebs",
    warn_door_delayed: "Tür schließen, um zu starten",
    warn_offline_running: "Verbindung während eines Programms verloren",
    info_done: "Fertig – bereit zum Ausräumen",
    hist_last_days: "Letzte {n} Tage",
    hist_cycles: "Durchläufe",
    hist_no_data: "Noch kein Verlauf",
    editor_countdown: "Countdown anzeigen",
    editor_histogram: "Nutzungshistogramm",
    editor_histogram_days: "Tage",
    editor_histogram_metric: "Histogramm zeigt",
    editor_metric_hours: "Betriebsstunden",
    editor_metric_cycles: "Anzahl Durchläufe",
    editor_sort: "Entitäten logisch sortieren",
    editor_hide_redundant: "Bereits oben angezeigte Entitäten ausblenden",
    editor_show_warnings: "Warnungen und Fehler anzeigen",
    editor_hint_time_left: "Keine Restzeit-Entität gefunden. Aktiviere in Home Assistant die Entität \"Restzeit\" (Time left) oder \"Ende um\" (End at) des Geräts, um einen Countdown zu erhalten.",
    info_venting: "Tür zum Trocknen geöffnet",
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
    alarm: "Alarme",
    warn_door_running: "Porte ouverte pendant le cycle",
    warn_door_delayed: "Fermez la porte pour démarrer",
    warn_offline_running: "Connexion perdue pendant un programme",
    info_done: "Terminé – prêt à vider",
    hist_last_days: "{n} derniers jours",
    hist_cycles: "Cycles",
    hist_no_data: "Pas encore d'historique",
    editor_countdown: "Afficher le compte à rebours",
    editor_histogram: "Histogramme d'utilisation",
    editor_histogram_days: "Jours",
    editor_histogram_metric: "L'histogramme affiche",
    editor_metric_hours: "Heures de fonctionnement",
    editor_metric_cycles: "Nombre de cycles",
    editor_sort: "Trier les entités dans un ordre logique",
    editor_hide_redundant: "Masquer les entités déjà affichées en haut",
    editor_show_warnings: "Afficher les avertissements et erreurs",
    editor_hint_time_left: "Aucune entité de temps restant trouvée. Dans Home Assistant, activez l'entité « Temps restant » (Time left) ou « Fin à » (End at) de l'appareil pour obtenir un compte à rebours.",
    info_venting: "Porte ouverte pour le séchage",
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
    alarm: "Alarma",
    warn_door_running: "Puerta abierta durante el funcionamiento",
    warn_door_delayed: "Cierra la puerta para iniciar",
    warn_offline_running: "Conexión perdida durante un programa",
    info_done: "Listo – se puede vaciar",
    hist_last_days: "Últimos {n} días",
    hist_cycles: "Ciclos",
    hist_no_data: "Aún no hay historial",
    editor_countdown: "Mostrar cuenta atrás",
    editor_histogram: "Histograma de uso",
    editor_histogram_days: "Días",
    editor_histogram_metric: "El histograma muestra",
    editor_metric_hours: "Horas de funcionamiento",
    editor_metric_cycles: "Número de ciclos",
    editor_sort: "Ordenar las entidades de forma lógica",
    editor_hide_redundant: "Ocultar entidades ya mostradas arriba",
    editor_show_warnings: "Mostrar avisos y errores",
    editor_hint_time_left: "No se encontró ninguna entidad de tiempo restante. En Home Assistant, activa la entidad \"Tiempo restante\" (Time left) o \"Termina a las\" (End at) del electrodoméstico para tener cuenta atrás.",
    info_venting: "Puerta abierta para secar",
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
    alarm: "Alarm",
    warn_door_running: "Deur open tijdens programma",
    warn_door_delayed: "Sluit de deur om te starten",
    warn_offline_running: "Verbinding verloren tijdens een programma",
    info_done: "Klaar – klaar om uit te ruimen",
    hist_last_days: "Laatste {n} dagen",
    hist_cycles: "Cycli",
    hist_no_data: "Nog geen geschiedenis",
    editor_countdown: "Aftelling tonen",
    editor_histogram: "Gebruikshistogram",
    editor_histogram_days: "Dagen",
    editor_histogram_metric: "Histogram toont",
    editor_metric_hours: "Bedrijfsuren",
    editor_metric_cycles: "Aantal cycli",
    editor_sort: "Entiteiten logisch sorteren",
    editor_hide_redundant: "Entiteiten verbergen die al bovenaan staan",
    editor_show_warnings: "Waarschuwingen en fouten tonen",
    editor_hint_time_left: "Geen entiteit voor resterende tijd gevonden. Schakel in Home Assistant de entiteit \"Resterende tijd\" (Time left) of \"Eindigt om\" (End at) van het apparaat in voor een aftelling.",
    info_venting: "Deur geopend om te drogen",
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
    alarm: "Alarm",
    warn_door_running: "Døren er åpen under kjøring",
    warn_door_delayed: "Lukk døren for å starte",
    warn_offline_running: "Mistet tilkoblingen under et program",
    info_done: "Ferdig – klar til å tømmes",
    hist_last_days: "Siste {n} dager",
    hist_cycles: "Kjøringer",
    hist_no_data: "Ingen historikk ennå",
    editor_countdown: "Vis nedtelling",
    editor_histogram: "Bruksdiagram",
    editor_histogram_days: "Dager",
    editor_histogram_metric: "Diagrammet viser",
    editor_metric_hours: "Driftstimer",
    editor_metric_cycles: "Antall kjøringer",
    editor_sort: "Sorter entiteter i logisk rekkefølge",
    editor_hide_redundant: "Skjul entiteter som allerede vises øverst",
    editor_show_warnings: "Vis advarsler og feil",
    editor_hint_time_left: "Fant ingen entitet for gjenstående tid. Aktiver apparatets entitet \"Gjenstående tid\" (Time left) eller \"Slutter\" (End at) i Home Assistant for å få nedtelling.",
    info_venting: "Døren åpnet for tørking",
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
    alarm: "Alarm",
    warn_door_running: "Lågen er åben under kørsel",
    warn_door_delayed: "Luk lågen for at starte",
    warn_offline_running: "Mistede forbindelsen under et program",
    info_done: "Færdig – klar til at tømme",
    hist_last_days: "Seneste {n} dage",
    hist_cycles: "Kørsler",
    hist_no_data: "Ingen historik endnu",
    editor_countdown: "Vis nedtælling",
    editor_histogram: "Forbrugshistogram",
    editor_histogram_days: "Dage",
    editor_histogram_metric: "Histogrammet viser",
    editor_metric_hours: "Driftstimer",
    editor_metric_cycles: "Antal kørsler",
    editor_sort: "Sortér entiteter i logisk rækkefølge",
    editor_hide_redundant: "Skjul entiteter der allerede vises øverst",
    editor_show_warnings: "Vis advarsler og fejl",
    editor_hint_time_left: "Ingen entitet for resterende tid fundet. Aktivér apparatets entitet \"Resterende tid\" (Time left) eller \"Slutter\" (End at) i Home Assistant for at få en nedtælling.",
    info_venting: "Lågen åbnet til tørring",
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
    alarm: "Hälytys",
    warn_door_running: "Luukku auki käynnin aikana",
    warn_door_delayed: "Sulje luukku käynnistääksesi",
    warn_offline_running: "Yhteys katkesi ohjelman aikana",
    info_done: "Valmis – voi tyhjentää",
    hist_last_days: "Viimeiset {n} päivää",
    hist_cycles: "Ohjelmat",
    hist_no_data: "Ei vielä historiaa",
    editor_countdown: "Näytä lähtölaskenta",
    editor_histogram: "Käyttöhistogrammi",
    editor_histogram_days: "Päivät",
    editor_histogram_metric: "Histogrammi näyttää",
    editor_metric_hours: "Käyttötunnit",
    editor_metric_cycles: "Ohjelmien määrä",
    editor_sort: "Lajittele entiteetit loogiseen järjestykseen",
    editor_hide_redundant: "Piilota ylhäällä jo näkyvät entiteetit",
    editor_show_warnings: "Näytä varoitukset ja virheet",
    editor_hint_time_left: "Jäljellä olevan ajan entiteettiä ei löytynyt. Ota Home Assistantissa käyttöön laitteen entiteetti \"Jäljellä oleva aika\" (Time left) tai \"Päättyy\" (End at), niin saat lähtölaskennan.",
    info_venting: "Luukku avattu kuivumista varten",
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
    alarm: "Alarm",
    warn_door_running: "Drzwi otwarte podczas pracy",
    warn_door_delayed: "Zamknij drzwi, aby uruchomić",
    warn_offline_running: "Utracono połączenie podczas programu",
    info_done: "Gotowe – można rozładować",
    hist_last_days: "Ostatnie {n} dni",
    hist_cycles: "Cykle",
    hist_no_data: "Brak historii",
    editor_countdown: "Pokaż odliczanie",
    editor_histogram: "Histogram użycia",
    editor_histogram_days: "Dni",
    editor_histogram_metric: "Histogram pokazuje",
    editor_metric_hours: "Godziny pracy",
    editor_metric_cycles: "Liczba cykli",
    editor_sort: "Sortuj encje w logicznej kolejności",
    editor_hide_redundant: "Ukryj encje pokazane już u góry",
    editor_show_warnings: "Pokaż ostrzeżenia i błędy",
    editor_hint_time_left: "Nie znaleziono encji pozostałego czasu. W Home Assistant włącz encję urządzenia \"Pozostały czas\" (Time left) lub \"Koniec o\" (End at), aby mieć odliczanie.",
    info_venting: "Drzwi otwarte do suszenia",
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

/** Translated text with {placeholders}. */
function tf(hass, key, vars = {}) {
  return t(hass, key).replace(/\{(\w+)\}/g, (_m, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

function langOf(hass) {
  return (hass && (hass.locale?.language || hass.language)) || "en";
}

/* ------------------------------------------------------- appliance model -- */

// Both the official Home Assistant integration ("electrolux", HA 2026.12+) and
// TTLucian's ha-electrolux ("electrolux_custom", formerly "electrolux") are supported.
const INTEGRATIONS = ["electrolux", "electrolux_custom"];
const isOurPlatform = (p) => INTEGRATIONS.includes(p);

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

// Appliance type from the device name, in the languages the card speaks.
const TYPE_NAME_HINTS = [
  ["DW", /disk|dish|spül|spul|vaisselle|lavavajilla|lavastoviglie|vaat|opvask|oppvask|astianpes|zmywar/i],
  ["TD", /tork|dryer|trockn|sèche|seche|secadora|asciugatr|droger|tørre|tørk|kuivaa|kuivaus|suszar/i],
  ["WM", /tvätt|tvatt|wash|wasch|lave-linge|lavadora|lavatrice|pesukone|vaskemaskin|vaskemaskine|pralk/i],
  ["OV", /ugn|oven|backofen|four|horno|forno|uuni|piekarnik|ovn/i],
  ["HB", /häll|hall\b|hob|kochfeld|plaque|placa|piano cottura|kookplaat|kogeplade|koketopp|liesi|płyt/i],
  ["HD", /fläkt|flakt|hood|dunstab|hotte|campana|cappa|afzuigkap|emhætte|ventilator|liesituuletin|okap/i],
  ["CR", /kyl|frys|fridge|freezer|kühl|frigo|nevera|congel|koelkast|køle|kjøle|jääkaappi|pakastin|lodów/i],
  ["AP", /luftren|purif|luftreinig|purificador|purificatore|luchtreiniger|ilmanpuhdist|oczyszcz/i],
  ["DH", /avfukt|dehumid|entfeucht|déshumid|deshumid|ontvocht|affugt|kosteudenpoist|osusz/i],
  ["AC", /luftkonditioner|air ?con|klima|climatis|aire acond|condizionat|airco|ilmastoint/i],
  ["RVC", /robot|dammsug|vacuum|staubsaug|aspirat|stofzuig|støvsug|imuri|odkurz/i],
];

// Lower-case key without separators: "appliance_state", "applianceState" → "appliancestate".
const norm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

const ROLE_KEYS = {
  connectivity: ["connectivitystate", "connectionstate"],
  state: ["appliancestate"],
  timeLeft: ["timetoend", "timeleft"],
  endAt: ["endat"],
  startAt: ["startat"],
  runningTime: ["runningtime"],
  door: ["doorstate", "dooropen", "door"],
  program: ["program", "careprogram", "ovenprogram", "userselectionsprogramuid", "programuid"],
  phase: ["cyclephase"],
  alerts: ["alerts"],
};

// Which domains may fill a role, best first.
const ROLE_DOMAINS = {
  connectivity: ["binary_sensor", "sensor"],
  state: ["sensor", "binary_sensor"],
  timeLeft: ["sensor"],
  endAt: ["sensor"],
  startAt: ["sensor"],
  runningTime: ["sensor"],
  door: ["binary_sensor", "sensor"],
  program: ["select", "sensor"],
  phase: ["sensor"],
  alerts: ["sensor"],
};

// Logical display order for chosen entities (unlisted keys go last, in config order).
const ENTITY_ORDER = [
  "program", "careprogram", "ovenprogram", "userselectionsprogramuid", "programuid",
  "cyclephase", "cyclesubphase",
  "timetoend", "timeleft", "endat", "startat", "runningtime",
  "doorstate", "dooropen", "door",
  "displaytemperaturec", "displaytemperature", "targettemperaturec", "targettemperature",
  "displayfoodprobetemperaturec", "foodprobetemperature",
  "spinspeed", "temperature", "drynesslevel",
  "waterfilterstate", "airfilterstate", "filterstateair", "filterstatewater",
  "remotecontrol", "childlock", "uilockmode",
  "connectivitystate", "connectionstate", "appliancestate",
];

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

const normState = (s) => String(s ?? "").toUpperCase().replace(/[\s-]+/g, "_");

function entityKey(hass, entityId) {
  const reg = hass.entities?.[entityId];
  return norm(reg?.translation_key || entityId.split(".")[1]);
}

function deviceName(device) {
  return (device && (device.name_by_user || device.name)) || "";
}

// Resolving an appliance walks the whole entity registry, so the result is cached
// until Home Assistant hands us a new registry object.
const _deviceCache = new WeakMap();

function deviceEntities(hass, deviceId) {
  const reg = hass?.entities;
  if (!reg) return [];
  let cache = _deviceCache.get(reg);
  if (!cache) {
    cache = new Map();
    for (const e of Object.values(reg)) {
      if (!e.device_id || !isOurPlatform(e.platform)) continue;
      if (!cache.has(e.device_id)) cache.set(e.device_id, []);
      cache.get(e.device_id).push(e.entity_id);
    }
    cache.apps = new Map();
    _deviceCache.set(reg, cache);
  }
  return cache.get(deviceId) || [];
}

/** All appliance devices from either integration (skips cloud/service devices). */
function findElectroluxDevices(hass) {
  if (!hass?.entities || !hass?.devices) return [];
  deviceEntities(hass, ""); // builds the cache
  const cache = _deviceCache.get(hass.entities);
  return [...cache.keys()]
    .map((id) => hass.devices[id])
    .filter((d) => d && d.entry_type !== "service")
    .sort((a, b) => deviceName(a).localeCompare(deviceName(b)));
}

function applianceType(hass, device, entities = []) {
  // ha-electrolux (custom) writes e.g. "Model: WM-914915144_00".
  const m = /(?:Model:\s*)?(?:DAM_)?([A-Z]{2,3})-/.exec(device?.model || "");
  if (m && TYPE_ICONS[m[1]]) return m[1];
  // Official integration: guess from the entities it created.
  const keys = entities.map((id) => entityKey(hass, id));
  const domains = entities.map((id) => id.split(".")[0]);
  if (domains.includes("vacuum")) return "RVC";
  if (domains.includes("climate")) return "AC";
  if (domains.includes("humidifier")) return "DH";
  if (keys.some((k) => k.startsWith("hobzone"))) return "HB";
  if (keys.some((k) => k.startsWith("hood"))) return "HD";
  if (keys.some((k) => /ovenprogram|upperoven|foodprobe|cavitylight/.test(k))) return "OV";
  if (keys.some((k) => /fridge|freezer|icemaker/.test(k))) return "CR";
  if (keys.some((k) => /airpurifier/.test(k))) return "AP";
  if (keys.includes("spinspeed")) return "WM";
  const name = deviceName(device);
  for (const [type, re] of TYPE_NAME_HINTS) if (re.test(name)) return type;
  return null;
}

/** Locate the well-known entities of one appliance (cached per registry). */
function resolveAppliance(hass, deviceId) {
  const entities = deviceEntities(hass, deviceId);
  const cache = hass.entities && _deviceCache.get(hass.entities);
  const hit = cache?.apps.get(deviceId);
  if (hit) return hit;

  const app = { entities, keys: {} };
  const rank = {};
  for (const id of entities) {
    const domain = id.split(".")[0];
    const key = entityKey(hass, id);
    app.keys[id] = key;
    for (const [role, keys] of Object.entries(ROLE_KEYS)) {
      const d = ROLE_DOMAINS[role].indexOf(domain);
      if (d < 0 || !keys.includes(key)) continue;
      const score = d * 10 + keys.indexOf(key);
      if (rank[role] === undefined || score < rank[role]) {
        rank[role] = score;
        app[role] = id;
      }
    }
  }
  // Fall back on device classes.
  const dc = (id) => hass.states[id]?.attributes?.device_class;
  app.connectivity ??= entities.find((id) => id.startsWith("binary_sensor.") && dc(id) === "connectivity");
  app.door ??= entities.find((id) => id.startsWith("binary_sensor.") && dc(id) === "door");
  app.type = applianceType(hass, hass.devices?.[deviceId], entities);
  cache?.apps.set(deviceId, app);
  return app;
}

function isEmptyState(s) {
  return s === undefined || s === null || s === "" || s === "unknown" || s === "unavailable";
}

function isOffline(hass, app) {
  const c = app.connectivity && hass.states[app.connectivity];
  if (c) {
    const s = String(c.state).toLowerCase();
    if (s === "off" || s === "unavailable" || s === "disconnected") return true;
    if (s === "on" || s === "connected") return false;
  }
  const st = app.state && hass.states[app.state];
  return !!st && st.state === "unavailable";
}

/** Appliance state as RUNNING, PAUSED … (or "" when unknown). */
function applianceState(hass, app) {
  const st = app.state && hass.states[app.state];
  return st && !isEmptyState(st.state) ? normState(st.state) : "";
}

/** true = open, false = closed, null = unknown. */
function doorOpen(hass, app) {
  const st = app.door && hass.states[app.door];
  if (!st || isEmptyState(st.state)) return null;
  const s = String(st.state).toLowerCase();
  if (s === "on" || s.startsWith("open")) return true;
  if (s === "off" || s.startsWith("close")) return false;
  return null;
}

/* --------------------------------------------------------------- helpers -- */

function esc(str) {
  return String(str ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );
}

function prettify(value) {
  const words = String(value ?? "").replace(/_/g, " ").toLowerCase();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : "";
}

/** Raw enum such as READY_TO_START (but not a plain number). */
function isEnumValue(v) {
  return /^[A-Za-z0-9_]+$/.test(v) && /[A-Z_]/.test(v) && /[A-Za-z]/.test(v) && v === v.toUpperCase();
}

function formatState(hass, stateObj) {
  if (!stateObj) return "";
  try {
    if (typeof hass.formatEntityState === "function") {
      const out = hass.formatEntityState(stateObj);
      if (out && out === stateObj.state && (isEnumValue(out) || /^[a-z]+(_[a-z0-9]+)+$/.test(out))) {
        return prettify(out);
      }
      return out;
    }
  } catch (_e) {
    /* fall through */
  }
  if (isEnumValue(stateObj.state)) return prettify(stateObj.state);
  const unit = stateObj.attributes?.unit_of_measurement;
  return unit ? `${stateObj.state} ${unit}` : stateObj.state;
}

function friendlyEntityName(hass, entityId, device) {
  const st = hass.states[entityId];
  const full = st?.attributes?.friendly_name || entityId;
  const dn = deviceName(device);
  const short = dn && full.toLowerCase().startsWith(dn.toLowerCase()) ? full.slice(dn.length).trim() : full;
  return short || full;
}

function toSeconds(value, unit) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  if (unit === "min") return n * 60;
  if (unit === "h") return n * 3600;
  if (unit === "d") return n * 86400;
  if (unit === "ms") return n / 1000;
  return n;
}

const pad2 = (n) => String(n).padStart(2, "0");

/** 1:05:09 / 42:13 */
function formatHMS(secs) {
  const s = Math.max(0, Math.round(secs));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s % 60)}` : `${m}:${pad2(s % 60)}`;
}

/** 1 h 05 min / 42 min */
function formatDuration(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (h > 0) return `${h} h ${pad2(m)} min`;
  return `${Math.max(m, secs > 0 ? 1 : 0)} min`;
}

function formatClock(hass, date) {
  try {
    return date.toLocaleTimeString(langOf(hass), { hour: "2-digit", minute: "2-digit" });
  } catch (_e) {
    return date.toTimeString().slice(0, 5);
  }
}

function formatNumber(hass, n, digits = 1) {
  try {
    return new Intl.NumberFormat(langOf(hass), { maximumFractionDigits: digits }).format(n);
  } catch (_e) {
    return String(Math.round(n * 10 ** digits) / 10 ** digits);
  }
}

function formatRelative(hass, iso) {
  const ts = Date.parse(iso || "");
  if (!Number.isFinite(ts)) return "";
  const diff = Math.round((ts - Date.now()) / 1000);
  const abs = Math.abs(diff);
  let rtf;
  try {
    rtf = new Intl.RelativeTimeFormat(langOf(hass), { numeric: "auto" });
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

/* ------------------------------------------------------------- countdown -- */

const COUNTING_STATES = ["RUNNING", "PAUSED", "DELAYED_START", ""];

/**
 * When the running program ends, and how far it has come.
 * Prefers the "end at" timestamp; otherwise counts the "time left" sensor down
 * from when it last changed. Returns null when nothing is running.
 */
function countdownInfo(hass, app) {
  const state = applianceState(hass, app);
  if (!COUNTING_STATES.includes(state)) return null;
  const now = Date.now();
  let end = null;

  const endSt = app.endAt && hass.states[app.endAt];
  if (endSt && !isEmptyState(endSt.state)) {
    const ts = Date.parse(endSt.state);
    if (Number.isFinite(ts) && ts > now) end = ts;
  }
  const leftSt = app.timeLeft && hass.states[app.timeLeft];
  if (!end && leftSt && !isEmptyState(leftSt.state)) {
    const secs = toSeconds(leftSt.state, leftSt.attributes?.unit_of_measurement);
    const changed = Date.parse(leftSt.last_changed || leftSt.last_updated || "");
    if (secs > 0) {
      // While paused the time left stands still.
      const base = state !== "PAUSED" && Number.isFinite(changed) ? Math.min(changed, now) : now;
      if (base + secs * 1000 > now) end = base + secs * 1000;
    }
  }
  if (!end) return null;

  // Total length: running time + time left, or time since the program started.
  let total = null;
  const rtSt = app.runningTime && hass.states[app.runningTime];
  if (rtSt && !isEmptyState(rtSt.state)) {
    const rt = toSeconds(rtSt.state, rtSt.attributes?.unit_of_measurement);
    const changed = Date.parse(rtSt.last_changed || "");
    if (rt > 0 && Number.isFinite(changed)) total = rt + (end - changed) / 1000;
  }
  if (!total && state === "RUNNING") {
    const started = Date.parse(hass.states[app.state]?.last_changed || "");
    if (Number.isFinite(started) && started < now) total = (end - started) / 1000;
  }
  return { end, total: total && total > 60 ? total : null, paused: state === "PAUSED" };
}

function progressOf(cd, now = Date.now()) {
  if (!cd?.total) return null;
  return Math.min(1, Math.max(0, 1 - (cd.end - now) / 1000 / cd.total));
}

/* ------------------------------------------------------- errors & logic -- */

function prettifyAlert(code) {
  return prettify(String(code).replace(/^(DISH_ALARM_|ALARM_|ALERT_)/i, ""));
}

/** Active problems: "problem" binary sensors that are on, plus the alerts sensor's list. */
function findErrors(hass, app, device) {
  const errors = [];
  const seen = new Set();
  const add = (text, entityId) => {
    const key = norm(text);
    if (!text || seen.has(key)) return;
    seen.add(key);
    errors.push({ text, entityId });
  };
  for (const id of app.entities) {
    const st = hass.states[id];
    if (!st || !id.startsWith("binary_sensor.") || st.attributes?.device_class !== "problem") continue;
    // Remember the key so the same alert from the alerts list is not shown twice.
    seen.add(entityKey(hass, id));
    if (st.state === "on") add(friendlyEntityName(hass, id, device), id);
  }
  const list = app.alerts && hass.states[app.alerts]?.attributes?.active_alerts;
  if (Array.isArray(list)) {
    for (const a of list) {
      const code = String(a?.code ?? a);
      const key = norm(code);
      if ([...seen].some((k) => k && (k === key || k.endsWith(key)))) continue;
      add(prettifyAlert(code), app.alerts);
    }
  }
  return errors;
}

// At the end of a program many dishwashers open the door themselves to vent the steam.
const VENT_WINDOW = 6 * 3600 * 1000; // stop calling it venting after this long
const VENT_MATCH = 20 * 60 * 1000; // the door must open this close to the end of the program
const VENT_STATES = ["END_OF_CYCLE", "OFF", "IDLE", "READY_TO_START", ""];

/**
 * The dishwasher's door opened at the end of a program to vent. A door opened by hand
 * long after the program ended is not venting.
 */
function isVenting(hass, app) {
  if (app.type !== "DW" || doorOpen(hass, app) !== true) return false;
  const state = applianceState(hass, app);
  if (!VENT_STATES.includes(state)) return false;
  const opened = Date.parse(hass.states[app.door]?.last_changed || "");
  if (!Number.isFinite(opened) || Date.now() - opened > VENT_WINDOW) return false;
  const near = (ts) => Number.isFinite(ts) && ts && opened >= ts - 2 * 60 * 1000 && opened - ts <= VENT_MATCH;
  // The state changed (running → end of cycle / off) around the time the door opened …
  if (near(Date.parse(hass.states[app.state]?.last_changed || ""))) return true;
  // … or the history shows the program ended just before the door opened.
  const usage = app.state && getUsage(hass, app.state, 2);
  if (usage?.lastRunEnd) return near(usage.lastRunEnd);
  // No history (yet): still "end of cycle" means the program has only just finished.
  return state === "END_OF_CYCLE";
}

/**
 * Errors, warnings and hints worked out from the appliance's entities,
 * e.g. the door must be shut while a program runs.
 */
function applianceNotes(hass, app, device, offline) {
  const notes = [];
  const state = applianceState(hass, app);
  const door = doorOpen(hass, app);

  for (const e of findErrors(hass, app, device)) {
    notes.push({ level: "error", icon: "mdi:alert-circle", text: e.text, entity: e.entityId });
  }
  if (state === "ALARM" && !notes.length) {
    notes.push({ level: "error", icon: "mdi:alert-circle", text: t(hass, "alarm"), entity: app.state });
  }
  if (offline) {
    if (state === "RUNNING" || state === "DELAYED_START") {
      notes.push({ level: "warn", icon: "mdi:wifi-alert", text: t(hass, "warn_offline_running"), entity: app.connectivity });
    }
    return notes;
  }
  if (door === true && state === "RUNNING") {
    notes.push({ level: "error", icon: "mdi:door-open", text: t(hass, "warn_door_running"), entity: app.door });
  } else if (door === true && state === "DELAYED_START") {
    notes.push({ level: "warn", icon: "mdi:door-open", text: t(hass, "warn_door_delayed"), entity: app.door });
  }
  if (isVenting(hass, app)) {
    notes.push({ level: "vent", icon: "mdi:weather-windy", text: t(hass, "info_venting"), entity: app.door });
  } else if (state === "END_OF_CYCLE" && door !== true && ["DW", "WM", "WD", "TD"].includes(app.type)) {
    notes.push({ level: "info", icon: "mdi:check-circle-outline", text: t(hass, "info_done"), entity: app.state });
  }
  return notes;
}

/* ------------------------------------------------------------- histogram -- */

const HISTORY_TTL = 15 * 60 * 1000;
const _liveCards = new Set();
const _historyCache = new Map(); // `${entity}|${days}` → { at, runKey, data, promise }

function dayStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Running seconds and number of started cycles per day, oldest day first. */
function usageFromHistory(list, days, now = Date.now()) {
  const first = new Date(dayStart(now));
  first.setDate(first.getDate() - (days - 1));
  const starts = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(first);
    d.setDate(first.getDate() + i);
    starts.push(d.getTime());
  }
  const buckets = starts.map((s) => ({ start: s, secs: 0, cycles: 0 }));
  const bucketIndex = (ts) => {
    for (let i = starts.length - 1; i >= 0; i--) if (ts >= starts[i]) return i;
    return -1;
  };
  let prev = "";
  let lastRunEnd = null;
  const items = (list || []).map((it) => ({
    s: normState(it.s ?? it.state),
    t: it.lu !== undefined ? it.lu * 1000 : it.lc !== undefined ? it.lc * 1000 : Date.parse(it.last_changed || it.last_updated),
  }));
  for (let i = 0; i < items.length; i++) {
    const { s } = items[i];
    const from = Math.max(items[i].t, starts[0]);
    const to = i + 1 < items.length ? items[i + 1].t : now;
    if (prev === "RUNNING" && s !== "RUNNING" && s !== "UNAVAILABLE" && s !== "UNKNOWN") lastRunEnd = items[i].t;
    if (s === "RUNNING") {
      if (prev !== "RUNNING" && prev !== "PAUSED" && items[i].t >= starts[0]) {
        const b = bucketIndex(items[i].t);
        if (b >= 0) buckets[b].cycles += 1;
      }
      // Split the running period over the days it covers.
      let cur = from;
      while (cur < to) {
        const b = bucketIndex(cur);
        const next = b + 1 < starts.length ? Math.min(starts[b + 1], to) : to;
        if (b >= 0) buckets[b].secs += (next - cur) / 1000;
        cur = next;
      }
    }
    if (s && s !== "UNAVAILABLE" && s !== "UNKNOWN") prev = s;
  }
  buckets.lastRunEnd = lastRunEnd;
  return buckets;
}

/**
 * Cached usage for an appliance's state entity. Calls onReady once fresh data arrives.
 * A finished program (state change) or the TTL triggers a new fetch.
 */
function getUsage(hass, entityId, days, onReady) {
  const key = `${entityId}|${days}`;
  const runKey = hass.states[entityId]?.last_changed || "";
  const entry = _historyCache.get(key);
  if (entry?.promise && onReady) entry.listeners.add(onReady);
  const fresh = entry && Date.now() - entry.at < HISTORY_TTL && entry.runKey === runKey;
  if ((!entry || !fresh) && !entry?.promise && typeof hass.callWS === "function") {
    const end = new Date();
    const start = new Date(dayStart(end.getTime()));
    start.setDate(start.getDate() - (days - 1));
    const next = { ...(entry || {}), at: Date.now(), runKey, listeners: new Set(onReady ? [onReady] : []) };
    next.promise = hass
      .callWS({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
      .then((res) => {
        next.data = usageFromHistory(res?.[entityId], days);
      })
      .catch((err) => {
        console.warn("elux-card: could not read history", err);
        next.data ??= null;
      })
      .finally(() => {
        next.promise = null;
        next.at = Date.now();
        const ls = [...next.listeners];
        next.listeners.clear();
        // Fetches started without a callback (e.g. the venting check) redraw every card.
        if (ls.length) ls.forEach((fn) => fn());
        else _liveCards.forEach((c) => c._forceRender());
      });
    _historyCache.set(key, next);
  }
  return _historyCache.get(key)?.data;
}

function renderHistogram(hass, data, metric, accentClass) {
  if (!data) return `<div class="hist-empty">${esc(t(hass, "hist_no_data"))}</div>`;
  const lang = langOf(hass);
  const values = data.map((b) => (metric === "cycles" ? b.cycles : b.secs / 3600));
  const max = Math.max(...values, metric === "cycles" ? 1 : 0.5);
  const totalH = data.reduce((a, b) => a + b.secs, 0) / 3600;
  const totalC = data.reduce((a, b) => a + b.cycles, 0);
  const W = 300;
  const H = 74;
  const top = 12;
  const base = H - 14;
  const slot = W / data.length;
  const bw = Math.min(26, slot * 0.62);
  const today = data.length - 1;
  const bars = data
    .map((b, i) => {
      const v = values[i];
      const h = v > 0 ? Math.max(2, ((base - top) * v) / max) : 0;
      const x = i * slot + (slot - bw) / 2;
      let day;
      try {
        day = new Date(b.start).toLocaleDateString(lang, { weekday: data.length > 10 ? "narrow" : "short" });
      } catch (_e) {
        day = "";
      }
      const label = metric === "cycles" ? String(v) : v > 0 ? formatNumber(hass, v, 1) : "";
      const tip = `${new Date(b.start).toLocaleDateString(lang)}: ${formatNumber(hass, b.secs / 3600, 1)} h · ${t(
        hass,
        "hist_cycles"
      )} ${b.cycles}`;
      return `<g class="${i === today ? "today" : ""}"><title>${esc(tip)}</title>
        <rect class="track" x="${x.toFixed(1)}" y="${top}" width="${bw.toFixed(1)}" height="${base - top}" rx="4"></rect>
        ${h ? `<rect class="bar" x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4"></rect>` : ""}
        ${v > 0 && data.length <= 14 ? `<text class="val" x="${(x + bw / 2).toFixed(1)}" y="${(base - h - 3).toFixed(1)}">${esc(label)}</text>` : ""}
        <text class="day" x="${(x + bw / 2).toFixed(1)}" y="${H - 2}">${esc(day)}</text></g>`;
    })
    .join("");
  return `
    <div class="hist ${accentClass || ""}">
      <div class="hist-head">
        <span>${esc(tf(hass, "hist_last_days", { n: data.length }))}</span>
        <span>${esc(t(hass, "hist_cycles"))} ${totalC} · ${esc(formatNumber(hass, totalH, 1))} h</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img">${bars}</svg>
    </div>`;
}

/* ---------------------------------------------------------------- ticker -- */

// One shared 1-second ticker updates every visible countdown without re-rendering cards.
const _tickers = new Set();
let _tickHandle = null;

function registerTicker(card) {
  _tickers.add(card);
  if (!_tickHandle) {
    _tickHandle = setInterval(() => {
      for (const c of _tickers) c._tick();
    }, 1000);
  }
}

function unregisterTicker(card) {
  _tickers.delete(card);
  if (!_tickers.size && _tickHandle) {
    clearInterval(_tickHandle);
    _tickHandle = null;
  }
}

/** Update all [data-end] countdown elements inside a root. Returns false if none. */
function tickCountdowns(root) {
  const els = root.querySelectorAll("[data-end]");
  if (!els.length) return false;
  const now = Date.now();
  els.forEach((el) => {
    const end = Number(el.dataset.end);
    if (el.dataset.paused === "1") return;
    if (el.classList.contains("cd-digits")) el.textContent = formatHMS((end - now) / 1000);
    const total = Number(el.dataset.total);
    if (total && el.classList.contains("cd-ring")) {
      const p = Math.min(1, Math.max(0, 1 - (end - now) / 1000 / total));
      el.style.strokeDashoffset = String(RING_C * (1 - p));
    }
    if (total && el.classList.contains("cd-bar")) {
      const p = Math.min(1, Math.max(0, 1 - (end - now) / 1000 / total));
      el.style.width = `${(p * 100).toFixed(2)}%`;
    }
  });
  return true;
}

const RING_R = 25;
const RING_C = 2 * Math.PI * RING_R;

/* ------------------------------------------------------------------ card -- */

const STATE_COLORS = `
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

const NOTE_STYLE = `
  .notes { display: flex; flex-wrap: wrap; gap: 6px; }
  .note {
    display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 500;
    padding: 3px 9px; border-radius: 12px; cursor: pointer;
    background: color-mix(in srgb, var(--note-color) 15%, transparent); color: var(--note-color);
  }
  .note ha-icon { --mdc-icon-size: 15px; }
  .note.error { --note-color: var(--error-color, #db4437); }
  .note.warn  { --note-color: var(--warning-color, #ffa600); }
  .note.info  { --note-color: var(--success-color, #43a047); }
  .note.vent  { --note-color: var(--info-color, #039be5); }
`;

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
  .devices { --ic: 56px; --gap: 12px; padding: 8px 16px 16px; display: flex; flex-direction: column; gap: 14px; }
  .devices.compact { --ic: 44px; --gap: 10px; gap: 10px; }
  .device { --state-color: var(--state-icon-color, var(--paper-item-icon-color, #44739e)); }
  .device + .device { border-top: 1px solid var(--divider-color); padding-top: 14px; }
  .devices.compact .device + .device { padding-top: 10px; }

  /* header row: icon column | name + countdown | state chip */
  .head { display: grid; grid-template-columns: var(--ic) 1fr auto; column-gap: var(--gap); align-items: center; cursor: pointer; }
  .ic { position: relative; width: var(--ic); height: var(--ic); display: flex; align-items: center; justify-content: center; }
  .icon-wrap {
    width: calc(var(--ic) - 14px); height: calc(var(--ic) - 14px); border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: color-mix(in srgb, var(--state-color) 18%, transparent); color: var(--state-color);
  }
  .compact .icon-wrap ha-icon { --mdc-icon-size: 20px; }
  .ring { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
  .ring circle { fill: none; stroke-width: 3.5; }
  .ring .track { stroke: color-mix(in srgb, var(--state-color) 20%, transparent); }
  .ring .cd-ring { stroke: var(--state-color); stroke-linecap: round; transition: stroke-dashoffset 1s linear; }
  .ring.indet { animation: spin 2.4s linear infinite; }
  @keyframes spin { from { transform: rotate(-90deg); } to { transform: rotate(270deg); } }
  .info { min-width: 0; }
  .name { font-weight: 500; font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .secondary { color: var(--secondary-text-color); font-size: 13px; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cd { display: flex; align-items: baseline; gap: 8px; margin-top: 1px; white-space: nowrap; }
  .cd-digits {
    font-size: 26px; font-weight: 500; letter-spacing: 0.5px; line-height: 1.15;
    font-variant-numeric: tabular-nums; color: var(--state-color);
  }
  .compact .cd-digits { font-size: 19px; }
  .cd-digits[data-paused="1"] { animation: blink 1.6s ease-in-out infinite; }
  @keyframes blink { 50% { opacity: 0.35; } }
  .cd-sub { color: var(--secondary-text-color); font-size: 13px; overflow: hidden; text-overflow: ellipsis; }
  .chip {
    font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 12px; align-self: center;
    background: color-mix(in srgb, var(--state-color) 18%, transparent);
    color: var(--state-color); white-space: nowrap; max-width: 40vw; overflow: hidden; text-overflow: ellipsis;
  }

  /* everything below the header lines up with the icon column */
  .notes { margin: 8px 0 0 calc(var(--ic) + var(--gap)); }
  .entities { margin-top: 6px; display: flex; flex-direction: column; }
  .entity {
    display: grid; grid-template-columns: var(--ic) 1fr auto; column-gap: var(--gap);
    align-items: center; min-height: 30px; cursor: pointer;
  }
  .entity .eicon { display: flex; justify-content: center; color: var(--state-icon-color, #44739e); }
  .entity ha-state-icon, .entity ha-icon { --mdc-icon-size: 20px; }
  .entity .ename { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .entity .evalue { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .entity.ok .eicon, .entity.ok .evalue { color: var(--success-color, #43a047); }
  .entity.bad .eicon, .entity.bad .evalue { color: var(--error-color, #db4437); font-weight: 500; }
  .entity.vent .eicon, .entity.vent .evalue { color: var(--info-color, #039be5); }
  .entity.dim { opacity: 0.55; }
  .offline .entities { opacity: 0.5; }

  .hist { margin: 10px 0 0 calc(var(--ic) + var(--gap)); }
  .hist-head { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 2px; }
  .hist svg { width: 100%; height: 74px; display: block; overflow: visible; }
  .hist .track { fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .hist { --bar: var(--primary-color, #03a9f4); }
  .hist .bar { fill: color-mix(in srgb, var(--bar) 50%, transparent); }
  .hist .today .bar { fill: var(--bar); }
  .hist text { font-size: 9px; fill: var(--secondary-text-color); text-anchor: middle; font-family: inherit; }
  .hist .today .day { font-weight: 700; fill: var(--primary-text-color); }
  .hist-empty { margin: 8px 0 0 calc(var(--ic) + var(--gap)); font-size: 12px; color: var(--secondary-text-color); }
  .empty { padding: 16px; color: var(--secondary-text-color); }
  .warning { padding: 8px 0; color: var(--error-color); }
  ${STATE_COLORS}
  ${NOTE_STYLE}
`;

const CARD_DEFAULTS = {
  show_state: true,
  show_time_to_end: true,
  countdown: true,
  show_warnings: true,
  sort_entities: true,
  hide_redundant: true,
  show_histogram: true,
  histogram_days: 7,
  histogram_metric: "hours",
  show_entities_when_offline: false,
  hide_unknown: false,
  compact: false,
  offline_icon: "mdi:wifi-off",
};

/** Shared base: config, delegated taps, change detection by state-object identity, ticker. */
class EluxBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._refs = [];
    this.shadowRoot.addEventListener("click", (ev) => {
      const el = ev.composedPath().find((n) => n.dataset?.moreInfo !== undefined);
      if (el?.dataset.moreInfo) {
        ev.stopPropagation();
        fireEvent(this, "hass-more-info", { entityId: el.dataset.moreInfo });
      }
    });
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    // HA state objects are replaced on every change, so identity comparison is enough.
    const refs = this._watchedRefs();
    const same =
      old &&
      old.entities === hass.entities &&
      old.locale === hass.locale &&
      refs.length === this._refs.length &&
      refs.every((r, i) => r === this._refs[i]);
    this._refs = refs;
    if (!same) this._render();
  }

  get hass() {
    return this._hass;
  }

  _forceRender() {
    if (this._hass && this._config) this._render();
  }

  _deviceConfigs() {
    const hass = this._hass;
    const conf = this._config;
    if (!hass || !conf) return [];
    if (Array.isArray(conf.devices) && conf.devices.length) {
      return conf.devices.map((d) => (typeof d === "string" ? { device_id: d } : d || {}));
    }
    return findElectroluxDevices(hass).map((d) => ({ device_id: d.id }));
  }

  _watchedRefs() {
    const hass = this._hass;
    const refs = [];
    for (const dc of this._deviceConfigs()) {
      refs.push(hass.devices?.[dc.device_id]);
      for (const id of deviceEntities(hass, dc.device_id)) refs.push(hass.states[id]);
      for (const e of dc.entities || []) {
        const n = normalizeEntityConf(e);
        if (n) refs.push(hass.states[n.entity]);
      }
    }
    return refs;
  }

  connectedCallback() {
    _liveCards.add(this);
    if (this._hasCountdown) registerTicker(this);
  }

  disconnectedCallback() {
    _liveCards.delete(this);
    unregisterTicker(this);
  }

  _syncTicker() {
    if (this._hasCountdown && this.isConnected) registerTicker(this);
    else unregisterTicker(this);
  }

  _tick() {
    if (!tickCountdowns(this.shadowRoot)) unregisterTicker(this);
  }

  _postRender() {
    const hass = this._hass;
    this.shadowRoot.querySelectorAll("ha-state-icon").forEach((el) => {
      el.hass = hass;
      el.stateObj = hass.states[el.dataset.entity];
    });
    this._hasCountdown = !!this.shadowRoot.querySelector("[data-end]");
    this._syncTicker();
  }
}

function renderNotes(notes) {
  if (!notes.length) return "";
  const order = { error: 0, warn: 1, vent: 2, info: 3 };
  return `<div class="notes">${[...notes]
    .sort((a, b) => order[a.level] - order[b.level])
    .map(
      (n) =>
        `<span class="note ${n.level}" data-more-info="${esc(n.entity || "")}"><ha-icon icon="${esc(
          n.icon
        )}"></ha-icon>${esc(n.text)}</span>`
    )
    .join("")}</div>`;
}

function ringSvg(cd) {
  const p = progressOf(cd);
  const indet = p === null && !cd.paused;
  const dash = indet ? `${(RING_C * 0.22).toFixed(1)} ${RING_C.toFixed(1)}` : RING_C.toFixed(2);
  const offset = indet ? 0 : RING_C * (1 - (p ?? 0));
  return `<svg class="ring ${indet ? "indet" : ""}" viewBox="0 0 58 58" aria-hidden="true">
      <circle class="track" cx="29" cy="29" r="${RING_R}"></circle>
      <circle class="cd-ring" cx="29" cy="29" r="${RING_R}" stroke-dasharray="${dash}"
        style="stroke-dashoffset:${offset.toFixed(2)}"
        ${p === null ? "" : `data-end="${cd.end}" data-total="${cd.total}" data-paused="${cd.paused ? 1 : 0}"`}></circle>
    </svg>`;
}

class EluxCard extends EluxBase {
  static getConfigElement() {
    return document.createElement("elux-card-editor");
  }

  static getStubConfig(hass) {
    return {
      title: "Electrolux",
      devices: findElectroluxDevices(hass)
        .slice(0, 2)
        .map((d) => ({ device_id: d.id, entities: [] })),
    };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    if (config.devices && !Array.isArray(config.devices)) throw new Error("'devices' must be a list");
    this._config = { ...CARD_DEFAULTS, ...config };
    this._forceRender();
  }

  getCardSize() {
    const perDevice = 2 + (this._config?.show_histogram ? 2 : 0);
    return 1 + Math.max(1, this._deviceConfigs().length) * perDevice;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  _render() {
    const hass = this._hass;
    const conf = this._config;
    if (!hass || !conf) return;
    const devices = this._deviceConfigs();
    const body = devices.length
      ? `<div class="devices ${conf.compact ? "compact" : ""}">${devices.map((dc) => this._renderDevice(dc)).join("")}</div>`
      : `<div class="empty">${esc(t(hass, "no_devices"))}</div>`;
    this.shadowRoot.innerHTML = `<style>${CARD_STYLE}</style>
      <ha-card>${conf.title ? `<div class="header">${esc(conf.title)}</div>` : ""}${body}</ha-card>`;
    this._postRender();
  }

  _renderDevice(dc) {
    const hass = this._hass;
    const conf = this._config;
    const opt = (k) => dc[k] ?? conf[k];
    const device = hass.devices?.[dc.device_id];
    if (!device) {
      return `<div class="device"><div class="warning">${esc(t(hass, "unknown_device"))}: ${esc(dc.device_id)}</div></div>`;
    }
    const app = resolveAppliance(hass, dc.device_id);
    const offline = isOffline(hass, app);
    const state = applianceState(hass, app);
    const stObj = app.state && hass.states[app.state];
    const name = dc.name || deviceName(device);
    const typeIcon = dc.icon || TYPE_ICONS[app.type] || "mdi:home-automation";

    let stateClass = "online";
    let chip = "";
    let sub = "";
    let countdown = "";
    let ring = "";
    let cd = null;

    if (offline) {
      stateClass = "offline";
      chip = t(hass, "offline");
      const since = app.connectivity && hass.states[app.connectivity]?.last_changed;
      if (since) sub = `${t(hass, "last_seen")} ${formatRelative(hass, since)}`;
    } else {
      if (opt("show_state") && state) {
        stateClass = STATE_CLASS[state] || "online";
        chip = formatState(hass, stObj);
      } else {
        chip = t(hass, "online");
        if (state) stateClass = STATE_CLASS[state] || "online";
      }
      if (opt("show_time_to_end")) cd = countdownInfo(hass, app);
      if (cd) {
        const left = (cd.end - Date.now()) / 1000;
        const doneAt = `${t(hass, "done_at")} ${formatClock(hass, new Date(cd.end))}`;
        if (opt("countdown")) {
          ring = ringSvg(cd);
          countdown = `<div class="cd">
              <span class="cd-digits" data-end="${cd.end}" data-paused="${cd.paused ? 1 : 0}">${formatHMS(left)}</span>
              <span class="cd-sub">${esc(doneAt)}</span>
            </div>`;
        } else {
          sub = `${t(hass, "remaining")} ${formatDuration(left)} · ${doneAt}`;
        }
      }
    }

    const icon = offline ? dc.offline_icon || conf.offline_icon : typeIcon;
    const notes = opt("show_warnings") ? renderNotes(applianceNotes(hass, app, device, offline)) : "";
    const showEntities = !offline || opt("show_entities_when_offline");
    const entities = showEntities ? this._renderEntities(dc, device, app, state, !!cd) : "";

    let hist = "";
    if (opt("show_histogram") && app.state && !offline) {
      const days = Math.min(31, Math.max(3, Number(opt("histogram_days")) || 7));
      const data = getUsage(hass, app.state, days, () => this._forceRender());
      hist = data === undefined ? "" : renderHistogram(hass, data, opt("histogram_metric"));
    }

    return `
      <div class="device s-${stateClass} ${offline ? "offline" : ""}">
        <div class="head" data-more-info="${esc(app.state || app.connectivity || "")}">
          <div class="ic">${ring}<div class="icon-wrap"><ha-icon icon="${esc(icon)}"></ha-icon></div></div>
          <div class="info">
            <div class="name">${esc(name)}</div>
            ${countdown || (sub ? `<div class="secondary">${esc(sub)}</div>` : "")}
          </div>
          ${chip ? `<div class="chip" title="${esc(chip)}">${esc(chip)}</div>` : "<span></span>"}
        </div>
        ${notes}
        ${entities}
        ${hist}
      </div>`;
  }

  _renderEntities(dc, device, app, state, hasCountdown) {
    const hass = this._hass;
    const conf = this._config;
    const opt = (k) => dc[k] ?? conf[k];
    const running = state === "RUNNING" || state === "DELAYED_START";
    const redundant = new Set(
      opt("hide_redundant")
        ? [app.connectivity, app.state, ...(hasCountdown && opt("countdown") ? [app.timeLeft, app.endAt] : [])]
        : []
    );
    let list = (dc.entities || []).map(normalizeEntityConf).filter((e) => e && !redundant.has(e.entity));
    if (opt("sort_entities")) {
      const rank = (e) => {
        const i = ENTITY_ORDER.indexOf(entityKey(hass, e.entity));
        return i < 0 ? ENTITY_ORDER.length : i;
      };
      list = list.map((e, i) => ({ e, i, r: rank(e) })).sort((a, b) => a.r - b.r || a.i - b.i).map((x) => x.e);
    }
    const rows = [];
    for (const ec of list) {
      const st = hass.states[ec.entity];
      if (!st) {
        rows.push(`<div class="entity dim"><span class="eicon"><ha-icon icon="mdi:alert-circle-outline"></ha-icon></span>
          <span class="ename">${esc(ec.entity)}</span><span></span></div>`);
        continue;
      }
      const empty = isEmptyState(st.state);
      if (empty && opt("hide_unknown")) continue;
      let cls = empty ? "dim" : "";
      let iconEl = ec.icon
        ? `<ha-icon icon="${esc(ec.icon)}"></ha-icon>`
        : `<ha-state-icon data-entity="${esc(ec.entity)}"></ha-state-icon>`;
      // The door should be shut while a program runs.
      if (ec.entity === app.door && !empty) {
        const open = doorOpen(hass, app);
        if (open !== null) {
          const venting = isVenting(hass, app);
          const doorIcon = venting ? "mdi:weather-windy" : open ? "mdi:door-open" : "mdi:door-closed";
          if (!ec.icon) iconEl = `<ha-icon icon="${doorIcon}"></ha-icon>`;
          if (running) cls = open ? "bad" : "ok";
          else if (venting) cls = "vent";
        }
      }
      rows.push(`
        <div class="entity ${cls}" data-more-info="${esc(ec.entity)}">
          <span class="eicon">${iconEl}</span>
          <span class="ename">${esc(ec.name || friendlyEntityName(hass, ec.entity, device))}</span>
          <span class="evalue">${esc(empty ? "–" : formatState(hass, st))}</span>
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
  .hint {
    font-size: 12.5px; color: var(--secondary-text-color); margin: 4px 0 8px; padding: 6px 10px;
    border-left: 3px solid var(--warning-color, #ffa600); background: var(--secondary-background-color); border-radius: 4px;
  }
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
  "program", "careprogram", "ovenprogram", "userselectionsprogramuid",
  "cyclephase", "cyclesubphase",
  "doorstate", "dooropen",
  "displaytemperaturec", "displaytemperature", "targettemperaturec", "targettemperature",
  "displayfoodprobetemperaturec", "foodprobetemperature",
  "spinspeed", "waterfilterstate", "airfilterstate", "filterstateair", "filterstatewater",
  "remotecontrol", "childlock", "pm25", "humidity", "batterystatus",
];

/** Make sure ha-form and the selectors are loaded (they are lazy in HA). */
async function loadHaForm() {
  if (customElements.get("ha-form") && customElements.get("ha-selector-entity")) return;
  try {
    const helpers = await window.loadCardHelpers?.();
    if (helpers) {
      const c = await helpers.createCardElement({ type: "entities", entities: [] });
      await c?.constructor?.getConfigElement?.();
    }
  } catch (_e) {
    /* best effort */
  }
  await Promise.race([customElements.whenDefined("ha-form"), new Promise((r) => setTimeout(r, 3000))]);
}

function makeForm(hass, data, schema, labels, onChange) {
  const form = document.createElement("ha-form");
  form.hass = hass;
  form.data = data;
  form.schema = schema;
  form.computeLabel = (s) => labels[s.name] || s.name;
  form.addEventListener("value-changed", (ev) => {
    ev.stopPropagation();
    onChange(ev.detail.value);
  });
  return form;
}

const bool = (name) => ({ name, selector: { boolean: {} } });

class EluxCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
  }

  async connectedCallback() {
    await loadHaForm();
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
    const L = (k) => t(hass, k);
    const c = { ...CARD_DEFAULTS, ...this._config };
    const root = this.shadowRoot;
    root.innerHTML = `<style>${EDITOR_STYLE}</style>`;

    const general = makeForm(
      hass,
      {
        title: c.title ?? "",
        show_state: c.show_state,
        show_time_to_end: c.show_time_to_end,
        countdown: c.countdown,
        show_warnings: c.show_warnings,
        show_histogram: c.show_histogram,
        histogram_days: c.histogram_days,
        histogram_metric: c.histogram_metric,
        sort_entities: c.sort_entities,
        hide_redundant: c.hide_redundant,
        show_entities_when_offline: c.show_entities_when_offline,
        hide_unknown: c.hide_unknown,
        compact: c.compact,
        offline_icon: c.offline_icon,
      },
      [
        { name: "title", selector: { text: {} } },
        {
          type: "expandable",
          name: "",
          title: L("editor_options"),
          schema: [
            {
              type: "grid",
              name: "",
              schema: [
                bool("show_state"),
                bool("show_time_to_end"),
                bool("countdown"),
                bool("show_warnings"),
                bool("sort_entities"),
                bool("hide_redundant"),
                bool("show_entities_when_offline"),
                bool("hide_unknown"),
                bool("compact"),
                { name: "offline_icon", selector: { icon: {} } },
              ],
            },
          ],
        },
        {
          type: "expandable",
          name: "",
          title: L("editor_histogram"),
          schema: [
            bool("show_histogram"),
            {
              type: "grid",
              name: "",
              schema: [
                { name: "histogram_days", selector: { number: { min: 3, max: 31, mode: "box" } } },
                {
                  name: "histogram_metric",
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: [
                        { value: "hours", label: L("editor_metric_hours") },
                        { value: "cycles", label: L("editor_metric_cycles") },
                      ],
                    },
                  },
                },
              ],
            },
          ],
        },
      ],
      {
        title: L("editor_title"),
        show_state: L("editor_show_state"),
        show_time_to_end: L("editor_show_time"),
        countdown: L("editor_countdown"),
        show_warnings: L("editor_show_warnings"),
        show_histogram: L("editor_histogram"),
        histogram_days: L("editor_histogram_days"),
        histogram_metric: L("editor_histogram_metric"),
        sort_entities: L("editor_sort"),
        hide_redundant: L("editor_hide_redundant"),
        show_entities_when_offline: L("editor_show_offline_entities"),
        hide_unknown: L("editor_hide_unknown"),
        compact: L("editor_compact"),
        offline_icon: L("editor_offline_icon"),
      },
      (v) => {
        const next = { ...this._config };
        for (const k of Object.keys(v)) {
          // Only store what differs from the defaults to keep the YAML short.
          if (k === "title") {
            if (v.title) next.title = v.title;
            else delete next.title;
          } else if (v[k] === CARD_DEFAULTS[k]) delete next[k];
          else next[k] = v[k];
        }
        this._config = next;
        this._emit();
      }
    );
    root.appendChild(general);

    const section = document.createElement("div");
    section.className = "section";
    section.innerHTML = `<div class="section-title">${esc(L("editor_devices"))}</div>
      <div class="help">${esc(L("editor_devices_help"))}</div>`;
    root.appendChild(section);

    const selected = this._selectedDevices();
    const all = findElectroluxDevices(hass);
    const ordered = [
      ...selected.map((s) => all.find((d) => d.id === s.device_id) || { id: s.device_id, name: s.device_id }),
      ...all.filter((d) => !selected.some((s) => s.device_id === d.id)),
    ];
    if (!ordered.length) {
      const p = document.createElement("div");
      p.className = "help";
      p.textContent = L("no_devices");
      section.appendChild(p);
      return;
    }
    ordered.forEach((device) => {
      const idx = selected.findIndex((s) => s.device_id === device.id);
      section.appendChild(this._buildDevice(device, idx >= 0 ? selected[idx] : null, idx, selected));
    });
  }

  _buildDevice(device, conf, idx, selected) {
    const hass = this._hass;
    const L = (k) => t(hass, k);
    const app = resolveAppliance(hass, device.id);
    const wrap = document.createElement("div");
    wrap.className = "device";
    const icon = TYPE_ICONS[app.type] || "mdi:home-automation";

    const head = document.createElement("div");
    head.className = "device-head";
    head.innerHTML = `
      <label>
        <input type="checkbox" ${conf ? "checked" : ""}>
        <ha-icon icon="${esc(icon)}"></ha-icon>
        <span>${esc(deviceName(device))} <span class="model">${esc(app.type || "")}</span></span>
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

    // The official integration creates "Time left" / "End at" disabled by default.
    if (!app.timeLeft && !app.endAt && ["DW", "WM", "WD", "TD", "OV", "SO", null].includes(app.type)) {
      const hint = document.createElement("div");
      hint.className = "hint";
      hint.textContent = L("editor_hint_time_left");
      body.appendChild(hint);
    }

    const chosen = (conf.entities || []).map(normalizeEntityConf).filter(Boolean);
    const chosenIds = chosen.map((e) => e.entity);
    const header = new Set([app.connectivity, app.state, app.timeLeft, app.endAt]);
    const suggestions = app.entities.filter(
      (id) => !chosenIds.includes(id) && !header.has(id) && SUGGESTED_KEYS.includes(app.keys[id]) && !id.startsWith("button.")
    );
    if (suggestions.length) {
      const sug = document.createElement("div");
      sug.className = "suggest";
      sug.innerHTML = `<span>${esc(L("editor_suggest"))}:</span>`;
      suggestions.slice(0, 8).forEach((id) => {
        const b = document.createElement("button");
        b.textContent = friendlyEntityName(hass, id, device);
        b.addEventListener("click", () => {
          const list = this._selectedDevices();
          list[idx].entities = [...(list[idx].entities || []), id];
          this._setDevices(list);
        });
        sug.appendChild(b);
      });
      body.appendChild(sug);
    }

    // Entities configured as objects (name/icon overrides) are kept as-is.
    const objectConf = Object.fromEntries(chosen.filter((e) => Object.keys(e).length > 1).map((e) => [e.entity, e]));
    const form = makeForm(
      hass,
      { name: conf.name ?? "", icon: conf.icon ?? "", entities: chosenIds },
      [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "name", selector: { text: {} } },
            { name: "icon", selector: { icon: {} } },
          ],
        },
        { name: "entities", selector: { entity: { multiple: true, include_entities: app.entities } } },
      ],
      { name: L("editor_name"), icon: L("editor_icon"), entities: L("editor_entities") },
      (v) => {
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
        // Rebuild only when the list changed (keeps focus while typing a name).
        if (d.entities.length !== prevCount) this._build();
      }
    );
    body.appendChild(form);
    wrap.appendChild(body);
    return wrap;
  }
}

/* ------------------------------------------------------------- mini card -- */

// States that count as "nothing going on" by default.
const DEFAULT_HIDE_STATES = ["OFF", "IDLE", "STOPPED"];

const TEMPERATURE_KEYS = [
  "displayfoodprobetemperaturec", "foodprobetemperature",
  "displaytemperaturec", "displaytemperature",
  "temperature", "temperaturec",
  "targettemperaturec", "targettemperature",
  "ambienttemperaturec", "ambienttemperature",
];

function findTemperatureEntity(hass, app) {
  const candidates = app.entities.filter((id) => {
    if (!id.startsWith("sensor.")) return false;
    const st = hass.states[id];
    return st && st.attributes?.device_class === "temperature" && !isEmptyState(st.state);
  });
  if (!candidates.length) return null;
  for (const key of TEMPERATURE_KEYS) {
    const hit = candidates.find((id) => app.keys[id] === key);
    if (hit) return hit;
  }
  const primary = candidates.filter((id) => !hass.entities?.[id]?.entity_category);
  return (primary.length ? primary : candidates)[0];
}

const MINI_DEFAULTS = {
  show_when: "active",
  show_state: true,
  show_time_to_end: true,
  countdown: true,
  show_done_at: false,
  show_temperature: false,
  show_errors: true,
  show_offline: false,
  show_name: true,
  show_icon: true,
  hide_states: DEFAULT_HIDE_STATES,
  offline_icon: "mdi:wifi-off",
};

const MINI_STYLE = `
  :host { display: block; }
  :host([hidden]) { display: none; }
  ha-card { overflow: hidden; }
  .header { padding: 12px 16px 0; font-size: 16px; font-weight: 500; }
  .list { padding: 8px 12px; display: flex; flex-direction: column; gap: 6px; }
  .item { display: flex; align-items: center; gap: 6px 8px; flex-wrap: wrap; cursor: pointer; min-height: 32px; }
  .item > ha-icon.dev { color: var(--state-color); --mdc-icon-size: 22px; flex: none; width: 24px; display: flex; justify-content: center; }
  .name { font-weight: 500; margin-right: 2px; }
  .pill, .note {
    display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 500;
    padding: 3px 9px; border-radius: 12px; white-space: nowrap;
  }
  .pill {
    background: color-mix(in srgb, var(--pill-color, var(--secondary-text-color)) 15%, transparent);
    color: var(--pill-color, var(--primary-text-color));
  }
  .pill ha-icon { --mdc-icon-size: 15px; }
  .pill.state { --pill-color: var(--state-color); }
  .pill.time { --pill-color: var(--state-color); font-variant-numeric: tabular-nums; }
  .pill.time .bar { display: inline-block; width: 34px; height: 4px; border-radius: 2px; background: color-mix(in srgb, var(--state-color) 25%, transparent); overflow: hidden; margin-left: 2px; }
  .pill.time .cd-bar { display: block; height: 100%; background: var(--state-color); transition: width 1s linear; }
  .pill.temp { --pill-color: var(--primary-text-color); }
  .item .notes { display: contents; }
  .empty { padding: 12px 16px; color: var(--secondary-text-color); font-size: 13px; }
  ${STATE_COLORS}
  ${NOTE_STYLE}
`;

class EluxMiniCard extends EluxBase {
  constructor() {
    super();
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
    this._config = { ...MINI_DEFAULTS, ...config };
    this._forceRender();
  }

  // Set by Home Assistant while the dashboard is being edited / in the card picker.
  set editMode(v) {
    this._editMode = v;
    this._forceRender();
  }

  set preview(v) {
    this._preview = v;
    this._forceRender();
  }

  connectedCallback() {
    super.connectedCallback();
    // The first render may have happened before the card was attached: tell HA again.
    if (this._visible !== undefined) fireEvent(this, "card-visibility-changed", { value: this._visible });
  }

  getCardSize() {
    return this._visible === false ? 0 : 1 + (this._rows || 1);
  }

  getGridOptions() {
    return { columns: 12, min_columns: 3, rows: "auto" };
  }

  _setVisible(visible) {
    if (this._visible === visible) return;
    this._visible = visible;
    this.toggleAttribute("hidden", !visible);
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
    const icon = dc.icon || TYPE_ICONS[app.type] || "mdi:home-automation";

    if (offline) {
      const notes = opt("show_errors") ? applianceNotes(hass, app, device, true) : [];
      if (!opt("show_offline") && !notes.length && opt("show_when") !== "always") return null;
      return {
        name,
        icon: opt("offline_icon"),
        stateClass: "offline",
        tap: app.connectivity,
        pills: [`<span class="pill state">${esc(t(hass, "offline"))}</span>`],
        notes,
      };
    }

    const pills = [];
    let active = false;
    let stateClass = "online";
    const state = applianceState(hass, app);
    const hide = (opt("hide_states") || []).map(normState);
    if (state) {
      stateClass = STATE_CLASS[state] || "online";
      if (!hide.includes(state)) active = true;
      if (opt("show_state")) pills.push(`<span class="pill state">${esc(formatState(hass, hass.states[app.state]))}</span>`);
    }

    if (opt("show_time_to_end")) {
      const cd = countdownInfo(hass, app);
      if (cd) {
        active = true;
        const left = (cd.end - Date.now()) / 1000;
        const p = progressOf(cd);
        const digits = opt("countdown")
          ? `<span class="cd-digits" data-end="${cd.end}" data-paused="${cd.paused ? 1 : 0}">${formatHMS(left)}</span>`
          : `<span>${esc(formatDuration(left))}</span>`;
        const bar =
          opt("countdown") && p !== null
            ? `<span class="bar"><span class="cd-bar" data-end="${cd.end}" data-total="${cd.total}" style="width:${(p * 100).toFixed(1)}%"></span></span>`
            : "";
        const done = opt("show_done_at") ? ` · ${esc(t(hass, "done_at"))} ${esc(formatClock(hass, new Date(cd.end)))}` : "";
        pills.push(`<span class="pill time"><ha-icon icon="mdi:timer-outline"></ha-icon>${digits}${done}${bar}</span>`);
      }
    }

    if (opt("show_temperature")) {
      const tid = dc.temperature_entity || findTemperatureEntity(hass, app);
      const ts = tid && hass.states[tid];
      if (ts && !isEmptyState(ts.state)) {
        pills.push(`<span class="pill temp"><ha-icon icon="mdi:thermometer"></ha-icon>${esc(formatState(hass, ts))}</span>`);
      }
    }

    const notes = opt("show_errors") ? applianceNotes(hass, app, device, false) : [];
    if (notes.some((n) => n.level !== "info") || stateClass === "alarm") active = true;

    if (!active && opt("show_when") !== "always") return null;
    return { name, icon, stateClass, tap: app.state || app.connectivity, pills, notes };
  }

  _render() {
    const hass = this._hass;
    const conf = this._config;
    if (!hass || !conf) return;
    const items = this._deviceConfigs()
      .map((dc) => this._itemFor(dc))
      .filter(Boolean);
    this._rows = items.length;
    this._setVisible(items.length > 0 || !!(this._editMode || this._preview));

    const list = items.length
      ? `<div class="list">${items
          .map(
            (it) => `
          <div class="item s-${it.stateClass}" data-more-info="${esc(it.tap || "")}">
            ${conf.show_icon ? `<ha-icon class="dev" icon="${esc(it.icon)}"></ha-icon>` : ""}
            ${conf.show_name ? `<span class="name">${esc(it.name)}</span>` : ""}
            ${it.pills.join("")}
            ${renderNotes(it.notes)}
          </div>`
          )
          .join("")}</div>`
      : `<div class="empty">${esc(t(hass, "mini_none"))}</div>`;

    this.shadowRoot.innerHTML = `<style>${MINI_STYLE}</style>
      <ha-card>${conf.title ? `<div class="header">${esc(conf.title)}</div>` : ""}${list}</ha-card>`;
    this._postRender();
  }
}

class EluxMiniCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    await loadHaForm();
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
    const c = { ...MINI_DEFAULTS, ...(this._config || {}) };
    return {
      title: c.title ?? "",
      devices: (c.devices || []).map((d) => (typeof d === "string" ? d : d.device_id)),
      show_when: c.show_when,
      show_state: c.show_state,
      show_time_to_end: c.show_time_to_end,
      countdown: c.countdown,
      show_done_at: c.show_done_at,
      show_temperature: c.show_temperature,
      show_errors: c.show_errors,
      show_offline: c.show_offline,
      show_name: c.show_name,
      show_icon: c.show_icon,
      hide_states: c.hide_states,
    };
  }

  _build() {
    if (!this._hass || !this._config || this._form) return;
    const hass = this._hass;
    const L = (k) => t(hass, k);
    const states = ["OFF", "IDLE", "STOPPED", "READY_TO_START", "DELAYED_START", "PAUSED", "END_OF_CYCLE"];
    const form = makeForm(
      hass,
      this._data(),
      [
        { name: "title", selector: { text: {} } },
        {
          name: "devices",
          selector: { device: { multiple: true, filter: INTEGRATIONS.map((integration) => ({ integration })) } },
        },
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
            bool("show_state"),
            bool("show_time_to_end"),
            bool("countdown"),
            bool("show_done_at"),
            bool("show_temperature"),
            bool("show_errors"),
            bool("show_offline"),
            bool("show_name"),
            bool("show_icon"),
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
      ],
      {
        title: L("editor_title"),
        devices: L("editor_mini_devices"),
        show_when: L("editor_show_when"),
        show_state: L("editor_show_state"),
        show_time_to_end: L("editor_show_time"),
        countdown: L("editor_countdown"),
        show_done_at: L("editor_show_done_at"),
        show_temperature: L("editor_show_temperature"),
        show_errors: L("editor_show_errors"),
        show_offline: L("editor_show_offline"),
        show_name: L("editor_show_name"),
        show_icon: L("editor_show_icon"),
        hide_states: L("editor_hide_states"),
      },
      (v) => {
        const next = { ...this._config, ...v };
        if (!v.title) delete next.title;
        // Keep per-device objects (name, icon, temperature_entity) that were set in YAML.
        const old = Object.fromEntries(
          (this._config.devices || []).filter((d) => typeof d === "object").map((d) => [d.device_id, d])
        );
        next.devices = (v.devices || []).map((id) => old[id] || id);
        if (!next.devices.length) delete next.devices;
        this._config = next;
        fireEvent(this, "config-changed", { config: next });
      }
    );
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
