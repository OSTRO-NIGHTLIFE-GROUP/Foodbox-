import React, { useEffect, useRef } from "react";

const steps = [
  {
    num: 1,
    title: "CHOOSE YOUR MEAL",
    desc: "Browse our menu and pick your favorites",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
        <rect
          x="8"
          y="16"
          width="48"
          height="36"
          rx="4"
          stroke="#D92D2D"
          strokeWidth="3"
        />
        <path d="M8 26h48" stroke="#D92D2D" strokeWidth="3" />
        <rect
          x="14"
          y="32"
          width="12"
          height="8"
          rx="2"
          fill="#D92D2D"
          opacity=".3"
        />
        <rect
          x="30"
          y="32"
          width="12"
          height="8"
          rx="2"
          fill="#D92D2D"
          opacity=".3"
        />
        <path
          d="M26 12h12"
          stroke="#D92D2D"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: 2,
    title: "PLACE YOUR ORDER",
    desc: "Quick checkout via foodpanda or GrabFood",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
        <circle cx="32" cy="32" r="22" stroke="#D92D2D" strokeWidth="3" />
        <path
          d="M32 18v14l8 8"
          stroke="#D92D2D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M44 8l4-4M20 8l-4-4"
          stroke="#D92D2D"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: 3,
    title: "ENJOY YOUR FOOD",
    desc: "Delivered fresh & hot to your doorstep",
    svg: (
      <svg viewBox="0 0 64 64" fill="none" width="48" height="48">
        <path
          d="M10 48h44"
          stroke="#D92D2D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16 48V28a16 16 0 0 1 32 0v20"
          stroke="#D92D2D"
          strokeWidth="3"
        />
        <circle cx="32" cy="36" r="6" fill="#D92D2D" opacity=".3" />
        <path
          d="M32 12V6"
          stroke="#D92D2D"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M26 14l-4-4M38 14l4-4"
          stroke="#D92D2D"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const stepsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <h2 className="section-title section-title--accent">HOW IT WORKS</h2>
        <div className="steps">
          {steps.map((step, i) => (
            <div
              key={i}
              className="step fade-in"
              style={{ transitionDelay: `${i * 0.1}s` }}
              ref={(el) => (stepsRef.current[i] = el)}
            >
              <span className="step__number">{step.num}</span>
              <div className="step__icon">{step.svg}</div>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
