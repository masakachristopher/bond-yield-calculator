# Bond Yield Mobile

React Native app for bond yield calculations.

## Screenshots
#### 1. USD currency calculation simulation
<p align="center">
  <img src="../media/screenshots/form-semi-annual.png" width="250" alt="Bond form with semi-annual results" />
  &nbsp;&nbsp;
  <img src="../media/screenshots/results-annual.png" width="250" alt="Results with annual cash flow" />
  &nbsp;&nbsp;
  <img src="../media/screenshots/cash-flow-table.png" width="250" alt="Cash flow schedule table" />
</p>

#### 2. Tanzania Samia bond calculation simulation (TZS currency)
<p align="center">
  <img src="../media/screenshots/form-semi-annual-tzs.png" width="200" alt="Bond form with semi-annual results in TZS" />
  &nbsp;&nbsp;
  <img src="../media/screenshots/results-and-cash-flow-semi-annual-tzs.png" width="200" alt="Results with semi-annual cash flow in TZS" />
  &nbsp;&nbsp;
  <img src="../media/screenshots/form-and-results-annual-tzs.png" width="200" alt="Results with annual cash flow in TZS" />
  &nbsp;&nbsp;
  <img src="../media/screenshots/results-and-cash-flow-annual-tzs.png" width="200" alt="Results and cash flow schedule table in TZS" />
</p>

## Demo

[![Watch Demo](../media/video/video-demo-thumbnail.png)](../media/video/video-demo.mp4)

## Setup

```bash
npm install
cd ios && pod install && cd ..
```

## Scripts

```bash
npm run start     # Start Metro bundler
npm run ios       # Run on iOS simulator
npm run android   # Run on Android emulator
```

I prefer using React Native CLI directly:

```bash
npx react-native start         # Start Metro bundler
npx react-native run-ios       # Run on iOS simulator
npx react-native run-android   # Run on Android emulator
```

## Configuration

### API (`src/constants/api.ts`)

```typescript
API_BASE_URL = 'http://localhost:3000'
```

### Currency (`src/constants/currency.ts`)

```typescript
DEFAULT_CURRENCY  = 'TZS' //  USD, EUR, AED, YEN and more
CURRENCY_SYMBOL   = 'TSh' //  $, €, ¥ and more
CURRENCY_DECIMALS = 2
```

### Bond Defaults (`src/constants/bond.ts`)

```typescript
DEFAULT_BOND_VALUES = {
  faceValue: '1000',
  couponRate: '5',
  marketPrice: '985',
  yearsToMaturity: '10',
  couponFrequency: 'semi-annual',
}
```

### Coupon Frequency Toggle

Set `ENABLE_EXTENDED_FREQUENCIES` in `src/constants/bond.ts`:

- `false` — Annual, Semi-Annual
- `true` — Annual, Semi-Annual, Quarterly