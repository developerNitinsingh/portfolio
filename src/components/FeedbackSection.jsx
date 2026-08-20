import { useEffect, useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";

const initialFeedback = {
  name: "",
  role: "",
  rating: "5",
  message: "",
};

const defaultFeedbacks = [
  {
    name: "Aarav Mehta",
    role: "Founder, Dev Studio",
    rating: "5",
    message:
      "Nitin turned a rough product idea into a polished, production-ready experience with clean execution.",
  },
  {
    name: "Priya Shah",
    role: "Product Manager",
    rating: "5",
    message:
      "Fast communication, thoughtful UI decisions, and reliable engineering from start to finish.",
  },
];

const storageKey = "nitin-portfolio-feedbacks";

const getInitialFeedbacks = () => {
  try {
    const savedFeedbacks = window.localStorage.getItem(storageKey);
    return savedFeedbacks ? JSON.parse(savedFeedbacks) : defaultFeedbacks;
  } catch {
    return defaultFeedbacks;
  }
};

function FeedbackSection() {
  const [form, setForm] = useState(initialFeedback);
  const [feedbacks, setFeedbacks] = useState(getInitialFeedbacks);
  const [status, setStatus] = useState("");

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(feedbacks));
  }, [feedbacks]);

  const averageRating = useMemo(() => {
    const total = feedbacks.reduce(
      (sum, feedback) => sum + Number(feedback.rating),
      0,
    );
    return (total / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      setStatus("Please add your name and feedback.");
      return;
    }

    setFeedbacks((current) => [
      {
        name: form.name.trim(),
        role: form.role.trim() || "Website Visitor",
        rating: form.rating,
        message: form.message.trim(),
      },
      ...current,
    ]);
    setForm(initialFeedback);
    setStatus("Feedback added. Thank you for the signal.");
  };

  return (
    <section
      id="feedback"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading
        index="05"
        label="Visitor feedback"
        title="Leave"
        accent="Feedback"
      />
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-0">
        <div className="border-b border-white/10 pb-10 lg:border-b-0 lg:border-r lg:border-white/10 lg:pr-16">
          <div className="font-display text-7xl leading-none text-white/8">
            {averageRating}
          </div>
          <h3 className="mt-4 font-display text-5xl leading-none tracking-[0.03em] text-white sm:text-6xl">
            YOUR WORDS
            <br />
            <span className="text-[var(--color-acid)]">MATTER.</span>
          </h3>
          <p className="mt-6 max-w-xl text-sm leading-8 text-white/50">
            Share a quick thought about the portfolio, a project, or the kind of
            work you would like to see next.
          </p>
          <div className="mt-8 border-y border-white/10 py-5 text-[0.58rem] uppercase tracking-[0.28em] text-white/30">
            {feedbacks.length} feedback{feedbacks.length === 1 ? "" : "s"}{" "}
            received
          </div>
        </div>

        <div className="lg:pl-16">
          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                  Your Name
                </span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                  Role
                </span>
                <input
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  placeholder="Founder / Recruiter / Visitor"
                  className="w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
                />
              </label>
            </div>
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Rating
              </span>
              <select
                name="rating"
                value={form.rating}
                onChange={handleChange}
                className="w-full border border-white/10 bg-[rgba(242,240,235,0.05)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              >
                <option value="5">5 / Excellent</option>
                <option value="4">4 / Very Good</option>
                <option value="3">3 / Good</option>
                <option value="2">2 / Needs Work</option>
                <option value="1">1 / Poor</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Feedback
              </span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                placeholder="Write your feedback..."
                className="w-full resize-y border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center bg-[var(--color-acid)] px-6 py-4 font-display text-2xl tracking-[0.05em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-acid-dim)]"
            >
              Add Feedback
            </button>
            {status ? (
              <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[var(--color-acid)]">
                {status}
              </p>
            ) : null}
          </form>

          <div className="mt-8 grid gap-3">
            {feedbacks.slice(0, 3).map((feedback, index) => (
              <article
                key={`${feedback.name}-${index}`}
                className="border border-white/10 bg-[rgba(10,12,14,0.72)] p-5"
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-2xl tracking-[0.04em] text-white">
                      {feedback.name}
                    </h4>
                    <p className="text-[0.58rem] uppercase tracking-[0.24em] text-white/30">
                      {feedback.role}
                    </p>
                  </div>
                  <div className="font-display text-3xl leading-none text-[var(--color-acid)]">
                    {feedback.rating}.0
                  </div>
                </div>
                <p className="text-sm leading-7 text-white/48">
                  “{feedback.message}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeedbackSection;
