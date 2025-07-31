interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [
    { id: 1, label: "Create a user profile" },
    { id: 2, label: "Name your profile" },
    { id: 3, label: "Select your Town" },
  ];

  return (
    <div className="flex justify-between items-start relative mb-6">
      {/* Line segments (not touching circles) */}
      <div className="absolute top-[4px] left-[18%] right-[18%] h-[1px] bg-gray-300 z-0"></div>

      {steps.map((step, index) => {
        const isActive = step.id === currentStep;

        return (
          <div
            key={step.id}
            className="flex flex-col items-center z-10 text-center flex-1"
          >
            {/* Step circle */}
            <div
              className={`flex items-center justify-center w-5 h-5 rounded-full border text-[12px] ${
                isActive
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-400 border-gray-300"
              }`}
            >
              {step.id}
            </div>

            {/* Step label */}
            <span
              className={`mt-2 text-[14px] leading-snug max-w-[120px] ${
                isActive ? "text-black font-medium" : "text-gray-500"
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
