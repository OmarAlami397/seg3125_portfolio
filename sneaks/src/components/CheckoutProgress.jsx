const steps = ["Cart", "Information", "Payment", "Confirmation"];

export default function CheckoutProgress({ currentStep }) {
  return (
    <div aria-label="Checkout progress" className="mb-10">
      <ol className="grid grid-cols-4 gap-2">
        {steps.map((step, index) => {
          const number = index + 1;
          const complete = number < currentStep;
          const active = number === currentStep;

          return (
            <li key={step} className="relative text-center">
              {index < steps.length - 1 && (
                <span
                  className={`absolute left-1/2 top-5 h-1 w-full ${number < currentStep ? "bg-purple-700" : "bg-purple-100"}`}
                  aria-hidden="true"
                />
              )}
              <span
                className={`relative z-10 mx-auto grid h-10 w-10 place-items-center rounded-full border-2 text-sm font-black ${
                  complete || active
                    ? "border-purple-700 bg-purple-700 text-white"
                    : "border-purple-200 bg-white text-purple-400"
                }`}
              >
                {complete ? "✓" : number}
              </span>
              <span className={`mt-2 block text-xs font-extrabold sm:text-sm ${active ? "text-purple-800" : "text-slate-500"}`}>
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
