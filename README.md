# KorfControl

Quick and Easy Korfball Statistics

KorfControl is een web-applicatie waarmee coaches en analisten tijdens of direct na een wedstrijd eenvoudig alle schoten en acties op een korfbalveld kunnen registreren, om later statistisch inzicht te krijgen en tactische keuzes te analyseren.

## Features

- **Visueel Korfbalveld**: Interactief veld (40x20m) met twee vakken en twee korven
- **Schot Registratie**: Klik op het veld om schoten te registreren met:
  - Speler selectie
  - Type schot (afstandsschot, doorloopbal, strafworp, vrije bal, rebound, penalty)
  - Resultaat (doelpunt, gemist, geblokt, verdedigd)
- **Team & Speler Management**: Beheer teams en spelers met naam, rugnummer en geslacht
- **Live Statistieken**:
  - Team overzicht (totaal schoten, doelpunten, score percentage)
  - Speler statistieken
  - Verdeling per type schot
  - Verdeling per vak (aanval/verdediging)
- **Heatmap**: Visualiseer waar schoten worden genomen
- **Export**: Exporteer data naar CSV of JSON voor verdere analyse
- **Persistentie**: Data wordt lokaal opgeslagen in de browser

## Gebruikersflow

1. **Start**: Open de applicatie en ga naar "Teams" om een team aan te maken
2. **Spelers toevoegen**: Voeg spelers toe aan je team met naam, rugnummer en geslacht
3. **Registreren**: Ga naar "Veld" en klik op de positie waar een schot plaatsvond
4. **Details invullen**: Selecteer speler, type schot en resultaat in de popup
5. **Analyseren**: Bekijk statistieken onder "Statistieken" en exporteer indien gewenst

## Installatie

```bash
# Clone de repository
git clone <repository-url>
cd KorfControl

# Installeer dependencies
npm install

# Start development server
npm run dev

# Build voor productie
npm run build
```

## Tech Stack

- React 19
- TypeScript
- Vite
- CSS (geen externe UI libraries)

## Acceptatiecriteria

- [x] Veld wordt getoond met correcte verhoudingen (40x20m, twee vakken, twee korven)
- [x] Klik op veld registreert x/y-coordinaat
- [x] Dropdown/menu toont alle spelers van het team
- [x] Dropdown/menu bevat schottypen (afstandsschot, doorloopbal, strafworp, etc.)
- [x] Resultaat kan gekozen worden (Goal, Gemist, Geblokt, Verdedigd)
- [x] Elke registratie wordt bewaard in een event-log
- [x] Overzichtspagina toont alle events met statistieken
- [x] Export naar CSV en JSON

## Toekomstige Features

- [ ] Wedstrijd management (meerdere wedstrijden opslaan)
- [ ] Vak-wissel tracking (aanval/verdediging wissels na 2 doelpunten)
- [ ] Video-sync (koppelen van videoclip aan schot)
- [ ] Cloud synchronisatie
- [ ] Multi-user ondersteuning

## Licentie

MIT
