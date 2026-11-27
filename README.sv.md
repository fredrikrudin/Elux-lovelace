# Elux Card

🇬🇧 [English](README.md) · 🇸🇪 **Svenska**

Ett Lovelace-kort för Home Assistant som visar status för apparater som är anslutna via integrationen
[ha-electrolux](https://github.com/TTLucian/ha-electrolux) (Electrolux, AEG, Frigidaire m.fl.).

<p>
  <img src="images/main-light.png" alt="Elux Card, ljust tema" width="400">
  <img src="images/main-dark.png" alt="Elux Card, mörkt tema" width="400">
</p>

*Skärmbilderna visar exempeldata.*

- **Offline:** apparaten visas med en offline-ikon (standard `mdi:wifi-off`), en röd etikett *Offline* och när den senast var online.
- **Online:** apparaten visar sin aktuella status (Kör, Pausad, Redo att starta, Klar …) och en levande nedräkning av kvarvarande tid med beräknad sluttid.
- **Du väljer vad som ska övervakas:** välj apparater och vilka entiteter som ska visas för varje apparat i den visuella editorn.

> **Version 1.2.0.** Kortet är hittills bara testat med en **diskmaskin**.
> Andra apparattyper (tvätt, tork, ugn, AC, kyl, luftrenare, robotdammsugare …) bör fungera,
> eftersom kortet bara använder entiteter som alla ha-electrolux-apparater har, men de är
> otestade. Skapa gärna ett issue om något ser fel ut för din apparat.

Kortet finns på engelska, svenska, tyska, franska, spanska, nederländska, norska, danska, finska
och polska, och följer språket som är inställt i Home Assistant (andra språk visas på engelska).

## Installation

**HACS / Marketplace:** ⋮ → *Custom repositories* → lägg till `https://github.com/fredrikrudin/Elux-lovelace`
med typen **Dashboard**, installera **Elux Card** och ladda om webbläsaren.

**Manuellt:** kopiera `dist/elux-card.js` till `<config>/www/` och lägg till `/local/elux-card.js`
som *JavaScript-modul* under **Inställningar → Instrumentpaneler → ⋮ → Resurser**.

## Användning

Redigera en instrumentpanel → **Lägg till kort** → sök efter **Elux Card**. I editorn kan du
välja apparater och deras ordning, ge dem eget namn och egen ikon, och välja entiteter att övervaka
(med förslag som går att lägga till med ett klick). Alla YAML-alternativ finns beskrivna i den
[engelska README-filen](README.md#options).

```yaml
type: custom:elux-card
title: Electrolux
devices:
  - device_id: 0123456789abcdef0123456789abcdef
    name: Diskmaskin
    entities:
      - sensor.aeg_diskmaskin_cycle_phase
```

## Minikort för status

`custom:elux-mini-card` är ett kompakt kort som **bara visar apparater där något pågår** (kör, pausad, klar,
fel …), en rad per apparat. När alla apparater är avstängda eller inaktiva döljer sig kortet. När du redigerar
instrumentpanelen syns det ändå, med texten "Inga aktiva apparater".

<p>
  <img src="images/mini-light.png" alt="Elux Mini Status Card, ljust tema" width="400">
  <img src="images/mini-dark.png" alt="Elux Mini Status Card, mörkt tema" width="400">
</p>

Du väljer vad varje rad visar: status, återstående tid (med eller utan sluttid), temperatur och fel. Fel
hämtas från apparatens problem-sensorer (t.ex. *salt saknas* eller *spolglans låg* på en diskmaskin) och från
integrationens lista med larm. Alla inställningar finns i editorn och beskrivs i den
[engelska README-filen](README.md#mini-status-card).

```yaml
type: custom:elux-mini-card
show_time_to_end: true
show_done_at: true
show_temperature: true
show_errors: true
```

## Tack

Stort tack till [TTLucian](https://github.com/TTLucian) för integrationen
[ha-electrolux](https://github.com/TTLucian/ha-electrolux). Den sköter all kommunikation med Electrolux
moln, och utan den skulle det här kortet inte finnas. Ge gärna projektet en stjärna och stöd det.

## Ansvarsfriskrivning

Projektet är fristående och är **inte knutet till, godkänt av eller sponsrat av Electrolux**
(eller AEG, Frigidaire eller andra varumärken inom Electrolux-koncernen), och inte heller av
ha-electrolux-projektet. Varumärkena används bara för att beskriva vilka apparater kortet fungerar med.
Alla varumärken tillhör sina respektive ägare.

## Licens

[CC BY-NC 4.0](LICENSE) © Fredrik Rudin. Koden är skriven med hjälp av Claude AI (Anthropic).
