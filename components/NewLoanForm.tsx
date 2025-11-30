"use client";

import { NewLoanData } from "@/lib/calculations";

interface Props {
  data: NewLoanData;
  onUpdate: (data: Partial<NewLoanData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function NewLoanForm({ data, onUpdate, onNext, onBack }: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  const isValid =
    data.newRate > 0 &&
    data.newTermMonths > 0 &&
    data.closingCosts >= 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Step 2: New Loan Details
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          New Interest Rate (%)
        </label>
        <input
          type="number"
          step="0.001"
          value={data.newRate || ""}
          onChange={(e) =>
            onUpdate({ newRate: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 3.5"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          The proposed new annual interest rate
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          New Loan Term (months)
        </label>
        <input
          type="number"
          value={data.newTermMonths || ""}
          onChange={(e) =>
            onUpdate({ newTermMonths: parseInt(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 360"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Length of the new loan (e.g., 360 for 30 years)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Total Closing Costs ($)
        </label>
        <input
          type="number"
          step="0.01"
          value={data.closingCosts || ""}
          onChange={(e) =>
            onUpdate({ closingCosts: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 5000"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          All upfront costs including fees, appraisal, title, etc.
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Points (optional)
        </label>
        <input
          type="number"
          step="0.01"
          value={data.points || ""}
          onChange={(e) =>
            onUpdate({ points: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 1"
        />
        <p className="mt-1 text-sm text-gray-500">
          Discount points you're considering buying (1 point = 1% of loan amount)
        </p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition"
        >
          Back
        </button>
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
