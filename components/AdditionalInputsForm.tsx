"use client";

interface Props {
  plannedMonthsInHome: number;
  discountRate: number;
  opportunityCostRate: number;
  onUpdate: (data: {
    plannedMonthsInHome?: number;
    discountRate?: number;
    opportunityCostRate?: number;
  }) => void;
  onCalculate: () => void;
  onBack: () => void;
}

export function AdditionalInputsForm({
  plannedMonthsInHome,
  discountRate,
  opportunityCostRate,
  onUpdate,
  onCalculate,
  onBack,
}: Props) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate();
  };

  const isValid =
    plannedMonthsInHome > 0 &&
    discountRate >= 0 &&
    opportunityCostRate >= 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        Step 3: Analysis Parameters
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Planned Time in Home (months)
        </label>
        <input
          type="number"
          value={plannedMonthsInHome || ""}
          onChange={(e) =>
            onUpdate({ plannedMonthsInHome: parseInt(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 120"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          How long do you realistically plan to stay in this home? (e.g., 120
          for 10 years)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Discount Rate (%)
        </label>
        <input
          type="number"
          step="0.01"
          value={discountRate || ""}
          onChange={(e) =>
            onUpdate({ discountRate: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 4"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Your discount rate for NPV calculations (typically your current
          mortgage rate or expected investment return)
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Opportunity Cost Rate (%)
        </label>
        <input
          type="number"
          step="0.01"
          value={opportunityCostRate || ""}
          onChange={(e) =>
            onUpdate({ opportunityCostRate: parseFloat(e.target.value) || 0 })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="e.g., 7"
          required
        />
        <p className="mt-1 text-sm text-gray-500">
          Expected annual return if you invested the closing costs instead (e.g.,
          stock market average)
        </p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
        <p className="text-sm text-blue-800">
          <strong>Tip:</strong> The discount rate helps calculate the present
          value of future savings. The opportunity cost rate helps evaluate what
          you're giving up by spending money on closing costs instead of
          investing it.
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
          Calculate Results
        </button>
      </div>
    </form>
  );
}
