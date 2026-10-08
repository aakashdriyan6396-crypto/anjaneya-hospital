import React from "react";
import { Link } from "react-router-dom";

const tests = [
  "MRI",
  "CT Scan",
  "Digital X-Ray",
  "Ultrasound",
  "Blood Tests",
  "Neurological Diagnostics",
];

const benefits = [
  "Advanced Diagnostic Equipment",
  "Experienced Diagnostic Specialists",
  "Accurate Reports",
  "Fast Results",
  "Integrated Hospital Care",
  "Patient-Friendly Environment",
];

export default function Diagnostics() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[70vh] overflow-hidden bg-[#073b23]">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85"
          alt="Diagnostics"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Green Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,45,25,0.95)_0%,rgba(5,79,40,0.82)_48%,rgba(8,83,45,0.42)_100%)]" />

        {/* Green Glow */}
        <div className="absolute left-[-100px] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[120px]" />

        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl items-center px-6 py-20">

          <div className="max-w-3xl text-white">

            {/* Label */}
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-5 py-2 backdrop-blur-md">

              <span className="h-2.5 w-2.5 rounded-full bg-lime-300" />

              <p className="text-xs font-bold tracking-[0.28em] text-lime-200">
                ADVANCED DIAGNOSTICS
              </p>

            </div>


            {/* Heading */}
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">

              Better diagnosis.

              <br />

              <span className="text-lime-300">
                Better decisions.
              </span>

            </h1>


            {/* Description */}
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/90">
              Advanced diagnostic services to help doctors
              understand your condition accurately and quickly.
            </p>


            {/* Button */}
            <Link
              to="/"
              className="mt-9 inline-block rounded-full bg-emerald-500 px-8 py-4 font-semibold text-white shadow-[0_12px_35px_rgba(16,185,129,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_18px_45px_rgba(16,185,129,0.38)]"
            >
              Back to Hospital
            </Link>

          </div>

        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f7fff9] to-transparent" />

      </section>


      {/* =====================================================
          DIAGNOSTIC SERVICES
      ===================================================== */}
      <section className="relative px-6 py-24">

        {/* Background Glow */}
        <div className="pointer-events-none absolute right-[-120px] top-10 h-[350px] w-[350px] rounded-full bg-emerald-200/25 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <p className="font-semibold uppercase tracking-[0.22em] text-emerald-600">
            Diagnostic Services
          </p>

          <h2 className="mt-3 text-4xl font-bold text-emerald-950 md:text-5xl">
            Modern diagnostic technology.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-950/60">
            Reliable diagnostic support designed to provide accurate
            information for faster and more informed medical decisions.
          </p>


          {/* Test Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {tests.map((test, index) => (

              <div
                key={test}
                className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-8 shadow-[0_10px_30px_rgba(16,185,129,0.05)] transition duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)]"
              >

                {/* Hover Glow */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-200/30 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />


                <div className="relative">

                  {/* Number */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-xl font-bold text-white shadow-[0_8px_20px_rgba(16,185,129,0.18)] transition duration-300 group-hover:bg-emerald-400">
                    {String(index + 1).padStart(2, "0")}
                  </div>


                  {/* Title */}
                  <h3 className="mt-6 text-2xl font-bold text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                    {test}
                  </h3>


                  {/* Description */}
                  <p className="mt-3 text-emerald-950/60 leading-7">
                    Professional diagnostic evaluation with
                    reliable reporting and specialist support.
                  </p>


                  {/* Bottom Accent */}
                  <div className="mt-6 h-[2px] w-10 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 transition-all duration-500 group-hover:w-20" />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BENEFITS
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#effcf3] px-6 py-24">

        {/* Background Glows */}
        <div className="pointer-events-none absolute -right-20 top-0 h-[350px] w-[350px] rounded-full bg-lime-200/30 blur-[120px]" />

        <div className="pointer-events-none absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-emerald-200/30 blur-[110px]" />


        <div className="relative mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="font-semibold uppercase tracking-[0.22em] text-emerald-600">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-4xl font-bold text-emerald-950 md:text-5xl">
              Why choose our diagnostics?
            </h2>

            <p className="mt-5 text-lg leading-8 text-emerald-950/60">
              Modern technology, experienced specialists and integrated
              hospital support focused on dependable diagnostic care.
            </p>

          </div>


          {/* Benefits Cards */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {benefits.map((benefit, index) => (

              <div
                key={benefit}
                className="group flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_8px_25px_rgba(16,185,129,0.04)] transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-[0_15px_35px_rgba(16,185,129,0.10)]"
              >

                {/* Check Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-600 transition duration-300 group-hover:bg-emerald-500 group-hover:text-white">
                  ✓
                </div>


                <div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-500/50">
                    0{index + 1}
                  </span>

                  <p className="mt-1 font-semibold text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                    {benefit}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="px-6 py-20">

        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-[#064e3b] p-10 text-center text-white shadow-[0_25px_70px_rgba(16,185,129,0.15)] md:p-16">

          {/* Glow */}
          <div className="absolute left-1/2 top-[-70px] h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-[100px]" />

          <div className="relative">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              Advanced Diagnostic Care
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Clear information.
              <br />
              <span className="text-lime-300">
                Better medical decisions.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50/75">
              Access modern diagnostic services supported by experienced
              professionals and integrated hospital care.
            </p>

            <Link
              to="/"
              className="mt-8 inline-block rounded-full bg-lime-300 px-8 py-4 font-semibold text-emerald-950 transition duration-300 hover:-translate-y-1 hover:bg-lime-200 hover:shadow-[0_12px_30px_rgba(190,242,100,0.2)]"
            >
              Return to Hospital
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="border-t border-emerald-100 bg-[#f7fff9] px-6 py-8 text-center">

        <p className="text-xs tracking-wide text-emerald-950/45">
          Anjaneya Hospital • Advanced Diagnostics
        </p>

      </footer>

    </main>
  );
}