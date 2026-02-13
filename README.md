# FGF Foods — Red Flag Field Inspection Dashboard

An interactive React dashboard for visualizing field inspection red flag data from the Locke Plant (January 2026).

## Prerequisites

- **Node.js** v16 or later — [Download here](https://nodejs.org/)

## Quick Start

```bash
# 1. Navigate into the project folder
cd redflag-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

The dashboard will open automatically at **http://localhost:3000**.

## Dashboard Tabs

| Tab        | What it shows                                                           |
|------------|-------------------------------------------------------------------------|
| **Overview** | Daily timeline, sub-category donut, top observations, containment, reporters |
| **Zones**    | ML6 / ML7 / ML9 / ML12 summary cards, stacked area breakdown, comparisons  |
| **Risk**     | Severity distribution, risk score stats, severity × likelihood heat matrix   |

## Build for Production

```bash
npm run build
```

Output will be in the `build/` folder — ready to deploy to any static host.
