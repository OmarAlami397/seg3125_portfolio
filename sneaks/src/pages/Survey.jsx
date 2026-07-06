import { useState } from "react";
import { Link } from "react-router";

const choiceClass = (active) =>
  `rounded-2xl border-2 px-4 py-3 font-extrabold ${
    active
      ? "border-purple-700 bg-purple-700 text-white"
      : "border-purple-200 bg-white text-purple-900 hover:border-purple-500"
  }`;

export default function Survey() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState({
    rating: 0,
    easyToFind: "",
    checkoutClear: "",
    recommend: "",
    comments: "",
  });

  function updateAnswer(key, value) {
    setAnswers((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!answers.rating || !answers.easyToFind || !answers.checkoutClear) {
      setError("Please answer the overall rating and both required experience questions.");
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-purple-200 text-4xl font-black text-purple-800">♥</span>
        <h1 className="mt-7 text-4xl font-black text-purple-950">Thank you for sharing!</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-slate-600">
          Your feedback helps us make Sneaks better with every step.
        </p>
        <Link to="/shop" className="mt-7 inline-block rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800">
          Return to the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-black uppercase tracking-wider text-purple-700">We would love to hear from you</p>
      <h1 className="mt-2 text-4xl font-black text-purple-950 sm:text-5xl">How was your Sneaks experience?</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        This short survey helps us understand what worked and what we can improve.
      </p>

      <form onSubmit={handleSubmit} className="mt-9 space-y-8 rounded-[2.5rem] border border-purple-100 bg-white p-6 shadow-sm sm:p-9">
        <fieldset>
          <legend className="text-xl font-black text-purple-950">Overall, how would you rate the site? *</legend>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => updateAnswer("rating", rating)}
                className={choiceClass(answers.rating === rating)}
                aria-pressed={answers.rating === rating}
                aria-label={`${rating} out of 5 stars`}
              >
                <span className="block text-xl">★</span>
                <span className="text-xs">{rating}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-black text-purple-950">Was it easy to find the sneakers you wanted? *</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Yes", "Somewhat", "No"].map((choice) => (
              <button key={choice} type="button" onClick={() => updateAnswer("easyToFind", choice)} className={choiceClass(answers.easyToFind === choice)} aria-pressed={answers.easyToFind === choice}>{choice}</button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-black text-purple-950">Was the checkout process easy to understand? *</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Yes", "Somewhat", "No"].map((choice) => (
              <button key={choice} type="button" onClick={() => updateAnswer("checkoutClear", choice)} className={choiceClass(answers.checkoutClear === choice)} aria-pressed={answers.checkoutClear === choice}>{choice}</button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-black text-purple-950">Would you recommend Sneaks?</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Definitely", "Maybe", "Not yet"].map((choice) => (
              <button key={choice} type="button" onClick={() => updateAnswer("recommend", choice)} className={choiceClass(answers.recommend === choice)} aria-pressed={answers.recommend === choice}>{choice}</button>
            ))}
          </div>
        </fieldset>

        <label className="block text-xl font-black text-purple-950">
          What did you like, and what could we improve?
          <textarea
            value={answers.comments}
            onChange={(event) => updateAnswer("comments", event.target.value)}
            rows="5"
            placeholder="Share your thoughts..."
            className="mt-4 w-full resize-y rounded-2xl border border-purple-200 px-4 py-3 text-base font-normal text-slate-800"
          />
        </label>

        {error && <p className="rounded-2xl bg-red-50 p-4 font-bold text-red-700" role="alert">{error}</p>}

        <button type="submit" className="w-full rounded-full bg-purple-700 px-6 py-3.5 font-black text-white hover:bg-purple-800">
          Submit my feedback
        </button>
      </form>
    </div>
  );
}
