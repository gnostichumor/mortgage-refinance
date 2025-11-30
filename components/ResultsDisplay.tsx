"use client";

import { CalculationResults, AnalysisInputs } from "@/lib/calculations";

interface Props {
  results: CalculationResults;
  inputs: AnalysisInputs;
  onReset: () => void;
}

export function ResultsDisplay({ results, inputs, onReset }: Props) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(3)}%`;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Analysis Results
        </h2>
        <p className="text-gray-600">
          Based on your inputs, here's the complete analysis
        </p>
      </div>

      <div
        className={`p-6 rounded-lg border-2 ${
          results.shouldRefinance
            ? "bg-green-50 border-green-400"
            : "bg-red-50 border-red-400"
        }`}
      >
        <h3 className="text-2xl font-bold mb-3">
          {results.shouldRefinance ? "✓ Refinance Recommended" : "✗ Stay with Current Loan"}
        </h3>
        <div className="space-y-2">
          {results.recommendations.map((rec, index) => (
            <p key={index} className="text-sm">
              {rec}
            </p>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Monthly Payments
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Current Payment</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(results.currentMonthlyPayment)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">New Payment</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(results.newMonthlyPayment)}
              </p>
            </div>
            <div className="border-t pt-3">
              <p className="text-sm text-gray-600">Monthly Savings</p>
              <p
                className={`text-2xl font-bold ${
                  results.monthlyPaymentSavings > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {formatCurrency(Math.abs(results.monthlyPaymentSavings))}
                {results.monthlyPaymentSavings < 0 && " increase"}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Key Metrics
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Break-Even Point</p>
              <p className="text-2xl font-bold text-gray-900">
                {results.breakEvenMonths === Infinity
                  ? "Never"
                  : `${results.breakEvenMonths.toFixed(1)} months`}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Net Present Value</p>
              <p
                className={`text-2xl font-bold ${
                  results.npv > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(results.npv)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Effective Rate Reduction</p>
              <p
                className={`text-2xl font-bold ${
                  results.effectiveRateReduction > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {formatPercent(results.effectiveRateReduction)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Total Cost Analysis Over {(inputs.plannedMonthsInHome / 12).toFixed(1)}{" "}
          Years
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Current Scenario Total Cost
            </p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.totalCostCurrentScenario)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Monthly payments over your planned horizon
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Refinance Scenario Total Cost
            </p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.totalCostRefinanceScenario)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Closing costs + new monthly payments
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Net Savings</p>
            <p
              className={`text-xl font-bold ${
                results.totalSavingsOverHorizon > 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {formatCurrency(Math.abs(results.totalSavingsOverHorizon))}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {results.totalSavingsOverHorizon > 0 ? "Savings" : "Additional cost"}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Interest Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Remaining Interest on Current Loan
            </p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.currentRemainingInterest)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Over {inputs.currentLoan.remainingTermMonths} months remaining
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">
              Total Interest on New Loan
            </p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(results.newTotalInterest)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Over {inputs.newLoan.newTermMonths} months of new loan
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Opportunity Cost Analysis
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Closing Costs:</span>
            <span className="font-semibold">
              {formatCurrency(inputs.newLoan.closingCosts)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">
              If Invested at {inputs.opportunityCostRate}% for{" "}
              {(inputs.plannedMonthsInHome / 12).toFixed(1)} years:
            </span>
            <span className="font-semibold">
              {formatCurrency(
                inputs.newLoan.closingCosts + results.opportunityCost
              )}
            </span>
          </div>
          <div className="flex justify-between border-t pt-2">
            <span className="text-gray-600">Opportunity Cost:</span>
            <span className="font-semibold text-orange-600">
              {formatCurrency(results.opportunityCost)}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            This represents what you'd earn if you invested the closing costs
            instead of refinancing
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Input Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Current Loan</h4>
            <p>Principal: {formatCurrency(inputs.currentLoan.remainingPrincipal)}</p>
            <p>Rate: {formatPercent(inputs.currentLoan.currentRate)}</p>
            <p>Remaining: {inputs.currentLoan.remainingTermMonths} months</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">New Loan</h4>
            <p>Rate: {formatPercent(inputs.newLoan.newRate)}</p>
            <p>Term: {inputs.newLoan.newTermMonths} months</p>
            <p>Closing Costs: {formatCurrency(inputs.newLoan.closingCosts)}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
        >
          Start New Analysis
        </button>
      </div>
    </div>
  );
}
