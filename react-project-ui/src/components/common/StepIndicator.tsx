import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps?: number;
  stepLabels?: string[];
  showLabel?: boolean;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  totalSteps = 3,
  stepLabels = [],
  showLabel = true
}) => {
  const defaultLabels = ['步骤 1', '步骤 2', '步骤 3'];
  const labels = stepLabels.length > 0 ? stepLabels : defaultLabels;

  return (
    <div className="flex items-center justify-center">
      {[...Array(totalSteps)].map((_, index) => {
        const step = index + 1;
        return (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                currentStep >= step
                  ? 'bg-teal-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step}
            </div>
            {step < totalSteps && (
              <div
                className={`w-16 h-1 mx-2 ${
                  currentStep > step ? 'bg-teal-500' : 'bg-gray-200'
                }`}
              ></div>
            )}
          </div>
        );
      })}
      {showLabel && (
        <div className="ml-4 text-sm text-gray-600">
          {labels[currentStep - 1]}
        </div>
      )}
    </div>
  );
};

export default StepIndicator;
