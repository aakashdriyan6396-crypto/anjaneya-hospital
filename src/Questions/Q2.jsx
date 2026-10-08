import React from "react";
import { Link } from "react-router-dom";
const ageGroups = [
  {
    icon: "🧒",
    age: "Children & Teens",
    title: "Build Healthy Foundations",
    description:
      "Regular checkups help monitor growth, development, nutrition, vision, hearing, and overall physical and mental well-being.",
    points: [
      "Track growth and development",
      "Monitor nutrition and healthy habits",
      "Check vision and hearing",
      "Keep vaccinations up to date",
    ],
  },
  {
    icon: "🧑",
    age: "Young Adults",
    title: "Stay Ahead of Health Risks",
    description:
      "Even when you feel healthy, routine visits can identify risk factors early and help build habits that support long-term health.",
    points: [
      "Monitor blood pressure and weight",
      "Discuss lifestyle and nutrition",
      "Identify early health risks",
      "Maintain preventive care",
    ],
  },
  {
    icon: "👨",
    age: "Adults",
    title: "Prevent Problems Before They Grow",
    description:
      "Regular health assessments can help detect conditions such as high blood pressure, diabetes, and cholesterol problems before complications develop.",
    points: [
      "Screen for common conditions",
      "Monitor cholesterol and blood sugar",
      "Review medications and lifestyle",
      "Update recommended screenings",
    ],
  },
  {
    icon: "👵",
    age: "Older Adults",
    title: "Protect Independence & Well-Being",
    description:
      "As we age, regular medical care becomes increasingly important for detecting changes early and maintaining quality of life.",
    points: [
      "Monitor chronic conditions",
      "Review medications",
      "Check mobility and balance",
      "Support healthy aging",
    ],
  },
];

const benefits = [
  {
    icon: "🔍",
    title: "Early Detection",
    description:
      "Some health conditions may develop silently. Regular checkups can identify warning signs before symptoms become serious.",
  },
  {
    icon: "🛡️",
    title: "Prevention",
    description:
      "Preventive care helps reduce health risks through screenings, vaccinations, lifestyle guidance, and healthy habits.",
  },
  {
    icon: "📊",
    title: "Track Your Health",
    description:
      "Routine visits create a health history that helps doctors notice changes in blood pressure, weight, blood tests, and other measurements.",
  },
  {
    icon: "💚",
    title: "Peace of Mind",
    description:
      "Knowing your health status can provide reassurance and give you a clearer understanding of what you can do to stay healthy.",
  },
];

