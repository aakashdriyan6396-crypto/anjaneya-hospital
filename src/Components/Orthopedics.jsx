import React from "react";
import { Link } from "react-router-dom";

const conditions = [
  "Arthritis",
  "Joint Pain",
  "Fractures",
  "Sports Injuries",
  "Back & Neck Pain",
  "Ligament Injuries",
];

const treatments = [
  "Joint Replacement",
  "Fracture Treatment",
  "Arthroscopic Surgery",
  "Sports Injury Treatment",
  "Spine Care",
  "Physiotherapy & Rehabilitation",
];

export default function Orthopedics() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[75vh] overflow-hidden bg-[#073b23]">

        <img
          src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1800&q=85"
          alt="Orthopedics"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Green Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,45,25,0.94)_0%,rgba(5,79,40,0.78)_45%,rgba(8,83,45,0.40)_100%)]" />

        {/* Glow */}
        <div className="absolute left-[-120px] top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[120px]" />

        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 py-20">

          <div className="max-w-3xl text-white">

            {/* Label */}
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-5 py-2 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-300" />

              <p className="text-xs font-bold tracking-[0.28em] text-lime-200">
                ANJANEYA ORTHOPEDICS
              </p>
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Move better.
              <br />

              <span className="text-lime-300">
                Live stronger.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/90 md:text-xl">
              Comprehensive orthopedic care for bones, joints,
              muscles, ligaments and spine with modern treatment
              and specialist support.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="tel:07947422163"
                className="rounded-full bg-emerald-500 px-7 py-4 font-semibold text-white shadow-[0_12px_35px_rgba(16,185,129,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_18px_45px_rgba(16,185,129,0.38)]"
              >
                Call 07947422163
              </a>

              <Link
                to="/#appointment"
                className="rounded-full border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Book Appointment
              </Link>

            </div>

          </div>

        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#f7fff9] to-transparent" />

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}
      <section className="relative px-6 py-24">

        <div className="pointer-events-none absolute left-[-140px] top-16 h-[320px] w-[320px] rounded-full bg-emerald-200/30 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl text-center">

          <p className="font-semibold uppercase tracking-[0.22em] text-emerald-600">
            Orthopedic Care
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-emerald-950 md:text-5xl">
            Expert care for your bones and joints.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-emerald-950/60">
            Our orthopedic team provides personalized treatment
            for injuries, joint problems, fractures, sports injuries
            and musculoskeletal conditions.
          </p>

        </div>

      </section>


      {/* =====================================================
          CONDITIONS
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#effcf3] px-6 py-24">

        {/* Background Glow */}
        <div className="pointer-events-none absolute right-[-120px] top-[-100px] h-[350px] w-[350px] rounded-full bg-lime-200/30 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-12">

            <p className="font-semibold uppercase tracking-[0.2em] text-emerald-600">
              What We Treat
            </p>

            <h2 className="mt-3 text-4xl font-bold text-emerald-950 md:text-5xl">
              Conditions We Treat
            </h2>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-emerald-950/60">
              Specialized orthopedic care for common and complex
              bone, joint, muscle and ligament conditions.
            </p>

          </div>


          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {conditions.map((condition, index) => (
              <div
                key={condition}
                className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-7 shadow-[0_10px_30px_rgba(16,185,129,0.05)] transition duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)]"
              >

                {/* Hover Glow */}
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-200/30 blur-2xl opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Number */}
                <span className="relative text-sm font-bold tracking-[0.2em] text-emerald-500">
                  0{index + 1}
                </span>

                {/* Title */}
                <h3 className="relative mt-4 text-xl font-bold text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                  {condition}
                </h3>

                {/* Description */}
                <p className="relative mt-3 text-sm leading-6 text-emerald-950/50">
                  Specialized evaluation and treatment based on
                  your condition and individual needs.
                </p>

                {/* Bottom Accent */}
                <div className="mt-6 h-[2px] w-10 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 transition-all duration-500 group-hover:w-20" />

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          TREATMENTS
      ===================================================== */}
      <section className="relative px-6 py-24">

        <div className="pointer-events-none absolute left-[-100px] bottom-0 h-[300px] w-[300px] rounded-full bg-lime-200/20 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-12">

            <p className="font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Specialized Care
            </p>

            <h2 className="mt-3 text-4xl font-bold text-emerald-950 md:text-5xl">
              Orthopedic Treatments
            </h2>

          </div>


          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {treatments.map((treatment, index) => (
              <div
                key={treatment}
                className="group rounded-3xl border border-emerald-100 bg-white p-7 shadow-[0_8px_25px_rgba(16,185,129,0.04)] transition duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/60 hover:shadow-[0_18px_40px_rgba(16,185,129,0.10)]"
              >

                {/* Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition duration-300 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-200">
                  ✓
                </div>

                {/* Number */}
                <span className="text-xs font-bold tracking-[0.18em] text-emerald-400">
                  TREATMENT 0{index + 1}
                </span>

                <h3 className="mt-3 font-bold leading-6 text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                  {treatment}
                </h3>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="px-6 pb-24">

        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-[#064e3b] p-10 text-center text-white shadow-[0_25px_70px_rgba(16,185,129,0.15)] md:p-16">

          {/* Glows */}
          <div className="absolute left-[-80px] top-[-80px] h-[260px] w-[260px] rounded-full bg-emerald-400/15 blur-[100px]" />

          <div className="absolute bottom-[-100px] right-[-60px] h-[280px] w-[280px] rounded-full bg-lime-300/10 blur-[110px]" />

          <div className="relative">

            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-lime-300">
              Orthopedic Specialist Care
            </p>

            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Get back to doing what you love.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-emerald-50/75">
              Consult our orthopedic specialists for expert evaluation
              and personalized treatment.
            </p>

            <a
              href="tel:07947422163"
              className="mt-8 inline-block rounded-full bg-lime-300 px-8 py-4 font-semibold text-emerald-950 transition duration-300 hover:-translate-y-1 hover:bg-lime-200 hover:shadow-[0_12px_30px_rgba(190,242,100,0.2)]"
            >
              Contact Hospital
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}