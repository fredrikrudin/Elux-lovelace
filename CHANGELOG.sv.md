# Ändringslogg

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
