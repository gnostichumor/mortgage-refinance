export interface CurrentLoanData {
  remainingPrincipal: number;
  currentRate: number;
  remainingTermMonths: number;
  currentMonthlyPayment: number;
}

export interface NewLoanData {
  newRate: number;
  newTermMonths: number;
  closingCosts: number;
  points: number;
}

export interface AnalysisInputs {
  currentLoan: CurrentLoanData;
  newLoan: NewLoanData;
  plannedMonthsInHome: number;
  discountRate: number;
  opportunityCostRate: number;
}

export interface CalculationResults {
  currentMonthlyPayment: number;
  newMonthlyPayment: number;
  monthlyPaymentSavings: number;
  currentRemainingInterest: number;
  newTotalInterest: number;
  breakEvenMonths: number;
  npv: number;
  totalCostCurrentScenario: number;
  totalCostRefinanceScenario: number;
  totalSavingsOverHorizon: number;
  effectiveRateReduction: number;
  opportunityCost: number;
  shouldRefinance: boolean;
  recommendations: string[];
}

/**
 * Calculate monthly mortgage payment using the standard formula:
 * M = P × [r(1+r)^n] / [(1+r)^n - 1]
 */
export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  months: number
): number {
  if (annualRate === 0) {
    return principal / months;
  }

  const monthlyRate = annualRate / 100 / 12;
  const numerator = monthlyRate * Math.pow(1 + monthlyRate, months);
  const denominator = Math.pow(1 + monthlyRate, months) - 1;

  return principal * (numerator / denominator);
}

/**
 * Calculate remaining interest on current loan
 */
export function calculateRemainingInterest(
  monthlyPayment: number,
  remainingMonths: number,
  principal: number
): number {
  return (monthlyPayment * remainingMonths) - principal;
}

/**
 * Calculate total interest on new loan
 */
export function calculateTotalInterest(
  monthlyPayment: number,
  termMonths: number,
  principal: number
): number {
  return (monthlyPayment * termMonths) - principal;
}

/**
 * Calculate break-even point in months
 */
export function calculateBreakEven(
  closingCosts: number,
  monthlySavings: number
): number {
  if (monthlySavings <= 0) {
    return Infinity;
  }
  return closingCosts / monthlySavings;
}

/**
 * Calculate Net Present Value (NPV)
 * NPV = Σ[Cash flow / (1 + discount rate)^t]
 */
export function calculateNPV(
  closingCosts: number,
  monthlySavings: number,
  months: number,
  annualDiscountRate: number
): number {
  const monthlyDiscountRate = annualDiscountRate / 100 / 12;

  let npv = -closingCosts;

  for (let t = 1; t <= months; t++) {
    npv += monthlySavings / Math.pow(1 + monthlyDiscountRate, t);
  }

  return npv;
}

/**
 * Calculate total cost over planned horizon
 */
export function calculateTotalCostOverHorizon(
  monthlyPayment: number,
  months: number,
  upfrontCosts: number = 0
): number {
  return (monthlyPayment * months) + upfrontCosts;
}

/**
 * Calculate opportunity cost of closing costs
 */
export function calculateOpportunityCost(
  closingCosts: number,
  months: number,
  annualReturnRate: number
): number {
  const monthlyRate = annualReturnRate / 100 / 12;

  // Future value of closing costs if invested instead
  const futureValue = closingCosts * Math.pow(1 + monthlyRate, months);

  return futureValue - closingCosts;
}

/**
 * Calculate effective rate reduction accounting for closing costs
 * True rate benefit = (Old rate - New rate) - (Closing costs ÷ Loan amount) × (12 ÷ Planned months)
 */
export function calculateEffectiveRateReduction(
  oldRate: number,
  newRate: number,
  closingCosts: number,
  loanAmount: number,
  plannedMonths: number
): number {
  const rawRateReduction = oldRate - newRate;
  const closingCostAdjustment = (closingCosts / loanAmount) * (12 / plannedMonths) * 100;

  return rawRateReduction - closingCostAdjustment;
}

/**
 * Main analysis function that performs all calculations
 */
