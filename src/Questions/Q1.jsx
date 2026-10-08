import React from "react";

import { Link } from "react-router-dom";

const warningSigns = [
  {
    icon: "🙂",
    title: "Face Drooping",
    description:
      "One side of the face may suddenly feel weak or numb. Ask the person to smile and check whether one side of the face droops.",
  },
  {
    icon: "💪",
    title: "Arm Weakness",
    description:
      "Sudden weakness or numbness in one arm can be an important warning sign. Ask the person to raise both arms and check if one drifts downward.",
  },
  {
    icon: "🗣️",
    title: "Speech Difficulty",
    description:
      "Speech may suddenly become slurred, unclear, or difficult to understand. The person may also have trouble finding or understanding words.",
  },
  {
    icon: "👁️",
    title: "Vision Problems",
    description:
      "A sudden loss or change in vision in one or both eyes can occur during a stroke and should be treated as an emergency.",
  },
  {
    icon: "🚶",
    title: "Balance Problems",
    description:
      "Sudden dizziness, difficulty walking, loss of balance, or poor coordination may be signs of a stroke.",
  },
  {
    icon: "⚡",
    title: "Severe Headache",
    description:
      "A sudden, severe headache with no known cause can sometimes occur with a stroke, especially when accompanied by other symptoms.",
  },
];

const emergencySteps = [
  "Call emergency medical services immediately.",
  "Note the exact time when symptoms first appeared.",
  "Keep the person safe and comfortable while waiting for help.",
  "Do not give food, drink, or medication unless instructed by medical professionals.",
  "Even if symptoms disappear, seek emergency medical attention immediately.",
];

function Q1() {
  return (

    

    <main className="min-h-screen overflow-hidden bg-[#02150d] text-white">
      
      <div className="relative z-20 mx-auto max-w-7xl px-5 pt-6 md:px-10">
  <Link
    to={'/'}
    className="group inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/5 px-5 py-2.5 text-sm font-medium text-green-300 backdrop-blur-xl transition-all duration-300 hover:-translate-x-1 hover:border-green-400/50 hover:bg-green-400/10 hover:text-green-200 hover:shadow-[0_0_25px_rgba(34,197,94,0.2)]"
  >
    <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
      ←
    </span>

    <span>Back</span>
  </Link>
</div>

      {/* Background Glow */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-green-500/20 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[160px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-lime-400/10 blur-[150px]" />
      </div>

    
      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-10 md:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-green-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_15px_#4ade80]" />
              Stroke Awareness
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Understanding the{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-lime-300 bg-clip-text text-transparent">
                Early Warning Signs
              </span>{" "}
              of Stroke
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              A stroke can happen suddenly and every second matters.
              Recognizing the warning signs quickly can help someone receive
              emergency medical care as soon as possible.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#warning-signs"
                className="rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(34,197,94,0.3)] transition hover:scale-105"
              >
                Learn the Signs
              </a>

              <a
                href="#emergency"
                className="rounded-full border border-green-400/30 bg-green-400/5 px-7 py-3.5 font-semibold text-green-200 transition hover:border-green-400/60 hover:bg-green-400/10"
              >
                What to Do
              </a>
            </div>
          </div>

          {/* FAST Card */}
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-green-400/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-green-300/20 bg-gradient-to-br from-green-400/10 to-emerald-950/60 p-7 shadow-[0_0_60px_rgba(34,197,94,0.08)] backdrop-blur-xl md:p-9">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                Remember
              </p>

              <h2 className="mt-3 text-4xl font-black text-white">
                BE FAST
              </h2>

              <div className="mt-7 space-y-4">
                {[
                  ["B", "Balance", "Sudden loss of balance or coordination"],
                  ["E", "Eyes", "Sudden vision changes"],
                  ["F", "Face", "One side of the face droops"],
                  ["A", "Arms", "Sudden arm weakness or numbness"],
                  ["S", "Speech", "Slurred or difficult speech"],
                  ["T", "Time", "Call emergency services immediately"],
                ].map(([letter, title, description]) => (
                  <div
                    key={letter}
                    className="flex items-center gap-4 rounded-2xl border border-white/5 bg-black/20 p-3 transition hover:border-green-400/30 hover:bg-green-400/5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-300 to-emerald-600 text-lg font-black text-black shadow-[0_0_20px_rgba(74,222,128,0.2)]">
                      {letter}
                    </div>

                    <div>
                      <h3 className="font-bold text-green-200">{title}</h3>
                      <p className="text-xs leading-5 text-gray-400">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-[2rem] border border-green-400/10 bg-white/[0.025] p-7 backdrop-blur-xl md:p-12">
          <div className="max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
              Why It Matters
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Stroke symptoms often appear{" "}
              <span className="text-green-400">without warning.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              A stroke occurs when blood flow to part of the brain is blocked
              or when a blood vessel in the brain bleeds. Brain cells can be
              damaged quickly, so recognizing symptoms and getting emergency
              treatment as soon as possible is extremely important.
            </p>
          </div>
        </div>
      </section>

      {/* Warning Signs */}
      <section
        id="warning-signs"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            Know The Symptoms
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Early Warning Signs
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Watch for sudden changes. One or more of these symptoms may require
            immediate emergency medical attention.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {warningSigns.map((sign, index) => (
            <article
              key={sign.title}
              className="group relative overflow-hidden rounded-3xl border border-green-400/10 bg-gradient-to-br from-green-400/[0.07] to-white/[0.02] p-7 transition duration-300 hover:-translate-y-2 hover:border-green-400/30 hover:shadow-[0_15px_50px_rgba(34,197,94,0.1)]"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-green-400/10 blur-2xl transition group-hover:bg-green-400/20" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-2xl">
                    {sign.icon}
                  </div>

                  <span className="text-sm font-bold text-green-500/40">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{sign.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {sign.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Emergency Section */}
      <section
        id="emergency"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-green-400/20 bg-gradient-to-br from-green-500/10 via-emerald-950/60 to-[#02150d] p-8 md:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-400/10 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-400/10 text-3xl shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                🚨
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                Act Immediately
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                Every second matters.
              </h2>

              <p className="mt-5 leading-8 text-gray-400">
                If you think someone may be having a stroke, treat it as a
                medical emergency. Do not wait to see if symptoms improve.
              </p>
            </div>

            <div className="space-y-3">
              {emergencySteps.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl border border-white/5 bg-black/20 p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-400 text-sm font-black text-black">
                    {index + 1}
                  </div>

                  <p className="text-sm leading-6 text-gray-300">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAST Reminder */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 py-20 text-center">
        <div className="rounded-[2rem] border border-green-400/20 bg-green-400/[0.04] p-8 md:p-14">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            Simple Reminder
          </p>

          <h2 className="mt-5 text-5xl font-black md:text-7xl">
            BE{" "}
            <span className="bg-gradient-to-r from-green-300 to-lime-300 bg-clip-text text-transparent">
              FAST
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Balance • Eyes • Face • Arms • Speech • Time
          </p>

          <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-green-400/50 to-transparent" />

          <p className="mt-8 text-sm text-gray-500">
            This information is for awareness and education. Suspected stroke
            symptoms require urgent medical evaluation.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-green-400/10 px-5 py-8 text-center">
        <p className="text-xs tracking-wide text-gray-500">
          Stroke Awareness • Early recognition can help save lives
        </p>
      </footer>
    </main>
  );
}

export default Q1;