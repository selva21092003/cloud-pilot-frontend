export default function StepsSection() {
  const steps = [
    {
      id: 1,
      title: "Connect",
      description:
        "Securely link your cloud provider IAM credentials in minutes.",
    },
    {
      id: 2,
      title: "Fetch",
      description:
        "Our engine automatically discovers and indexes your resources.",
    },
    {
      id: 3,
      title: "View",
      description:
        "Monitor dashboards, set alerts, and start optimizing instantly.",
    },
  ];

  return (
    <div className="py-16 px-6">
      <div className="max-w-5xl mx-auto relative">
        
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700"></div>

        <div className="grid md:grid-cols-3 gap-10 text-center relative z-10">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center">
              
              {/* Circle */}
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-white dark:bg-[#222A3D] shadow-md text-indigo-600 dark:text-indigo-300 text-2xl font-semibold">
                {step.id}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-blue-200">
                {step.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}