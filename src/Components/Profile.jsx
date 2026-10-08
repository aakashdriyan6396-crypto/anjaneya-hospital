import React from "react";
import { Link } from "react-router-dom";
import Dr from "../assets/Dr.png";

export default function Profile() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#073b23]">

        {/* Background Glow */}
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-emerald-400/20 blur-[130px]" />

        <div className="absolute -bottom-40 right-[-100px] h-[420px] w-[420px] rounded-full bg-lime-300/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-28 md:px-10">

          {/* Back */}
          <Link
            to="/doctors"
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-white/5
              px-5
              py-2.5
              text-sm
              font-semibold
              text-white
              backdrop-blur-md
              transition
              duration-300
              hover:-translate-y-1
              hover:bg-white/10
            "
          >
            ← Back to Doctors
          </Link>


          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

            {/* =================================================
                DOCTOR IMAGE
            ================================================= */}
            <div className="relative mx-auto w-full max-w-md">

              {/* Glow */}
              <div
                className="
                  absolute
                  -inset-5
                  rounded-[2.5rem]
                  bg-emerald-400/20
                  blur-2xl
                "
              />

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[2.5rem]
                  border
                  border-white/15
                  bg-white/10
                  p-2
                  shadow-[0_30px_80px_rgba(0,0,0,0.25)]
                  backdrop-blur-xl
                "
              >

                <div className="relative h-[500px] overflow-hidden rounded-[2rem]">

                  <img
                    src={Dr}
                    alt="Dr. Bhawana Tomar"
                    className="
                      h-full
                      w-full
                      object-cover
                      object-top
                    "
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-emerald-950/70
                      via-transparent
                      to-transparent
                    "
                  />

                  {/* Badge */}
                  <div className="absolute left-5 top-5">

                    <div
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/20
                        bg-emerald-950/40
                        px-4
                        py-2
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.18em]
                        text-lime-200
                        backdrop-blur-md
                      "
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                      ANJANEYA SPECIALIST
                    </div>

                  </div>

                  {/* Bottom Label */}
                  <div className="absolute bottom-5 left-5 right-5">

                    <div
                      className="
                        rounded-2xl
                        border
                        border-white/15
                        bg-emerald-950/65
                        px-5
                        py-4
                        backdrop-blur-xl
                      "
                    >

                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">
                        Specialist Care
                      </p>

                      <p className="mt-1 text-sm text-white/75">
                        Neurologist
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                INTRO
            ================================================= */}
            <div className="text-white">

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.3em]
                  text-lime-300
                "
              >
                ANJANEYA SPECIALIST
              </p>

              <h1
                className="
                  mt-5
                  text-5xl
                  font-black
                  leading-[0.95]
                  tracking-tight
                  md:text-7xl
                "
              >
                Dr. Bhawana
                <br />
                <span className="text-lime-300">
                  Tomar
                </span>
              </h1>

              <p className="mt-6 text-xl font-medium text-emerald-100">
                Neurologist
              </p>

              <div className="mt-5 flex flex-wrap gap-3">

                <span
                  className="
                    rounded-full
                    border
                    border-emerald-300/25
                    bg-emerald-300/10
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-emerald-100
                    backdrop-blur-md
                  "
                >
                  MD
                </span>

                <span
                  className="
                    rounded-full
                    border
                    border-emerald-300/25
                    bg-emerald-300/10
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-emerald-100
                    backdrop-blur-md
                  "
                >
                  DM
                </span>

                <span
                  className="
                    rounded-full
                    border
                    border-emerald-300/25
                    bg-emerald-300/10
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-emerald-100
                    backdrop-blur-md
                  "
                >
                  LLB
                </span>

              </div>

              <p className="mt-7 max-w-2xl text-base leading-8 text-emerald-50/70 md:text-lg">
                Meet Dr. Bhawana Tomar, Neurologist at Anjaneya
                Hospital. Her professional qualifications include MD,
                DM and LLB.
              </p>


              {/* Buttons */}
              <div className="mt-9 flex flex-wrap gap-4">

                <a
                  href="tel:07947422163"
                  className="
                    rounded-full
                    bg-lime-300
                    px-7
                    py-4
                    font-bold
                    text-emerald-950
                    shadow-[0_12px_35px_rgba(190,242,100,0.15)]
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:bg-lime-200
                  "
                >
                  Call Hospital
                </a>

                <Link
                  to="/#appointment"
                  className="
                    rounded-full
                    border
                    border-white/25
                    bg-white/5
                    px-7
                    py-4
                    font-semibold
                    text-white
                    backdrop-blur-md
                    transition
                    duration-300
                    hover:-translate-y-1
                    hover:bg-white/10
                  "
                >
                  Book Appointment
                </Link>

              </div>

            </div>

          </div>

        </div>


        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f7fff9] to-transparent" />

      </section>


      {/* =====================================================
          PROFESSIONAL INFORMATION
      ===================================================== */}
      <section className="relative px-5 py-24 md:px-10">

        {/* Background Glow */}
        <div className="pointer-events-none absolute right-[-100px] top-10 h-80 w-80 rounded-full bg-emerald-200/25 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid gap-6 lg:grid-cols-3">

            {/* Specialty */}
            <div
              className="
                group
                rounded-[2rem]
                border
                border-emerald-100
                bg-white
                p-8
                shadow-[0_10px_35px_rgba(16,185,129,0.05)]
                transition
                duration-500
                hover:-translate-y-2
                hover:border-emerald-300
                hover:shadow-[0_20px_50px_rgba(16,185,129,0.10)]
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-50
                  text-2xl
                  text-emerald-600
                  transition
                  duration-300
                  group-hover:bg-emerald-500
                  group-hover:text-white
                "
              >
                🧠
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-emerald-500">
                Specialty
              </p>

              <h2 className="mt-2 text-2xl font-black text-emerald-950">
                Neurologist
              </h2>

              <p className="mt-3 leading-7 text-emerald-950/55">
                Specialist medical care in neurology.
              </p>

            </div>


            {/* Qualifications */}
            <div
              className="
                group
                rounded-[2rem]
                border
                border-emerald-100
                bg-white
                p-8
                shadow-[0_10px_35px_rgba(16,185,129,0.05)]
                transition
                duration-500
                hover:-translate-y-2
                hover:border-emerald-300
                hover:shadow-[0_20px_50px_rgba(16,185,129,0.10)]
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-50
                  text-xl
                  font-black
                  text-emerald-600
                  transition
                  duration-300
                  group-hover:bg-emerald-500
                  group-hover:text-white
                "
              >
                ✓
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-emerald-500">
                Qualifications
              </p>

              <h2 className="mt-2 text-2xl font-black text-emerald-950">
                MD, DM, LLB
              </h2>

              <p className="mt-3 leading-7 text-emerald-950/55">
                Professional qualifications listed for Dr. Bhawana Tomar.
              </p>

            </div>


            {/* Care */}
            <div
              className="
                group
                rounded-[2rem]
                border
                border-emerald-100
                bg-white
                p-8
                shadow-[0_10px_35px_rgba(16,185,129,0.05)]
                transition
                duration-500
                hover:-translate-y-2
                hover:border-emerald-300
                hover:shadow-[0_20px_50px_rgba(16,185,129,0.10)]
              "
            >

              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-50
                  text-xl
                  text-emerald-600
                  transition
                  duration-300
                  group-hover:bg-emerald-500
                  group-hover:text-white
                "
              >
                ✦
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-emerald-500">
                Care
              </p>

              <h2 className="mt-2 text-2xl font-black text-emerald-950">
                Specialist Care
              </h2>

              <p className="mt-3 leading-7 text-emerald-950/55">
                Consult the hospital for specialist medical care.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          APPOINTMENT CTA
      ===================================================== */}
      <section className="px-5 pb-24 md:px-10">

        <div
          className="
            relative
            mx-auto
            max-w-6xl
            overflow-hidden
            rounded-[2rem]
            bg-gradient-to-br
            from-emerald-900
            via-emerald-800
            to-[#064e3b]
            p-10
            text-center
            text-white
            shadow-[0_25px_70px_rgba(16,185,129,0.15)]
            md:p-16
          "
        >

          {/* Glow */}
          <div className="absolute left-1/2 top-[-80px] h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-[100px]" />

          <div className="relative">

            <p className="text-xs font-bold uppercase tracking-[0.28em] text-lime-300">
              Specialist Care
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Consult Dr. Bhawana
              <br />
              <span className="text-lime-300">
                Tomar
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50/70">
              Contact Anjaneya Hospital to enquire about
              specialist consultation and appointments.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <a
                href="tel:07947422163"
                className="
                  rounded-full
                  bg-lime-300
                  px-8
                  py-4
                  font-bold
                  text-emerald-950
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:bg-lime-200
                "
              >
                Call 07947422163
              </a>

              <Link
                to="/#appointment"
                className="
                  rounded-full
                  border
                  border-white/25
                  bg-white/5
                  px-8
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-md
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:bg-white/10
                "
              >
                Book Appointment
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="border-t border-emerald-100 bg-[#f7fff9] px-5 py-8 text-center">

        <p className="text-sm font-semibold text-emerald-950/45">
          Anjaneya Super Speciality Hospital & Neuro Centre
        </p>

        <p className="mt-1 text-xs text-emerald-950/30">
          Neurology • Specialist Care • Patient First
        </p>

      </footer>

    </main>
  );
}