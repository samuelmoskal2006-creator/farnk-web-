# Aannemersbedrijf Frank van Esch — website

Statische website voor Frank van Esch, aannemer en bouwkundig inspecteur in
Moergestel (NL). Gebouwd door [Pixerwebly](https://github.com/) — Samuel.

**Nog niet gelanceerd.** Zie *Voor de lancering* onderaan.

## De site bekijken

Geen build-stap, geen dependencies. Een gewone webserver is genoeg:

```bash
python -m http.server 4173 --directory frank-van-esch
```

Daarna: <http://localhost:4173/stijl/>

De site staat in `stijl/`; de foto's staan een map hoger in `assets/`, omdat
het oude ontwerp ze deelde. Vandaar dat de server vanuit de projectmap draait
en niet vanuit `stijl/` zelf.

## Wat staat waar

| Pad | Wat |
|---|---|
| `stijl/index.html` | Home |
| `stijl/diensten.html` | Wat ik doe — Binnen / Aan / Om |
| `stijl/werk.html` | Mijn werk — eigen foto's |
| `stijl/contact.html` | Contact, kaart, belknop |
| `stijl/css/stijl.css` | Alle opmaak. Eén bestand, met tokens bovenaan |
| `stijl/js/stijl.js` | Twee dingen: de rustige beweging en het offertevenster |
| `assets/werk/` | Franks eigen werkfoto's |

Het offerteformulier zit als `<dialog>` in alle vier de pagina's. Het opent
over de pagina heen; er wordt niet genavigeerd.

## Uitgangspunten

Deze site is gebouwd voor mensen die vaak boven de zeventig zijn en meestal
op een telefoon kijken. Dat verklaart een paar keuzes die anders vreemd lijken:

- **Niets onder 16px.** Ook niet in smalle kolommen.
- **Knoppen minimaal 44px hoog**, de belknoppen 60px.
- **Beweging bepaalt nooit of iets zichtbaar is.** Faalt het script, dan staat
  de hele pagina er gewoon. Er is bovendien een vangnet-timer van 2 seconden.
- **Contrast is gemeten, niet geschat** — inclusief tekst op foto's, waar het
  witste punt van elke foto tegen het donkere scrim is doorgerekend.
- Het telefoonnummer is overal een knop, geen tekst.

Kleur, ruimte en breedte komen uit CSS-variabelen bovenin `stijl.css`. Wie de
hele site een slag groter of kleiner wil, verandert daar de schaal — niet
honderd losse regels.

## Vormgeving

De Stijl / Mondriaan: zwarte banen die gekleurde vlakken van elkaar scheiden.
Gerrit Rietveld was meubelmaker voordat hij architect werd — dezelfde weg die
Frank ging. Vandaar deze taal.

## Voor de lancering

- [ ] **KvK-nummer en btw-nummer opvragen bij Frank.** Staan nu als
      `KvK 00000000` in de voettekst van alle vier de pagina's. Op een
      Nederlandse zakelijke site hoort het KvK-nummer vermeld te staan.
- [ ] **Privacyverklaring toevoegen.** Er is een contactformulier, dus dat
      hoort erbij (AVG).
- [ ] **Formulier testen na deploy.** Het gebruikt Netlify Forms
      (`data-netlify="true"` met honeypot). Werkt pas op Netlify zelf.
- [ ] Publicatiemap op Netlify instellen als `frank-van-esch`, zodat
      `/stijl/` klopt — of de site naar de root verplaatsen.
