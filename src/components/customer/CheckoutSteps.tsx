import React from 'react';

export const CheckoutSteps = ({ currentStep }: { currentStep: number }) => {
  const steps = ['Cart', 'Address', 'Prescription', 'Review', 'Payment'];
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between mb-2">
        {steps.map((step, i) => (
          <div key={step} className={`text-sm ${i <= currentStep ? 'font-bold text-blue-600' : 'text-gray-400'}`}>
            {i + 1}. {step}
          </div>
        ))}
      </div>
      <div className="w-full bg-gray-200 h-2 rounded-full">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
};
