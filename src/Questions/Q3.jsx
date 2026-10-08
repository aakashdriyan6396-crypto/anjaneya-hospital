import React from "react";
import { useNavigate } from "react-router-dom";

const habits = [
  {
    icon: "🥗",
    number: "01",
    title: "Eat a Balanced Diet",
    description:
      "Choose a variety of vegetables, fruits, whole grains, healthy proteins, and nutritious fats. A balanced diet supports both brain function and overall health.",
    tips: [
      "Eat plenty of vegetables and fruits",
      "Choose whole grains",
      "Include healthy sources of protein",
      "Limit highly processed foods",
    ],
  },
  {
    icon: "🏃",
    number: "02",
    title: "Stay Physically Active",
    description:
      "Regular physical activity supports heart health, improves circulation, and can benefit mood, memory, and overall brain health.",
    tips: [
      "Walk regularly",
      "Take breaks from sitting",
      "Choose activities you enjoy",
      "Build activity into your daily routine",
    ],
  },
  {
    icon: "😴",
    number: "03",
    title: "Get Quality Sleep",
    description:
      "Good sleep gives your body time to recover and supports memory, concentration, mood, and many important body functions.",
    tips: [
      "Keep a regular sleep schedule",
      "Create a relaxing bedtime routine",
      "Keep your bedroom comfortable",
      "Limit screens before bedtime",
    ],
  },
  {
    icon: "💧",
    number: "04",
    title: "Stay Hydrated",
    description:
      "Drinking enough fluids helps your body function properly and supports concentration, energy, and physical performance.",
    tips: [
      "Drink water throughout the day",
      "Carry a reusable water bottle",
      "Drink more during physical activity",
      "Pay attention to signs of thirst",
    ],
  },
  {
    icon: "🧘",
    number: "05",
    title: "Manage Stress",
    description:
      "Long-term stress can affect both physical and mental well-being. Simple relaxation practices can help you manage everyday stress.",
    tips: [
      "Practice deep breathing",
      "Take regular breaks",
      "Spend time outdoors",
      "Connect with friends and family",
    ],
  },
  {
    icon: "🧠",
    number: "06",
    title: "Keep Your Brain Active",
    description:
      "Learning new things and staying mentally engaged can support cognitive health and provide opportunities for continued personal growth.",
    tips: [
      "Read regularly",
      "Learn a new skill",
      "Solve puzzles or play games",
      "Try new activities",
    ],
  },
];

const dailyRoutine = [
  {
    time: "Morning",
    icon: "🌅",
    habits: [
      "Start with water",
      "Eat a nutritious breakfast",
      "Get some movement",
    ],
  },
  {
    time: "Afternoon",
    icon: "☀️",
    habits: [
      "Choose a balanced meal",
      "Take movement breaks",
      "Stay hydrated",
    ],
  },
  {
    time: "Evening",
    icon: "🌙",
    habits: [
      "Relax and reduce stress",
      "Limit unnecessary screen time",
      "Prepare for quality sleep",
    ],
  },
];

