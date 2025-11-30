# Mortgage Refinance Calculator

A mathematically rigorous Next.js application for evaluating mortgage refinancing decisions.

## Features

This calculator implements a comprehensive 9-step analysis process:

1. **Current Loan Information** - Gather remaining principal, rate, term, and payment
2. **New Loan Details** - Collect proposed rate, term, closing costs, and points
3. **Monthly Payment Calculation** - Using the standard mortgage formula
4. **Total Interest Analysis** - Compare interest paid in both scenarios
5. **Break-Even Point** - Calculate how long until you recover closing costs
6. **Net Present Value (NPV)** - Time-value-of-money analysis
7. **Total Cost Over Horizon** - Compare costs over your planned timeframe
8. **Opportunity Cost** - Consider alternative uses for closing costs
9. **Effective Rate Reduction** - True rate benefit after annualizing closing costs

## Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## How to Use

1. **Step 1: Current Loan**
   - Enter your remaining principal balance
   - Input your current interest rate (annual %)
   - Specify remaining term in months
   - Enter your current monthly P&I payment

2. **Step 2: New Loan**
   - Enter the proposed new interest rate
   - Specify the new loan term in months
   - Input total closing costs
   - Optionally add points being considered

3. **Step 3: Analysis Parameters**
   - Set your planned time in the home (months)
   - Choose a discount rate for NPV (typically your mortgage rate or investment return)
   - Set opportunity cost rate (expected return if investing closing costs)

4. **Results**
   - View comprehensive analysis with all calculations
   - See clear recommendation based on mathematical analysis
   - Review detailed breakdowns of costs, savings, and trade-offs

## Key Calculations

### Monthly Payment Formula
```
M = P × [r(1+r)^n] / [(1+r)^n - 1]
```
Where:
- M = monthly payment
- P = principal
- r = monthly interest rate
- n = number of payments

### Break-Even Point
```
Break-even months = Total closing costs ÷ Monthly payment savings
```

### Net Present Value (NPV)
```
NPV = Σ[Cash flow / (1 + discount rate)^t]
```

### Effective Rate Reduction
```
True rate benefit = (Old rate - New rate) - (Closing costs ÷ Loan amount) × (12 ÷ Planned months)
```

## Decision Criteria

The calculator recommends refinancing when:
- NPV is positive
- Break-even point is less than half your planned time in home
- Total cost over your horizon is lower
- You can recover closing costs before moving/refinancing again

## Technology Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **React Hooks** - Modern state management

## Project Structure

```
mortgage-refinance-calculator/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── RefinanceCalculator.tsx    # Main calculator component
│   ├── CurrentLoanForm.tsx        # Step 1 form
│   ├── NewLoanForm.tsx            # Step 2 form
│   ├── AdditionalInputsForm.tsx   # Step 3 form
│   └── ResultsDisplay.tsx         # Results component
├── lib/
│   └── calculations.ts     # All calculation logic
└── package.json
```

## Disclaimer

This calculator provides mathematical analysis based on your inputs. It is not financial advice. Your specific situation may have unique factors (PMI, tax implications, etc.) worth discussing with a mortgage professional.

## License

MIT
