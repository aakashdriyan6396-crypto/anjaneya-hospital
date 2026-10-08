
import React from "react";
import { Link } from "react-router-dom";

const conditions = [
  "Epilepsy",
  "Migraine",
  "Parkinson's Disease",
  "Stroke",
  "Memory Disorders",
  "Nerve Disorders",
  "Multiple Sclerosis",
  "Movement Disorders",
];

const services = [
  "Neurological Consultation",
  "Stroke Evaluation",
  "Epilepsy Management",
  "Headache Treatment",
  "Movement Disorder Care",
  "Nerve & Muscle Evaluation",
];

export default function Neurology() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4fbf6] text-[#123524]">

      {/* =====================================================
          LIGHT GREEN BACKGROUND GLOW
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-200/40 blur-[120px]" />

        <div className="absolute right-0 top-[35%] h-[500px] w-[500px] rounded-full bg-emerald-200/30 blur-[140px]" />

        <div className="absolute bottom-0 left-[35%] h-96 w-96 rounded-full bg-lime-200/30 blur-[120px]" />
      </div>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[75vh] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1800&q=85"
          alt="Neurology"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#f0fdf4]/95 via-[#ecfdf5]/90 to-[#d1fae5]/75" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(34,197,94,0.16),transparent_35%)]" />

        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 py-24 md:px-8">

          <div className="max-w-3xl">

            {/* BREADCRUMB */}

            <div className="mb-7 flex items-center gap-2 text-xs font-bold text-green-900/50">

              <Link
                to="/"
                className="transition hover:text-green-700"
              >
                Home
              </Link>

              <span>/</span>

              <span className="text-green-600">
                Neurology
              </span>

            </div>

            {/* BADGE */}

            <div className="inline-flex items-center gap-2 rounded-full border border-green-600/15 bg-white/75 px-4 py-2 shadow-sm backdrop-blur-xl">

              <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.7)]" />

              <span className="text-[10px] font-black tracking-[0.2em] text-green-800">
                ANJANEYA NEUROLOGY
              </span>

            </div>

            {/* TITLE */}

            <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-[-0.055em] text-[#123524] sm:text-6xl md:text-7xl">

              Understand your brain.

              <br />

              <span className="text-green-600">
                Protect your future.
              </span>

            </h1>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-2xl text-lg leading-8 text-green-950/65">

              Specialized neurological care for brain, nerve
              and nervous system conditions with personalized
              diagnosis and treatment.

            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="tel:07947422163"
                className="rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 font-semibold text-white shadow-[0_10px_30px_rgba(34,197,94,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(34,197,94,0.28)]"
              >
                Call 07947422163
              </a>

              <Link
                to="/neurosurgery"
                className="rounded-full border border-green-600/20 bg-white/75 px-8 py-4 font-semibold text-green-800 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:bg-green-50"
              >
                Neurosurgery
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          CONDITIONS
      ===================================================== */}

      <section className="px-6 py-24 md:px-8">

        <div className="mx-auto max-w-7xl">

          <p className="font-semibold uppercase tracking-widest text-green-600">
            Neurological Conditions
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">
            Conditions we manage.
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {conditions.map((condition, index) => (

              <div
                key={condition}
                className="group rounded-3xl border border-green-600/10 bg-white p-7 shadow-[0_10px_35px_rgba(20,83,45,0.05)] transition duration-500 hover:-translate-y-2 hover:border-green-500/25 hover:bg-green-50/60 hover:shadow-[0_20px_50px_rgba(34,197,94,0.12)]"
              >

                <span className="text-sm font-black text-green-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-4 text-xl font-bold text-green-900">
                  {condition}
                </h3>

                <div className="mt-6 h-1 w-8 rounded-full bg-green-500 transition-all duration-500 group-hover:w-16" />

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section className="relative overflow-hidden border-y border-green-600/10 bg-[#e7f8ed] px-6 py-24 md:px-8">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-green-300/25 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <p className="font-semibold uppercase tracking-widest text-green-600">
            What We Offer
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">
            Neurology Services
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (

              <div
                key={service}
                className="group rounded-3xl border border-green-600/10 bg-white/80 p-7 shadow-sm backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-green-500/30 hover:bg-white hover:shadow-[0_20px_50px_rgba(34,197,94,0.12)]"
              >

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 font-bold text-green-600 transition duration-300 group-hover:scale-110 group-hover:bg-green-500 group-hover:text-white">
                  +
                </div>

                <span className="text-xs font-black tracking-widest text-green-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-2 text-xl font-bold text-green-900">
                  {service}
                </h3>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-6 py-24 md:px-8">

        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-green-600/15 bg-gradient-to-br from-green-100 via-emerald-50 to-white p-10 text-center shadow-[0_20px_70px_rgba(20,83,45,0.06)] md:p-16">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-300/25 blur-[100px]" />

          <div className="relative">

            <p className="font-semibold uppercase tracking-[0.25em] text-green-600">
              Expert Neurological Care
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">
              Take care of your neurological health.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-green-950/55">
              Speak with our neurological specialists for
              professional evaluation and treatment.
            </p>

            <a
              href="tel:07947422163"
              className="mt-8 inline-block rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 font-semibold text-white shadow-[0_10px_30px_rgba(34,197,94,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(34,197,94,0.28)]"
            >
              Book Consultation
            </a>

          </div>

        </div>

      </section>

      {/* =====================================================
          BOTTOM GREEN STRIP
      ===================================================== */}

      <section className="border-t border-green-600/10 bg-[#e5f7eb] px-6 py-10 md:px-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

          <div>

            <p className="text-xs font-black tracking-[0.2em] text-green-700">
              ANJANEYA SUPER SPECIALITY HOSPITAL & NEURO CENTRE
            </p>

            <p className="mt-2 text-sm text-green-950/50">
              Specialized neurological care with a patient-first approach.
            </p>

          </div>

          <a
            href="tel:07947422163"
            className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]"
          >
            Call 07947422163
          </a>

        </div>

      </section>

    </main>
  );
}

