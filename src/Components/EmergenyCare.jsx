import React from "react";
import { Link } from "react-router-dom";

const emergencyServices = [
  "24/7 Emergency Response",
  "Trauma Management",
  "Stroke Emergency Care",
  "Head Injury Management",
  "Cardiac Emergencies",
  "Critical Patient Stabilization",
];

const facilities = [
  "Emergency Doctors",
  "Rapid Diagnostic Support",
  "Advanced Monitoring",
  "Critical Care Support",
  "Emergency Surgery",
  "Ambulance Coordination",
];

export default function EmergencyCare() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[75vh] overflow-hidden bg-[#073b23]">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1800&q=85"
          alt="Emergency Care"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Green Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,45,25,0.94)_0%,rgba(5,79,40,0.78)_45%,rgba(8,83,45,0.42)_100%)]" />

        {/* Soft Green Glow */}
        <div className="absolute left-[-120px] top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-emerald-400/20 blur-[120px]" />

        <div className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 py-20">

          <div className="max-w-3xl text-white">

            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-5 py-2 backdrop-blur-md">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-lime-300" />

              <p className="text-xs font-bold tracking-[0.28em] text-lime-200">
                24/7 EMERGENCY CARE
              </p>
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">

              Fast care.
              <br />

              <span className="text-lime-300">
                When every second matters.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/90 md:text-xl">
              Immediate medical attention for emergencies,
              trauma and life-threatening conditions.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="tel:07947422163"
                className="group rounded-full bg-emerald-500 px-8 py-4 font-bold text-white shadow-[0_12px_35px_rgba(16,185,129,0.28)] transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_18px_45px_rgba(16,185,129,0.38)]"
              >
                <span className="mr-2">🚨</span>
                Emergency: 07947422163
              </a>

              <Link
                to="/"
                className="rounded-full border border-white/25 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Back to Home
              </Link>

            </div>

          </div>

        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#f7fff9] to-transparent" />
      </section>


      {/* =====================================================
          EMERGENCY SERVICES
      ===================================================== */}
      <section className="relative px-6 py-24">

        {/* Decorative Glow */}
        <div className="pointer-events-none absolute left-[-150px] top-20 h-[320px] w-[320px] rounded-full bg-emerald-200/30 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Label */}
          <p className="font-semibold uppercase tracking-[0.22em] text-emerald-600">
            Emergency Services
          </p>

          {/* Heading */}
          <h2 className="mt-3 max-w-2xl text-4xl font-bold leading-tight text-emerald-950 md:text-5xl">
            Immediate medical support.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-950/60">
            Our emergency team is prepared to respond quickly
            to urgent medical situations and stabilize critical patients.
          </p>


          {/* Cards */}
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {emergencyServices.map((service, index) => (
              <div
                key={service}
                className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-7 shadow-[0_10px_30px_rgba(16,185,129,0.05)] transition duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)]"
              >

                {/* Green Hover Glow */}
                <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-emerald-200/30 blur-2xl opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Number */}
                <span className="relative text-sm font-bold tracking-[0.2em] text-emerald-500">
                  0{index + 1}
                </span>

                {/* Title */}
                <h3 className="relative mt-4 text-xl font-bold text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                  {service}
                </h3>

                {/* Bottom line */}
                <div className="mt-7 h-[2px] w-10 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 transition-all duration-500 group-hover:w-20" />

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          FACILITIES
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#effcf3] px-6 py-24">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[350px] w-[350px] rounded-full bg-lime-200/30 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-[-120px] left-[-100px] h-[300px] w-[300px] rounded-full bg-emerald-200/30 blur-[110px]" />


        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="max-w-2xl">

            <p className="font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Advanced Support
            </p>

            <h2 className="mt-3 text-4xl font-bold text-emerald-950 md:text-5xl">
              Emergency Facilities
            </h2>

            <p className="mt-5 text-lg leading-8 text-emerald-950/60">
              Reliable medical infrastructure designed to support
              patients during urgent and critical situations.
            </p>

          </div>


          {/* Facilities */}
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {facilities.map((item, index) => (
              <div
                key={item}
                className="group flex items-center rounded-2xl border border-emerald-100 bg-white p-6 font-semibold text-emerald-950 shadow-[0_8px_25px_rgba(16,185,129,0.05)] transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-emerald-50 hover:shadow-[0_15px_35px_rgba(16,185,129,0.1)]"
              >

                {/* Check */}
                <span className="mr-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition duration-300 group-hover:bg-emerald-500 group-hover:text-white">
                  ✓
                </span>

                <span className="transition duration-300 group-hover:text-emerald-700">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          EMERGENCY CTA
      ===================================================== */}
      <section className="px-6 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-[#064e3b] px-8 py-12 text-white shadow-[0_25px_70px_rgba(16,185,129,0.15)] md:px-14 md:py-14">

            {/* Glow */}
            <div className="absolute right-[-80px] top-[-80px] h-[280px] w-[280px] rounded-full bg-emerald-400/20 blur-[100px]" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

              <div>

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
                  Need Immediate Help?
                </p>

                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Emergency assistance is available 24/7.
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-emerald-50/75">
                  Contact our emergency team for immediate assistance
                  with urgent medical situations.
                </p>

              </div>

              <a
                href="tel:07947422163"
                className="shrink-0 rounded-full bg-lime-300 px-7 py-4 font-bold text-emerald-950 transition duration-300 hover:-translate-y-1 hover:bg-lime-200"
              >
                Call Emergency
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}