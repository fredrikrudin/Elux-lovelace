# Ändringslogg

## 1.3.1 – 2027-01-01

- När en apparat är offline döljs alla dess entiteter, eftersom värdena bara är det apparaten senast rapporterade. Då visas inte heller logiken för luckan (t.ex. vädring) för en apparat som är offline
- Tog bort inställningen `show_entities_when_offline`

## 1.3.0 – 2027-01-01

- Fungerar med den **officiella Electrolux-integrationen** (HA 2026.12+, domän `electrolux`) och med **Electrolux Custom** (domän `electrolux_custom`). Tidigare hittade kortet inte status, anslutning och återstående tid i den officiella integrationen, och visade därför "Online" och en allmän ikon
- Ny **nedräkning**: en förloppsring runt apparatikonen och en återstående tid som tickar varje sekund, med sluttid. Den blinkar när apparaten är pausad och använder *Slutar* (End at) eller *Återstående tid* (Time left)
- Ny **logik**: luckan öppen under körning (fel), luckan öppen vid fördröjd start, anslutningen tappad under ett program, klar – dags att tömma. En diskmaskinslucka som öppnas i slutet av programmet för att vädra visas som vädring
- Nytt **användningshistogram**: drifttimmar eller körningar per dag de senaste 3–31 dagarna, från Home Assistants historik
- **Linjerade ikoner**: allt står i en ikonkolumn. Entiteterna sorteras i logisk ordning, och entiteter som redan visas överst döljs (`sort_entities`, `hide_redundant`)
- Raden för luckan blir grön när luckan är stängd under ett program och röd när den är öppen
- Apparattypen gissas också från entiteterna och enhetens namn (t.ex. *Diskmaskin*), för ikonen och logiken
- Editorn visar ett tips när ingen entitet för *Återstående tid* eller *Slutar* hittas. I den officiella integrationen är de avaktiverade från början
- Minikortet: tickande nedräkning med en liten förloppsindikator, och samma logik
- Snabbare: korten ritas bara om när någon av deras entiteter ändras, apparatsökningar cachas, och en gemensam timer driver alla nedräkningar
- Tog bort inställningen `total_seconds` per apparat; programmets längd räknas nu ut automatiskt
- Nya texter på alla 10 språk

## 1.2.0 – 2026-11-27

- Nytt kort: **Elux Mini Status Card** (`custom:elux-mini-card`). Visar bara apparater där något pågår och döljer sig när inget händer
- I minikortet väljer du vad som visas: status, återstående tid, sluttid, temperatur och fel (problem-sensorer och larmlista), samt namn och ikon
- I minikortet väljer du vilka statusar som räknas som inaktiva och om apparater som är offline ska tas med
- Rättning: apparatikonen i huvudkortet får nu samma färg som statusen (t.ex. grön när den kör, röd när den är offline)
- README: skärmbilder av båda korten
- Rättning: numeriska värden som temperaturer behåller sin enhet i äldre versioner av Home Assistant

## 1.1.0 – 2026-11-26

- Nya språk: tyska, franska, spanska, nederländska, norska (bokmål, används även för nynorska), danska, finska och polska

## 1.0.0 – 2026-11-26

Första stabila versionen. Samma som 1.0.0-beta.1, som testades med en diskmaskin.

## 1.0.0-beta.1 – 2026-11-26

Första betan.

- Kort för apparater från integrationen ha-electrolux, som hittar apparaterna automatiskt
- Offline-detektering via anslutningssensorn, med offline-ikon och tiden då apparaten senast var online
- Apparatens status med färg för varje status; levande nedräkning av kvarvarande tid och sluttid
- Du väljer vilka entiteter som övervakas för varje apparat, med förslag som läggs till med ett klick
- Visuell editor: välj apparater och deras ordning, och ange namn och ikon för var och en
- Inställningar: kompakt layout, dölj tomma värden, visa entiteter när apparaten är offline, egen offline-ikon
- Engelska och svenska
- Endast testad med diskmaskin
- Tack till TTLucian/ha-electrolux och en friskrivning om att projektet inte är knutet till eller sponsrat av Electrolux
