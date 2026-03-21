# Bond Yield Server

Fastify API server for bond yield calculations.

## Setup

```bash
npm install
cp .env.example .env
```

### Environment Variables

The server starts without `DATABASE_URL`. Bond calculations work without a database. Set it when you need database connection.

## Scripts

```bash
npm run dev            # Start dev server with hot reload
npm run build          # Compile TypeScript
npm run start          # Run compiled output
npm run docker:dev     # Start with Docker Compose
```

## API

### `POST /api/bonds/calculate`

Calculates bond yield metrics and generates a cash flow schedule.

**Request body:**

```json
{
  "faceValue": 1000,
  "annualCouponRate": 5,
  "marketPrice": 950,
  "yearsToMaturity": 10,
  "couponFrequency": "semi-annual"
}
```

- ###### **Face Value** - The amount you’ll receive when the bond matures (must be greater than 0) 
- ###### **Interest Rate (%)** - The annual interest rate the bond pays 
- ###### **Current Price** - The price you would pay to buy the bond today 
- ###### **Time Left (Years)** - Number of years remaining until maturity 
- ###### **Payout Schedule** - How often interest is paid: annually, semi-annually, or quarterly 

**Response:**

```json
{
  "currentYield": 5.2632,
  "yieldToMaturity": 5.6602,
  "totalInterestEarned": 500,
  "premiumOrDiscount": "discount",
  "premiumDiscountAmount": 50,
  "cashFlowSchedule": [
    {
      "period": 1,
      "paymentDate": "2026-09-20",
      "couponPayment": 25,
      "cumulativeInterest": 25,
      "remainingPrincipal": 1000
    }
  ]
}
```

