# King of the Court · inschrijfpagina

Eén pagina waarop duo's zich inschrijven. De pagina staat op GitHub, de inschrijvingen komen in een Google-spreadsheet.

| Bestand | Wat het is |
|---|---|
| `index.html` | De pagina zelf. |
| `affiche.jpg` | De afbeelding bovenaan. |
| `spreadsheet-script.gs` | Het script dat in het Google-spreadsheet komt. |

## Eenmalig: het spreadsheet aansluiten

1. Maak een nieuw Google-spreadsheet, bijvoorbeeld "King of the Court inschrijvingen".
2. Kies in het menu **Extensies → Apps Script**.
3. Haal weg wat er staat, plak de hele inhoud van `spreadsheet-script.gs` erin en klik op het schijfje (opslaan).
4. Klik rechtsboven op **Implementeren → Nieuwe implementatie**.
5. Kies bij het tandwieltje **Web-app**. Zet "Uitvoeren als" op **Ik** en "Wie heeft toegang" op **Iedereen**. Klik op **Implementeren**.
6. Google vraagt één keer om toestemming: het script mag in dit spreadsheet schrijven. Sta dat toe.
7. Kopieer het adres van de web-app (het begint met `https://script.google.com/macros/s/` en eindigt op `/exec`).
8. Zet dat adres in `index.html` bij `scriptUrl`, tussen de aanhalingstekens. De roze balk "Proefversie" verdwijnt dan vanzelf.

Pas je het script later aan, kies dan **Implementeren → Implementaties beheren → potloodje → Versie: Nieuwe versie**. Het adres blijft dan hetzelfde.

## Eenmalig: de pagina online zetten

De pagina staat op **https://king-of-the-court.netlify.app/**. Dat is de link die je deelt.

Netlify haalt de pagina uit de repository `philipbrinkgit/king-of-the-court` op GitHub. Na elke push in GitHub Desktop staat de nieuwe versie binnen een minuut online; daar hoef je niets voor te doen.

GitHub Pages staat uit: het oude adres `philipbrinkgit.github.io/king-of-the-court/` werkt niet meer.

Rechtsonder op de pagina staat een balkje "Powered by Netlify". Dat hoort bij het gratis abonnement en kan alleen met een betaald abonnement uit.

## Per editie

In `index.html` pas je aan:

- `editie` (onderaan, bij Instellingen): de nieuwe datum, als `jaar-maand-dag`. De lijst begint dan vanzelf leeg; de oude inschrijvingen blijven in het spreadsheet staan.
- `agenda.ics`: de datum achter `DTSTART` en `DTEND` (en in `UID`), als `jaarmaanddag`. Dit is de afspraak achter de knop "Voeg toe aan agenda". Klopt de datum niet met `editie`, dan verschijnt de knop niet.
- De datum en tijden in de tekst, en de regel "Ook alvast voor in de agenda".
- `affiche.jpg`: de datum staat in de afbeelding, dus die vervang je door een nieuwe met dezelfde naam.

## Iemand weghalen of verbeteren

Dat doe je in het spreadsheet: verwijder de rij of pas de naam aan. De pagina toont bij de volgende keer laden wat er in het spreadsheet staat.

## Goed om te weten

- Iedereen met de link ziet de namen op de lijst.
- Er is geen inlog: iedereen kan elke naam invullen.
