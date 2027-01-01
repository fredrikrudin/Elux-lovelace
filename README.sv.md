# Elux Card

🇬🇧 [English](README.md) · 🇸🇪 **Svenska**

Lovelace-kort för Home Assistant som visar status för apparater från Electrolux, AEG, Frigidaire och andra
märken inom Electrolux-koncernen. Korten fungerar med båda integrationerna:

- den **officiella Electrolux-integrationen** i Home Assistant 2026.12 och senare (domän `electrolux`)
- **Electrolux Custom**, [ha-electrolux](https://github.com/TTLucian/ha-electrolux) av TTLucian (domän `electrolux_custom`, tidigare `electrolux`)

<p>
  <img src="images/main-light.png" alt="Elux Card, ljust tema" width="400">
  <img src="images/main-dark.png" alt="Elux Card, mörkt tema" width="400">
</p>

*Skärmbilderna visar exempeldata.*

- **Nedräkning:** medan ett program körs fylls en ring runt apparatikonen, och återstående tid räknas ner
  sekund för sekund tillsammans med sluttiden. När apparaten är pausad blinkar tiden.
- **Logik:** kortet vet hur en apparat ska bete sig. Det varnar om luckan är öppen medan ett program körs,
  ber dig stänga luckan vid fördröjd start, märker när anslutningen tappas under ett program och säger till
  när tvätten är klar. När diskmaskinen öppnar luckan i slutet av programmet för att vädra ut ångan, visas
  det som vädring och inte som ett fel. Fel från apparaten (t.ex. *salt saknas*) visas också.
- **Användningshistogram:** drifttimmar (eller antal körningar) per dag de senaste 7 dagarna, från Home Assistants historik.
- **Prydlig layout:** alla ikoner står i en kolumn, entiteterna kommer i logisk ordning (program, fas,
  lucka, temperatur …) och entiteter som redan visas överst (status, anslutning, återstående tid) döljs.
- **Offline:** apparaten visas med en offline-ikon, en röd etikett *Offline* och när den senast var online. Entiteterna döljs, eftersom deras värden inte går att kontrollera när apparaten är offline.
- **Du väljer vad som visas:** välj apparater och entiteter för var och en i den visuella editorn.

> **Version 1.3.1.** Kortet är hittills bara testat med en **diskmaskin**. Andra apparattyper
> (tvätt, tork, ugn, AC, kyl, luftrenare, robotdammsugare …) bör fungera men är otestade.
> Skapa gärna ett issue om något ser fel ut för din apparat.

Kortet finns på engelska, svenska, tyska, franska, spanska, nederländska, norska, danska, finska
och polska, och följer språket som är inställt i Home Assistant (andra språk visas på engelska).

## Krav

- Home Assistant 2024.1 eller senare
- Den officiella **Electrolux**-integrationen (HA 2026.12+) eller **Electrolux Custom**
  ([ha-electrolux](https://github.com/TTLucian/ha-electrolux)), med minst en apparat

> **Nedräkning med den officiella integrationen:** dess entiteter *Återstående tid* (Time left) och
> *Slutar* (End at) är **avaktiverade från början**. Aktivera en av dem (Inställningar → Enheter och tjänster →
> Electrolux → din apparat → entiteter) för att få nedräkningen. Kortets editor påminner dig om ingen sådan entitet hittas.

## Installation

**HACS / Marketplace:** ⋮ → *Custom repositories* → lägg till `https://github.com/fredrikrudin/Elux-lovelace`
med typen **Dashboard**, installera **Elux Card** och ladda om webbläsaren.

**Manuellt:** kopiera `dist/elux-card.js` till `<config>/www/` och lägg till `/local/elux-card.js`
som *JavaScript-modul* under **Inställningar → Instrumentpaneler → ⋮ → Resurser**.

## Användning

Filen innehåller två kort: **Elux Card** och **Elux Mini Status Card**. Redigera en instrumentpanel →
**Lägg till kort** → sök efter **Elux**. I editorn för Elux Card kan du välja apparater och deras ordning,
ge dem eget namn och egen ikon, välja entiteter att övervaka (med förslag som läggs till med ett klick) och
slå av eller på nedräkning, varningar, histogram, logisk ordning, kompakt layout med mera. Alla YAML-alternativ
beskrivs i den [engelska README-filen](README.md#options).

```yaml
type: custom:elux-card
title: Electrolux
devices:
  - device_id: 0123456789abcdef0123456789abcdef
    name: Diskmaskin
    entities:
      - select.diskmaskin_program
      - binary_sensor.diskmaskin_door_state
    histogram_days: 14
```

### Logik

| Situation | Visas som |
| --- | --- |
| Luckan öppen medan ett program körs | Fel, raden för luckan i rött |
| Luckan öppen vid fördröjd start | Varning: stäng luckan för att starta |
| Anslutningen tappas medan ett program körs | Varning |
| Diskmaskinens lucka öppnad i slutet av ett program, inom 20 minuter från att programmet blev klart (visas i upp till 6 timmar) | Tips: luckan öppnad för torkning, raden för luckan i blått. En lucka som du öppnar själv senare räknas inte |
| Tvätt-, tork- eller diskmaskin klar och luckan fortfarande stängd | Tips: klar – dags att tömma |
| Fel och larm från apparaten | Fel |

Apparattypen (för ikonen och logiken) hämtas från modellen i Electrolux Custom. I den officiella integrationen
hämtas den från apparatens entiteter eller från namnet (t.ex. *Diskmaskin*). Sätt `icon` på apparaten om gissningen blir fel.

Histogrammet läser statusentitetens historik via Home Assistants historik-API. Varje programstart räknas som
en körning och drifttiden summeras per dag. Det går bara så långt tillbaka som recordern sparar data (10 dagar som standard).

## Minikort för status

`custom:elux-mini-card` är ett kompakt kort som **bara visar apparater där något pågår** (kör, pausad, klar,
torkar, fel …), en rad per apparat. När alla apparater är avstängda eller inaktiva döljer sig kortet. När du
redigerar instrumentpanelen syns det ändå, med texten "Inga aktiva apparater".

<p>
  <img src="images/mini-light.png" alt="Elux Mini Status Card, ljust tema" width="400">
  <img src="images/mini-dark.png" alt="Elux Mini Status Card, mörkt tema" width="400">
</p>

Du väljer vad varje rad visar: status, återstående tid (en nedräkning med en liten förloppsindikator, med eller
utan sluttid), temperatur, samt fel och varningar från samma logik som i huvudkortet. Alla inställningar finns i
editorn och beskrivs i den [engelska README-filen](README.md#mini-status-card).

```yaml
type: custom:elux-mini-card
show_time_to_end: true
show_done_at: true
show_temperature: true
show_errors: true
```

## Ändringslogg

Se [CHANGELOG.sv.md](CHANGELOG.sv.md).

## Tack

Stort tack till [TTLucian](https://github.com/TTLucian) för integrationen
[ha-electrolux](https://github.com/TTLucian/ha-electrolux) (Electrolux Custom). Kortet byggdes från början på
den, och utan den skulle det inte finnas. Ge gärna projektet en stjärna och stöd det. Tack också till
Home Assistant-teamet för den officiella Electrolux-integrationen.

## Ansvarsfriskrivning

Projektet är fristående och är **inte knutet till, godkänt av eller sponsrat av Electrolux**
(eller AEG, Frigidaire eller andra varumärken inom Electrolux-koncernen), och inte heller av
ha-electrolux-projektet eller Home Assistant. Varumärkena används bara för att beskriva vilka apparater
kortet fungerar med. Alla varumärken tillhör sina respektive ägare.

## Licens

[CC BY-NC 4.0](LICENSE) © Fredrik Rudin. Koden är skriven med hjälp av Claude AI (Anthropic).
