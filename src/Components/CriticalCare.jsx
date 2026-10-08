import React from "react";
import { Link } from "react-router-dom";

const services = [
  "ICU Care",
  "Advanced Patient Monitoring",
  "Ventilator Support",
  "Post-Surgical Critical Care",
  "Neurological Critical Care",
  "Emergency Stabilization",
];

const features = [
  "24/7 Specialist Monitoring",
  "Advanced ICU Equipment",
  "Multidisciplinary Medical Team",
  "Continuous Vital Monitoring",
  "Infection Control",
  "Family Communication Support",
];

export default function CriticalCare() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          BACKGROUND GLOW
      ===================================================== */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">

        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-200/25 blur-[140px]" />

        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-green-200/20 blur-[160px]" />

        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-lime-200/20 blur-[150px]" />

      </div>


      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative min-h-[80vh] overflow-hidden bg-[#073b23]">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1800&q=85"
          alt="Critical Care"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />

        {/* Green Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,45,25,0.95)_0%,rgba(5,79,40,0.84)_48%,rgba(8,83,45,0.45)_100%)]" />

        {/* Green Glow */}
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-emerald-400/15 blur-[130px]" />


        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl items-center px-5 py-20 md:px-10">

          <div className="max-w-4xl text-white">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-lime-200 backdrop-blur-xl">

              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-lime-300 shadow-[0_0_15px_rgba(190,242,100,0.8)]" />

              Critical Care

            </div>


            {/* Heading */}
            <h1 className="text-5xl font-black leading-[1.05] tracking-tight md:text-7xl">

              Intensive care.

              <br />

              <span className="bg-gradient-to-r from-lime-300 via-emerald-300 to-green-300 bg-clip-text text-transparent">
                Constant attention.
              </span>

            </h1>


            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-emerald-50/90 md:text-lg">
              Specialized critical care for patients requiring continuous
              monitoring, advanced support, and expert medical attention in a
              safe and controlled environment.
            </p>


            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="tel:07947422163"
                className="rounded-full bg-gradient-to-r from-emerald-400 to-green-500 px-7 py-3.5 font-semibold text-white shadow-[0_12px_35px_rgba(16,185,129,0.28)] transition duration-300 hover:-translate-y-1 hover:from-emerald-300 hover:to-green-400 hover:shadow-[0_18px_45px_rgba(16,185,129,0.38)]"
              >
                Contact Critical Care
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Explore Services
              </a>

            </div>

          </div>

        </div>


        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f7fff9] to-transparent" />

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10">

        <div className="rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-[0_15px_45px_rgba(16,185,129,0.06)] md:p-12">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left */}
            <div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
                Critical Care
              </p>

              <h2 className="mt-3 text-4xl font-black leading-tight text-emerald-950 md:text-5xl">

                Advanced care when{" "}

                <span className="text-emerald-500">
                  every moment matters.
                </span>

              </h2>

            </div>


            {/* Right */}
            <p className="leading-8 text-emerald-950/60">
              Critical care provides specialized medical treatment for
              seriously ill patients who need close observation and advanced
              support. Our approach combines experienced professionals,
              continuous monitoring, and modern medical equipment.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}
      <section
        id="services"
        className="relative z-10 bg-[#effcf3] px-5 py-20 md:px-10"
      >

        {/* Decorative Glow */}
        <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-80 w-80 rounded-full bg-lime-200/30 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-12">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
              Specialized Services
            </p>

            <h2 className="mt-3 text-4xl font-black text-emerald-950 md:text-6xl">

              Critical Care{" "}

              <span className="text-emerald-500">
                Services
              </span>

            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-emerald-950/60">
              Comprehensive critical care services designed to support patients
              who require intensive medical observation and treatment.
            </p>

          </div>


          {/* Service Cards */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (

              <div
                key={service}
                className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-7 shadow-[0_10px_30px_rgba(16,185,129,0.05)] transition duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)]"
              >

                {/* Hover Glow */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-200/30 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative">

                  {/* Top */}
                  <div className="flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 text-2xl transition duration-300 group-hover:bg-emerald-500 group-hover:text-white">
                      🏥
                    </div>

                    <span className="text-sm font-bold tracking-widest text-emerald-500/40">
                      0{index + 1}
                    </span>

                  </div>


                  {/* Title */}
                  <h3 className="mt-7 text-xl font-bold text-emerald-950 transition duration-300 group-hover:text-emerald-700">
                    {service}
                  </h3>


                  {/* Description */}
                  <p className="mt-3 text-sm leading-7 text-emerald-950/55">
                    Specialized support with continuous clinical observation,
                    advanced equipment, and personalized medical management.
                  </p>


                  {/* Divider */}
                  <div className="mt-6 h-[2px] w-10 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300 transition-all duration-500 group-hover:w-20" />


                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald-500">
                    Specialized Support
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          APPROACH
      ===================================================== */}
      <section className="relative z-10 px-5 py-20 md:px-10">

        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-12">

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
              Our Approach
            </p>

            <h2 className="mt-3 text-4xl font-black text-emerald-950 md:text-6xl">

              Focused on{" "}

              <span className="bg-gradient-to-r from-emerald-500 to-green-400 bg-clip-text text-transparent">
                patient safety.
              </span>

            </h2>

          </div>


          {/* Features */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => (

              <div
                key={feature}
                className="group flex items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-[0_8px_25px_rgba(16,185,129,0.04)] transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_15px_35px_rgba(16,185,129,0.09)]"
              >

                {/* Check */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition duration-300 group-hover:bg-emerald-500 group-hover:text-white">
                  ✓
                </div>


                <div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500/50">
                    0{index + 1}
                  </span>

                  <p className="mt-1 font-semibold text-emerald-950">
                    {feature}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          MONITORING SECTION
      ===================================================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-10">

        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-green-50 p-8 shadow-[0_15px_50px_rgba(16,185,129,0.06)] md:p-14">

          {/* Glow */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/30 blur-[100px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">

            {/* Left */}
            <div>

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl shadow-[0_0_30px_rgba(16,185,129,0.10)]">
                ❤️
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">
                Continuous Monitoring
              </p>

              <h2 className="mt-3 text-4xl font-black text-emerald-950 md:text-5xl">

                Care that never{" "}

                <span className="text-emerald-500">
                  loses focus.
                </span>

              </h2>

              <p className="mt-5 leading-8 text-emerald-950/60">
                Patients in critical care require close observation. Our
                multidisciplinary team works together to monitor vital
                functions and respond to changing clinical needs.
              </p>

            </div>


            {/* Monitoring Items */}
            <div className="grid gap-3 sm:grid-cols-2">

              {[
                "Heart Rate",
                "Blood Pressure",
                "Oxygen Levels",
                "Respiratory Status",
                "Neurological Status",
                "Patient Response",
              ].map((item, index) => (

                <div
                  key={item}
                  className="group rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition duration-300 hover:border-emerald-300 hover:bg-emerald-50"
                >

                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    0{index + 1}
                  </p>

                  <p className="mt-2 text-sm font-semibold text-emerald-950 transition group-hover:text-emerald-700">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 py-20 md:px-10">

        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-800 to-[#064e3b] p-10 text-center text-white shadow-[0_25px_70px_rgba(16,185,129,0.15)] md:p-16">

          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-48 w-48 -translate-x-1/2 rounded-full bg-emerald-400/15 blur-[90px]" />

          <div className="relative">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
              🏥
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.3em] text-lime-300">
              Expert Critical Care
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">

              Expert care when{" "}

              <span className="text-lime-300">
                it matters most.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50/75">
              Anjaneya Hospital provides specialized critical care supported
              by experienced medical professionals and continuous patient
              monitoring.
            </p>


            {/* Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <a
                href="tel:07947422163"
                className="rounded-full bg-lime-300 px-8 py-3.5 font-semibold text-emerald-950 shadow-[0_0_30px_rgba(190,242,100,0.15)] transition duration-300 hover:-translate-y-1 hover:bg-lime-200"
              >
                Call Critical Care
              </a>

              <Link
                to="/"
                className="rounded-full border border-white/25 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Return Home
              </Link>

            </div>


            {/* Divider */}
            <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-lime-300/40 to-transparent" />

            <p className="mt-6 text-xs text-emerald-100/50">
              For medical emergencies, contact emergency medical services
              immediately.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="relative z-10 border-t border-emerald-100 bg-[#f7fff9] px-5 py-8 text-center">

        <p className="text-xs tracking-wide text-emerald-950/45">
          Anjaneya Hospital • Critical Care Services
        </p>

      </footer>

    </main>
  );
}