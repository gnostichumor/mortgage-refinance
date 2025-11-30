"use client";

import { useState } from "react";
import { analyzeRefinance, AnalysisInputs, CalculationResults } from "@/lib/calculations";
import { CurrentLoanForm } from "./CurrentLoanForm";
import { NewLoanForm } from "./NewLoanForm";
import { AdditionalInputsForm } from "./AdditionalInputsForm";
import { ResultsDisplay } from "./ResultsDisplay";

export function RefinanceCalculator() {
  const [step, setStep] = useState(1);
  const [results, setResults] = useState<CalculationResults | null>(null);

  const [formData, setFormData] = useState<AnalysisInputs>({
    currentLoan: {
      remainingPrincipal: 0,
      currentRate: 0,
      remainingTermMonths: 0,
      currentMonthlyPayment: 0,
    },
    newLoan: {
      newRate: 0,
      newTermMonths: 0,
      closingCosts: 0,
      points: 0,
    },
    plannedMonthsInHome: 0,
    discountRate: 0,
    opportunityCostRate: 0,
  });

  const updateFormData = (section: keyof AnalysisInputs, data: any) => {
    setFormData((prev) => {
      if (section === "currentLoan" || section === "newLoan") {
        return {
          ...prev,
          [section]: { ...prev[section], ...data },
        };
      }
      return {
        ...prev,
        ...data,
      };
    });
  };

  const handleCalculate = () => {
    const calculationResults = analyzeRefinance(formData);
    setResults(calculationResults);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setResults(null);
    setFormData({
      currentLoan: {
        remainingPrincipal: 0,
        currentRate: 0,
        remainingTermMonths: 0,
        currentMonthlyPayment: 0,
      },
      newLoan: {
        newRate: 0,
        newTermMonths: 0,
        closingCosts: 0,
        points: 0,
      },
      plannedMonthsInHome: 0,
      discountRate: 0,
      opportunityCostRate: 0,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Mortgage Refinance Calculator
          </h1>
          <p className="text-gray-600 mb-8">
            Mathematically rigorous evaluation of your refinancing options
          </p>

          {step !== 4 && (
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((stepNum) => (
                  <div key={stepNum} className="flex items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step >= stepNum
                          ? "bg-indigo-600 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {stepNum}
                    </div>
                    {stepNum < 3 && (
                      <div
                        className={`flex-1 h-1 mx-2 ${
                          step > stepNum ? "bg-indigo-600" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-sm text-gray-600">Current Loan</span>
                <span className="text-sm text-gray-600">New Loan</span>
                <span className="text-sm text-gray-600">Analysis</span>
              </div>
            </div>
          )}

          {step === 1 && (
            <CurrentLoanForm
              data={formData.currentLoan}
              onUpdate={(data) => updateFormData("currentLoan", data)}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <NewLoanForm
              data={formData.newLoan}
              onUpdate={(data) => updateFormData("newLoan", data)}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}

          {step === 3 && (
            <AdditionalInputsForm
              plannedMonthsInHome={formData.plannedMonthsInHome}
              discountRate={formData.discountRate}
              opportunityCostRate={formData.opportunityCostRate}
              onUpdate={(data) => setFormData((prev) => ({ ...prev, ...data }))}
              onCalculate={handleCalculate}
              onBack={() => setStep(2)}
            />
          )}

          {step === 4 && results && (
            <ResultsDisplay
              results={results}
              inputs={formData}
              onReset={handleReset}
            />
          )}
        </div>

        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This calculator provides mathematical
            analysis based on your inputs. It is not financial advice. Your
            specific situation may have unique factors worth discussing with a
            mortgage professional.
          </p>
        </div>
      </div>
    </div>
  );
}