function Q2() {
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
          {/* Hero Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-green-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shadow-[0_0_15px_#4ade80]" />
              Preventive Healthcare
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">
              Why Regular Health{" "}
              <span className="bg-gradient-to-r from-green-300 via-emerald-400 to-lime-300 bg-clip-text text-transparent">
                Checkups Matter
              </span>{" "}
              at Every Age
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              Regular health checkups are an important part of preventive
              healthcare. They help you understand your health, identify
              potential risks early, and make informed decisions about your
              well-being.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#benefits"
                className="rounded-full bg-gradient-to-r from-green-400 to-emerald-500 px-7 py-3.5 font-semibold text-black shadow-[0_0_30px_rgba(34,197,94,0.3)] transition hover:scale-105"
              >
                Explore Benefits
              </a>

              <a
                href="#ages"
                className="rounded-full border border-green-400/30 bg-green-400/5 px-7 py-3.5 font-semibold text-green-200 transition hover:border-green-400/60 hover:bg-green-400/10"
              >
                Every Age Matters
              </a>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-green-400/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-green-300/20 bg-gradient-to-br from-green-400/10 to-emerald-950/60 p-8 shadow-[0_0_60px_rgba(34,197,94,0.08)] backdrop-blur-xl md:p-10">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-green-400/20 bg-green-400/10 text-4xl shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                🩺
              </div>

              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                Your Health
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Prevention starts with awareness.
              </h2>

              <p className="mt-5 leading-7 text-gray-400">
                A checkup isn't only for when something feels wrong. It can
                help you and your healthcare professional understand your
                health before problems become more difficult to manage.
              </p>

              <div className="mt-7 h-px bg-gradient-to-r from-green-400/40 to-transparent" />

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                  <p className="text-2xl font-black text-green-300">01</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Detect risks
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                  <p className="text-2xl font-black text-green-300">02</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Prevent problems
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                  <p className="text-2xl font-black text-green-300">03</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Track changes
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-black/20 p-4">
                  <p className="text-2xl font-black text-green-300">04</p>
                  <p className="mt-1 text-xs text-gray-400">
                    Stay informed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section
        id="benefits"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            Why It Matters
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Small visits.{" "}
            <span className="text-green-400">Big benefits.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Preventive healthcare gives you an opportunity to understand your
            body and address potential concerns before they become bigger
            problems.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="group relative overflow-hidden rounded-3xl border border-green-400/10 bg-gradient-to-br from-green-400/[0.07] to-white/[0.02] p-7 transition duration-300 hover:-translate-y-2 hover:border-green-400/30 hover:shadow-[0_15px_50px_rgba(34,197,94,0.1)] md:p-8"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-green-400/10 blur-3xl transition group-hover:bg-green-400/20" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-2xl">
                    {benefit.icon}
                  </div>

                  <span className="text-sm font-bold text-green-500/40">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-bold">{benefit.title}</h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Every Age */}
      <section
        id="ages"
        className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
            Lifelong Healthcare
          </p>

          <h2 className="mt-3 text-4xl font-black md:text-6xl">
            Every age has{" "}
            <span className="bg-gradient-to-r from-green-300 to-lime-300 bg-clip-text text-transparent">
              different needs.
            </span>
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-gray-400">
            Preventive healthcare changes throughout life. Regular checkups
            help healthcare professionals focus on the health concerns and
            screenings that are appropriate for each stage.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ageGroups.map((group, index) => (
            <article
              key={group.age}
              className="group relative overflow-hidden rounded-[2rem] border border-green-400/10 bg-gradient-to-br from-green-400/[0.06] to-emerald-950/30 p-7 transition duration-300 hover:-translate-y-2 hover:border-green-400/30 md:p-8"
            >
              <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-green-400/5 blur-3xl transition group-hover:bg-green-400/15" />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-400/10 text-3xl">
                    {group.icon}
                  </div>

                  <span className="rounded-full border border-green-400/10 bg-green-400/5 px-3 py-1 text-xs font-bold text-green-400">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
                  {group.age}
                </p>

                <h3 className="mt-2 text-2xl font-bold">{group.title}</h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 space-y-3">
                  {group.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-400/10 text-xs text-green-400">
                        ✓
                      </span>
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* What A Checkup Can Include */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10">
        <div className="rounded-[2rem] border border-green-400/10 bg-white/[0.025] p-8 backdrop-blur-xl md:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                During A Checkup
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                What can be checked?
              </h2>

              <p className="mt-5 leading-8 text-gray-400">
                The exact components of a health checkup depend on your age,
                medical history, risk factors, and individual needs.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Blood pressure",
                "Heart health",
                "Weight & BMI",
                "Blood tests",
                "Lifestyle habits",
                "Mental well-being",
                "Vaccinations",
                "Preventive screenings",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/5 bg-black/20 p-4 transition hover:border-green-400/20 hover:bg-green-400/5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-400/10 text-sm font-bold text-green-400">
                    {index + 1}
                  </span>

                  <span className="text-sm text-gray-300">{item}</span>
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
              💚
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
              Take Care Of Your Future
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Your health deserves{" "}
              <span className="text-green-400">attention.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              Don't wait until something feels wrong. Talk with a qualified
              healthcare professional about the preventive care and
              screenings that are appropriate for you.
            </p>

            <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-green-400/50 to-transparent" />

            <p className="mt-8 text-xs leading-6 text-gray-500">
              This information is for general health education and does not
              replace professional medical advice.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-green-400/10 px-5 py-8 text-center">
        <p className="text-xs tracking-wide text-gray-500">
          Preventive Healthcare • Healthy habits today support a healthier
          tomorrow
        </p>
      </footer>
    </main>
  );
}

export default Q2;