export function analyzeRefinance(inputs: AnalysisInputs): CalculationResults {
  const { currentLoan, newLoan, plannedMonthsInHome, discountRate, opportunityCostRate } = inputs;

  // Calculate monthly payments
  const currentMonthlyPayment = currentLoan.currentMonthlyPayment;
  const newMonthlyPayment = calculateMonthlyPayment(
    currentLoan.remainingPrincipal,
    newLoan.newRate,
    newLoan.newTermMonths
  );

  const monthlyPaymentSavings = currentMonthlyPayment - newMonthlyPayment;

  // Calculate interest amounts
  const currentRemainingInterest = calculateRemainingInterest(
    currentMonthlyPayment,
    currentLoan.remainingTermMonths,
    currentLoan.remainingPrincipal
  );

  const newTotalInterest = calculateTotalInterest(
    newMonthlyPayment,
    newLoan.newTermMonths,
    currentLoan.remainingPrincipal
  );

  // Calculate break-even
  const breakEvenMonths = calculateBreakEven(
    newLoan.closingCosts,
    monthlyPaymentSavings
  );

  // Calculate NPV
  const npv = calculateNPV(
    newLoan.closingCosts,
    monthlyPaymentSavings,
    plannedMonthsInHome,
    discountRate
  );

  // Calculate total costs over planned horizon
  const monthsToCalculate = Math.min(plannedMonthsInHome, currentLoan.remainingTermMonths);
  const totalCostCurrentScenario = calculateTotalCostOverHorizon(
    currentMonthlyPayment,
    monthsToCalculate
  );

  const totalCostRefinanceScenario = calculateTotalCostOverHorizon(
    newMonthlyPayment,
    plannedMonthsInHome,
    newLoan.closingCosts
  );

  const totalSavingsOverHorizon = totalCostCurrentScenario - totalCostRefinanceScenario;

  // Calculate opportunity cost
  const opportunityCost = calculateOpportunityCost(
    newLoan.closingCosts,
    plannedMonthsInHome,
    opportunityCostRate
  );

  // Calculate effective rate reduction
  const effectiveRateReduction = calculateEffectiveRateReduction(
    currentLoan.currentRate,
    newLoan.newRate,
    newLoan.closingCosts,
    currentLoan.remainingPrincipal,
    plannedMonthsInHome
  );

  // Generate recommendations
  const recommendations: string[] = [];

  const shouldRefinance = npv > 0 &&
                          breakEvenMonths < (plannedMonthsInHome / 2) &&
                          totalSavingsOverHorizon > 0;

  if (shouldRefinance) {
    recommendations.push("✓ Refinancing appears to be beneficial based on your inputs");
  } else {
    recommendations.push("✗ Refinancing may not be optimal based on your inputs");
  }

  if (npv > 0) {
    recommendations.push(`✓ Positive NPV of $${npv.toFixed(2)} indicates good value`);
  } else {
    recommendations.push(`✗ Negative NPV of $${npv.toFixed(2)} suggests staying with current loan`);
  }

  if (breakEvenMonths < (plannedMonthsInHome / 2)) {
    recommendations.push(`✓ Break-even of ${breakEvenMonths.toFixed(1)} months is less than half your planned time`);
  } else if (breakEvenMonths !== Infinity) {
    recommendations.push(`⚠ Break-even of ${breakEvenMonths.toFixed(1)} months may be too long`);
  }

  if (monthlyPaymentSavings > 0) {
    recommendations.push(`✓ Monthly payment savings of $${monthlyPaymentSavings.toFixed(2)} improves cash flow`);
  } else {
    recommendations.push(`⚠ Monthly payment will increase by $${Math.abs(monthlyPaymentSavings).toFixed(2)}`);
  }

  if (effectiveRateReduction > 0) {
    recommendations.push(`✓ Effective rate reduction of ${effectiveRateReduction.toFixed(3)}% after costs`);
  } else {
    recommendations.push(`✗ Effective rate reduction is negative (${effectiveRateReduction.toFixed(3)}%) after accounting for costs`);
  }

  // Consider opportunity cost
  if (opportunityCost > Math.abs(npv) && npv > 0) {
    recommendations.push(`⚠ Opportunity cost of $${opportunityCost.toFixed(2)} is significant - consider if you could earn better returns investing the closing costs`);
  }

  return {
    currentMonthlyPayment,
    newMonthlyPayment,
    monthlyPaymentSavings,
    currentRemainingInterest,
    newTotalInterest,
    breakEvenMonths,
    npv,
    totalCostCurrentScenario,
    totalCostRefinanceScenario,
    totalSavingsOverHorizon,
    effectiveRateReduction,
    opportunityCost,
    shouldRefinance,
    recommendations,
  };
}
