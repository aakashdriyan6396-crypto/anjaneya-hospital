
import React from "react";
import { Link } from "react-router-dom";

const conditions = [
  {
    title: "Brain Tumors",
    text: "Specialized surgical evaluation and treatment for benign and malignant brain tumors.",
    icon: "🧠",
  },
  {
    title: "Spine Disorders",
    text: "Advanced surgical care for spinal problems, nerve compression and complex spine conditions.",
    icon: "🦴",
  },
  {
    title: "Head Injuries",
    text: "Emergency neurosurgical management for traumatic brain injuries and head trauma.",
    icon: "🩺",
  },
  {
    title: "Stroke Surgery",
    text: "Specialist evaluation and surgical management of selected complex stroke conditions.",
    icon: "❤️",
  },
  {
    title: "Spinal Cord Disorders",
    text: "Diagnosis and surgical treatment for conditions affecting the spinal cord and nerves.",
    icon: "🔬",
  },
  {
    title: "Hydrocephalus",
    text: "Surgical treatment options for abnormal accumulation of fluid around the brain.",
    icon: "💧",
  },
];

const procedures = [
  "Brain tumor surgery",
  "Spine surgery",
  "Minimally invasive spine procedures",
  "Head injury surgery",
  "Cranial surgery",
  "Spinal cord surgery",
  "Nerve decompression",
  "Hydrocephalus procedures",
];

const benefits = [
  {
    number: "01",
    title: "Specialist Expertise",
    text: "Experienced neurosurgical care focused on complex brain, spine and nervous system conditions.",
  },
  {
    number: "02",
    title: "Advanced Facilities",
    text: "Modern hospital infrastructure designed to support accurate diagnosis, surgery and recovery.",
  },
  {
    number: "03",
    title: "Patient-Centred Care",
    text: "Clear communication, personalized treatment planning and continuous support throughout your care.",
  },
];

