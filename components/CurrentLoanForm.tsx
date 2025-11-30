"use client";

import { CurrentLoanData } from "@/lib/calculations";

interface Props {
  data: CurrentLoanData;
  onUpdate: (data: Partial<CurrentLoanData>) => void;
  onNext: () => void;
}

export function CurrentLoanForm({ data, onUpdate, onNext }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const isValid =
    data.remainingPrincipal > 0 &&
    data.currentRate > 0 &&
    data.remainingTermMonths > 0 &&
    data.currentMonthlyPayment > 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Step 1: Current Loan Information
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Remaining Principal Balance ($)
        </label>
        <input
          type="number"
          step="0.01"
          value={data.remainingPrincipal || ""}
          onChange={(e) =>
            onUpdate({ remainingPrincipal: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 250000"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          The amount you still owe on your current mortgage
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Current Interest Rate (%)
        </label>
        <input
          type="number"
          step="0.001"
          value={data.currentRate || ""}
          onChange={(e) =>
            onUpdate({ currentRate: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 4.5"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Your current annual interest rate
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Remaining Term (months)
        </label>
        <input
          type="number"
          value={data.remainingTermMonths || ""}
          onChange={(e) =>
            onUpdate({ remainingTermMonths: parseInt(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 300"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Number of months left on your current loan (e.g., 300 for 25 years)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Current Monthly Payment ($)
        </label>
        <input
          type="number"
          step="0.01"
          value={data.currentMonthlyPayment || ""}
          onChange={(e) =>
            onUpdate({ currentMonthlyPayment: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 1266.71"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Principal & Interest only (excluding escrow/taxes/insurance)
        </p>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!isValid}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          Next
        </button>
      </div>
    </form>
  );
}