function Q3() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen overflow-hidden bg-[#02150d] text-white">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-green-500/20 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-emerald-400/10 blur-[160px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-lime-400/10 blur-[150px]" />
      </div>

      {/* Back Button */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 pt-6 md:px-10">
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-3 rounded-full border border-green-400/20 bg-green-400/5 px-5 py-2.5 text-sm font-medium text-green-300 backdrop-blur-xl transition-all duration-300 hover:-translate-x-1 hover:border-green-400/50 hover:bg-green-400/10 hover:text-green-200 hover:shadow-[0_0_25px_rgba(34,197,94,0.2)]"
        >
          <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          <span>Back</span>
        </button>
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-10 md:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Hero Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-green-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_15px_#4ade80]" />
              Healthy Living
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Simple Habits for a{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-lime-300 bg-clip-text text-transparent">
                Healthier Brain
              </span>{" "}
              and Body
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              You don't need to completely change your life to improve your
              health. Small, consistent habits can support your brain, heart,
              body, and overall well-being.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#habits"
                className="rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(34,197,94,0.3)] transition hover:scale-105"
              >
                Explore Habits
              </a>

              <a
                href="#routine"
                className="rounded-full border border-green-400/30 bg-green-400/5 px-7 py-3.5 font-semibold text-green-200 transition hover:border-green-400/60 hover:bg-green-400/10"
              >
                Daily Routine
              </a>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-green-400/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-green-300/20 bg-gradient-to-br from-green-400/10 to-emerald-950/60 p-8 shadow-[0_0_60px_rgba(34,197,94,0.08)] backdrop-blur-xl md:p-10">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-green-400/20 bg-green-400/10 text-4xl shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                🧠
              </div>

              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                Healthy Mind + Healthy Body
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Small actions can make a difference.
              </h2>

              <p className="mt-5 leading-7 text-gray-400">
                Focus on habits that you can realistically maintain. Consistency
                is more important than trying to make every change at once.
              </p>

              <div className="mt-7 h-px bg-gradient-to-r from-green-400/40 to-transparent" />

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  ["01", "Move more"],
                  ["02", "Eat well"],
                  ["03", "Sleep well"],
                  ["04", "Stay connected"],
                ].map(([number, title]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-white/5 bg-black/20 p-4"
                  >
                    <p className="text-2xl font-black text-green-300">
                      {number}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">{title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="rounded-[2rem] border border-green-400/10 bg-white/[0.025] p-7 backdrop-blur-xl md:p-12">
          <div className="max-w-4xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
              Start Small
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Healthy living is built{" "}
              <span className="text-green-400">one habit at a time.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Your brain and body work together every day. Eating nutritious
              food, staying active, sleeping well, managing stress, and
              maintaining social connections can all contribute to better
              overall health.
            </p>
          </div>
        </div>
      </section>

      {/* Habits */}
      <section
        id="habits"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            Everyday Habits
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Six simple ways to{" "}
            <span className="text-green-400">feel your best.</span>
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-gray-400">
            These everyday habits can help support physical health, brain
            function, energy, mood, and overall well-being.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {habits.map((habit) => (
            <article
              key={habit.title}
              className="group relative overflow-hidden rounded-[2rem] border border-green-400/10 bg-gradient-to-br from-green-400/[0.07] to-white/[0.02] p-7 transition duration-300 hover:-translate-y-2 hover:border-green-400/30 hover:shadow-[0_15px_50px_rgba(34,197,94,0.1)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-400/10 blur-3xl transition group-hover:bg-green-400/20" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-2xl">
                    {habit.icon}
                  </div>

                  <span className="text-sm font-bold text-green-500/40">
                    {habit.number}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold">{habit.title}</h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {habit.description}
                </p>

                <div className="mt-6 space-y-3">
                  {habit.tips.map((tip) => (
                    <div
                      key={tip}
                      className="flex items-start gap-3 text-sm text-gray-300"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-400/10 text-xs text-green-400">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Daily Routine */}
      <section
        id="routine"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            Simple Daily Routine
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Make healthy choices{" "}
            <span className="bg-gradient-to-r from-green-300 to-lime-300 bg-clip-text text-transparent">
              part of your day.
            </span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {dailyRoutine.map((routine, index) => (
            <article
              key={routine.time}
              className="relative overflow-hidden rounded-[2rem] border border-green-400/10 bg-gradient-to-br from-green-400/[0.06] to-emerald-950/30 p-7 transition duration-300 hover:-translate-y-2 hover:border-green-400/30"
            >
              <div className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-green-400/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-400/10 text-2xl">
                    {routine.icon}
                  </div>

                  <span className="text-sm font-bold text-green-500/40">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold">{routine.time}</h3>

                <div className="mt-5 space-y-3">
                  {routine.habits.map((habit) => (
                    <div
                      key={habit}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                      {habit}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Healthy Balance */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="rounded-[2rem] border border-green-400/10 bg-white/[0.025] p-8 backdrop-blur-xl md:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                The Bigger Picture
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                Health is about{" "}
                <span className="text-green-400">balance.</span>
              </h2>

              <p className="mt-5 leading-8 text-gray-400">
                You don't have to be perfect. Focus on making healthier choices
                most of the time and build routines that fit your lifestyle.
                Small improvements can become meaningful long-term habits.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["🥗", "Nutritious food"],
                ["🏃", "Regular movement"],
                ["😴", "Quality sleep"],
                ["🧘", "Stress management"],
                ["💧", "Good hydration"],
                ["👥", "Social connection"],
              ].map(([icon, title]) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-2xl border border-white/5 bg-black/20 p-4 transition hover:border-green-400/20 hover:bg-green-400/5"
                >
                  <span className="text-xl">{icon}</span>
                  <span className="text-sm text-gray-300">{title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 py-20 text-center">
        <div className="relative overflow-hidden rounded-[2rem] border border-green-400/20 bg-gradient-to-br from-green-500/10 via-emerald-950/50 to-[#02150d] p-8 md:p-14">
          <div className="absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-green-400/10 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-400/10 text-3xl">
              🌱
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              Start Today
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Small habits.{" "}
              <span className="text-green-400">Healthier future.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Choose one healthy habit today. Once it becomes part of your
              routine, build on it with another.
            </p>

            <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-green-400/50 to-transparent" />

            <p className="mt-8 text-xs leading-6 text-gray-500">
              This information is for general health education and does not
              replace personalized medical advice from a qualified healthcare
              professional.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-green-400/10 px-5 py-8 text-center">
        <p className="text-xs tracking-wide text-gray-500">
          Healthy Brain • Healthy Body • Healthy Life
        </p>
      </footer>
    </main>
  );
}

export default Q3;