function Neurosurgery() {
  const scrollToAppointment = () => {
    window.location.href = "/#appointment";
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4fbf6] text-[#123524]">

      {/* =====================================================
          LIGHT GREEN BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-200/40 blur-[120px]" />
        <div className="absolute right-0 top-[35%] h-[500px] w-[500px] rounded-full bg-emerald-200/30 blur-[140px]" />
        <div className="absolute bottom-0 left-[35%] h-96 w-96 rounded-full bg-lime-200/30 blur-[120px]" />
      </div>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative min-h-[78vh] overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-[#f0fdf4]/95 via-[#ecfdf5]/90 to-[#d1fae5]/75" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(34,197,94,0.15),transparent_35%)]" />

        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-5 py-32 md:px-8">

          <div className="max-w-4xl">

            {/* BREADCRUMB */}

            <div className="mb-7 flex items-center gap-2 text-xs font-bold text-green-900/50">

              <Link
                to="/"
                className="transition hover:text-green-700"
              >
                Home
              </Link>

              <span>/</span>

              <span className="text-green-700">
                Neurosurgery
              </span>

            </div>

            {/* BADGE */}

            <div className="inline-flex items-center gap-2 rounded-full border border-green-600/15 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-xl">

              <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.7)]" />

              <span className="text-[10px] font-black tracking-[0.2em] text-green-800">
                ANJANEYA NEURO CENTRE
              </span>

            </div>

            {/* MAIN TITLE */}

            <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-[-0.055em] text-[#123524] sm:text-6xl md:text-7xl">

              Neurosurgery

              <br />

              <span className="text-green-600">
                with precision.
              </span>

            </h1>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-2xl text-base leading-8 text-green-950/65 md:text-lg">
              Advanced surgical treatment for brain, spine and nervous
              system conditions with specialist care, modern facilities
              and a patient-first approach.
            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <button
                onClick={scrollToAppointment}
                className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-7 py-4 text-sm font-black text-white shadow-[0_10px_30px_rgba(34,197,94,0.20)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(34,197,94,0.30)]"
              >
                Book Neurosurgery Consultation
              </button>

              <a
                href="tel:07947422163"
                className="rounded-2xl border border-green-600/20 bg-white/80 px-7 py-4 text-center text-sm font-black text-green-800 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:bg-green-50"
              >
                Call 07947422163
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">

          <div>

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              NEUROSURGICAL CARE
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.04em] text-[#123524] md:text-5xl">

              Expert care for the brain,

              <span className="text-green-600">
                {" "}spine and nerves.
              </span>

            </h2>

          </div>

          <div className="rounded-[2rem] border border-green-600/10 bg-white p-7 shadow-[0_15px_50px_rgba(20,83,45,0.06)] backdrop-blur-xl md:p-9">

            <p className="text-base leading-8 text-green-950/60">
              Neurosurgery is a specialized medical field focused on
              conditions affecting the brain, spinal cord, spine and
              peripheral nerves. At Anjaneya Super Speciality Hospital
              & Neuro Centre, patients receive individualized treatment
              planning supported by specialist expertise and modern
              hospital facilities.
            </p>

            <p className="mt-5 text-base leading-8 text-green-950/60">
              From emergency neurological conditions to planned surgical
              procedures, our approach focuses on accurate assessment,
              appropriate treatment and continuous patient care.
            </p>

          </div>

        </div>
      </section>

      {/* =====================================================
          CONDITIONS
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              CONDITIONS WE TREAT
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">

              Specialized treatment for

              <span className="text-green-600/60">
                {" "}complex conditions.
              </span>

            </h2>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {conditions.map((condition) => (

              <div
                key={condition.title}
                className="group rounded-[2rem] border border-green-600/10 bg-white p-7 shadow-[0_10px_40px_rgba(20,83,45,0.05)] transition duration-500 hover:-translate-y-2 hover:border-green-500/30 hover:bg-green-50/60 hover:shadow-[0_20px_60px_rgba(34,197,94,0.14)]"
              >

                <div className="flex items-start justify-between">

                  <div className="grid h-14 w-14 place-items-center rounded-2xl border border-green-500/10 bg-green-100 text-2xl transition duration-500 group-hover:scale-110 group-hover:bg-green-200">
                    {condition.icon}
                  </div>

                  <span className="grid h-9 w-9 place-items-center rounded-full border border-green-500/10 bg-green-50 text-green-600 transition duration-500 group-hover:rotate-45 group-hover:border-green-500/30">
                    ↗
                  </span>

                </div>

                <h3 className="mt-8 text-xl font-black text-green-800">
                  {condition.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-green-950/55">
                  {condition.text}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          PROCEDURES
      ===================================================== */}

      <section className="relative overflow-hidden border-y border-green-600/10 bg-[#e7f8ed] px-5 py-20 md:px-8 lg:py-28">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-green-300/25 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          <div>

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              SURGICAL SERVICES
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">

              Advanced procedures.

              <br />

              <span className="text-green-600">
                Focused expertise.
              </span>

            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-green-950/55">
              Our neurosurgical services cover a broad range of brain,
              spine and nervous-system conditions, with treatment plans
              based on each patient's clinical needs.
            </p>

            <button
              onClick={scrollToAppointment}
              className="mt-8 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]"
            >
              Consult Our Team
            </button>

          </div>

          <div className="grid gap-3 sm:grid-cols-2">

            {procedures.map((procedure, index) => (

              <div
                key={procedure}
                className="flex items-center gap-4 rounded-2xl border border-green-600/10 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-white hover:shadow-md"
              >

                <span className="text-xs font-black text-green-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-semibold text-green-950/75">
                  {procedure}
                </span>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="px-5 py-20 md:px-8 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              WHY CHOOSE ANJANEYA
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">

              Care designed around

              <span className="text-green-600/60">
                {" "}you.
              </span>

            </h2>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">

            {benefits.map((benefit) => (

              <div
                key={benefit.number}
                className="group rounded-[2rem] border border-green-600/10 bg-white p-8 shadow-[0_10px_40px_rgba(20,83,45,0.05)] transition duration-500 hover:-translate-y-2 hover:border-green-500/30 hover:bg-green-50/60 hover:shadow-[0_20px_60px_rgba(34,197,94,0.12)]"
              >

                <span className="text-sm font-black text-green-600">
                  {benefit.number}
                </span>

                <h3 className="mt-12 text-2xl font-black text-green-800">
                  {benefit.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-green-950/55">
                  {benefit.text}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="px-5 pb-20 md:px-8 lg:pb-28">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-green-600/15 bg-gradient-to-br from-green-100 via-emerald-50 to-white">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-green-300/30 blur-[100px]" />

          <div className="relative flex flex-col justify-between gap-8 p-8 md:p-12 lg:flex-row lg:items-center lg:p-14">

            <div>

              <p className="text-xs font-black tracking-[0.25em] text-green-600">
                NEED SPECIALIST CARE?
              </p>

              <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">

                Speak with our

                <span className="text-green-600">
                  {" "}neurosurgery team.
                </span>

              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-green-950/55">
                Contact Anjaneya Super Speciality Hospital & Neuro Centre
                for consultation and appointment information.
              </p>

            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">

              <button
                onClick={scrollToAppointment}
                className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]"
              >
                Book Consultation
              </button>

              <a
                href="tel:07947422163"
                className="rounded-xl border border-green-500/20 bg-white/70 px-6 py-4 text-center text-sm font-black text-green-700 transition hover:-translate-y-1 hover:border-green-500/40 hover:bg-green-50"
              >
                07947422163
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* =====================================================
          LOCATION
      ===================================================== */}

      <section className="border-t border-green-600/10 bg-[#e5f7eb] px-5 py-12 md:px-8">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>

            <p className="text-xs font-black tracking-[0.2em] text-green-700">
              ANJANEYA SUPER SPECIALITY HOSPITAL & NEURO CENTRE
            </p>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-green-950/50">
              A-1, 2, 3, Opposite BSNL Office, Shrdhapuri, Phase 2,
              Meerut Bypass, Kanker Khera, Meerut-250001,
              Uttar Pradesh
            </p>

          </div>

          <a
            href="tel:07947422163"
            className="shrink-0 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)]"
          >
            Call 07947422163
          </a>

        </div>

      </section>

    </main>
  );
}

export default Neurosurgery;

