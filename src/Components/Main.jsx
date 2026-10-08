
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import Dr from '../assets/Dr.png'
import video from "../assets/video.mp4";
import navbarBg from "../assets/navbarBg.png";
import map from "../assets/map.png";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   DATA
========================================================= */

const services = [
  {
    number: "01",
    title: "Neurosurgery",
    tag: "Neuro Centre",
    text: "Advanced surgical treatment for brain, spine and nervous system conditions with specialist care.",
    path: "/neurosurgery",
  },
  {
    number: "02",
    title: "Neurology",
    tag: "Brain Care",
    text: "Comprehensive neurological diagnosis and treatment for stroke, epilepsy, headaches and other disorders.",
    path: "/neurology",
  },
  {
    number: "03",
    title: "Emergency Care",
    tag: "24 / 7",
    text: "Fast emergency medical support with skilled healthcare teams and rapid-response facilities.",
    path: "/emergency-care",
  },
  {
    number: "04",
    title: "Orthopedics",
    tag: "Bone & Joint",
    text: "Specialized treatment for fractures, joint problems, sports injuries and mobility conditions.",
    path: "/orthopedics",
  },
  {
    number: "05",
    title: "Critical Care",
    tag: "ICU",
    text: "Dedicated intensive care supported by advanced monitoring and experienced critical-care professionals.",
    path: "/critical-care",
  },
  {
    number: "06",
    title: "Diagnostics",
    tag: "Advanced Lab",
    text: "Modern diagnostic services designed to deliver accurate reports for faster clinical decisions.",
    path: "/diagnostics",
  },
];

const doctors = [
  {
    name: "Dr. Bhawana Tomar",
    role: "Neurospecialist",
    image:Dr,
  },
  {
    name: "Dr. Specialist",
    role: "Neurologist",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Consultant",
    role: "Critical Care Specialist",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
  },
];

const articles = [
  {
    date: "OCT 05, 2026",
    category: "NEUROLOGY",
    title: "Understanding the early warning signs of stroke",
    path: "/q1",
  },
  {
    date: "SEP 28, 2026",
    category: "HEALTH",
    title: "Why regular health checkups matter at every age",
    path: "/q2",
  },
  {
    date: "SEP 17, 2026",
    category: "WELLNESS",
    title: "Simple habits for a healthier brain and body",
    path: "/q3",
  },
];

/* =========================================================
   MAIN APP
========================================================= */

function Main() {
  const navRef = useRef(null);
  const statsRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] =
    useState("Neurology");

  /* =======================================================
     GSAP ANIMATIONS
  ======================================================= */

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Navbar */

      if (navRef.current) {
        gsap.fromTo(
          navRef.current,
          {
            y: -30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          }
        );
      }

      /* Hero badge */

      gsap.from(".hero-badge", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1,
      });

      /* Hero content */

      gsap.from(".hero-item", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.25,
      });

      /* Hero video zoom */

      gsap.fromTo(
        ".hero-video",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1.8,
          ease: "power3.out",
        }
      );

      /* Scroll reveal */

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 50,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 83%",
              once: true,
            },
          }
        );
      });

      /* Services */

      gsap.utils.toArray(".service-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 45,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      /* Doctors */

      gsap.utils.toArray(".doctor-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            y: 45,
            opacity: 0,
            scale: 0.96,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      /* Appointment */

      gsap.fromTo(
        ".appointment-box",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".appointment-box",
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  /* =======================================================
     STATISTICS
  ======================================================= */

  useEffect(() => {
    if (!statsRef.current) return;

    const numbers = statsRef.current.querySelectorAll("[data-stat]");

    numbers.forEach((element) => {
      const target = Number(element.dataset.stat);

      const counter = {
        value: 0,
      };

      gsap.to(counter, {
        value: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
          once: true,
        },
        onUpdate: () => {
          element.textContent = Math.floor(counter.value);
        },
      });
    });
  }, []);

  /* =======================================================
     SCROLL
  ======================================================= */

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4fbf6] text-[#123524]">

      {/* ===================================================
          SOFT GREEN BACKGROUND GLOW
      =================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-200/10 blur-[120px]" />

        <div className="absolute right-0 top-[35%] h-[500px] w-[500px] rounded-full bg-emerald-200/30 blur-[140px]" />

        <div className="absolute bottom-0 left-[35%] h-96 w-96 rounded-full bg-lime-200/30 blur-[120px]" />
      </div>

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <nav
        ref={navRef}
        className="absolute left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8"
      >
        <div
          className="mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-2xl border border-green-600/55 px-4 py-3 shadow-[0_15px_50px_rgba(20,83,45,0.08)] backdrop-blur-xl md:px-5 lg:h-28"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.88), rgba(240,253,244,0.92)), url(${navbarBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* LOGO */}

          <button
            onClick={() => scrollToSection("home")}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-green-500 text-white shadow-lg shadow-green-500/55">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt3dD7JEzqUR7o9ttm45NT88O9rUmV57kDNVPkGsS1l64Wx-CbdkVRqCFo&s=10"
                alt="Anjaneya Hospital"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0 text-left">
              <p className="truncate text-xs font-black tracking-[0.03em] text-green-700 sm:text-sm">
                ANJANEYA
              </p>

              <p className="mt-1 text-[9px] font-bold tracking-[0.13em] text-green-900/45">
                SUPER SPECIALITY HOSPITAL
              </p>
            </div>
          </button>

          {/* DESKTOP NAV */}

          <div className="hidden items-center gap-7 lg:flex">
            {[
              ["Home", "home"],
              ["Services", "services"],
              ["Doctors", "doctors"],
              ["About", "about"],
              ["Insights", "insights"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="text-sm font-semibold text-green-900 transition duration-200 hover:text-green-600"
              >
                {label}
              </button>
            ))}
          </div>

          {/* DESKTOP RIGHT */}

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:07947422163"
              className="rounded-xl px-4 py-3 text-sm font-bold text-green-700 transition hover:bg-green-100"
            >
              07947422163
            </a>

            <button
              onClick={() => scrollToSection("appointment")}
              className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-500/20 transition hover:-translate-y-0.5 hover:from-green-600 hover:to-emerald-600"
            >
              Book Appointment
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            <div className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-green-600" />
              <span className="block h-0.5 w-5 bg-green-600" />
              <span className="block h-0.5 w-5 bg-green-600" />
            </div>
          </button>
        </div>

        {/* MOBILE MENU */}

        {menuOpen && (
          <div
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-green-600/15 p-4 shadow-xl lg:hidden"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.95), rgba(240,253,244,0.95)), url(${navbarBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {[
              ["Home", "home"],
              ["Services", "services"],
              ["Doctors", "doctors"],
              ["About", "about"],
              ["Insights", "insights"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="block w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-green-700 transition hover:bg-green-100"
              >
                {label}
              </button>
            ))}

            <a
              href="tel:07947422163"
              className="mt-2 block rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-bold text-green-700"
            >
              Call 07947422163
            </a>

            <button
              onClick={() => scrollToSection("appointment")}
              className="mt-2 w-full rounded-xl bg-green-500 px-4 py-3 text-sm font-bold text-white"
            >
              Book Appointment
            </button>
          </div>
        )}
      </nav>

      {/* ===================================================
          HERO
      =================================================== */}

      <section
        id="home"
        className="relative min-h-screen overflow-hidden bg-[#e9f8ee] pt-28"
      >

        {/* VIDEO */}

        <video
          className="hero-video absolute inset-0 h-full w-full object-cover opacity-20"
          src={video}
          poster="/assets/hospital-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* LIGHT OVERLAY */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#f0fdf4]/98 via-[#ecfdf5]/2 to-[#d1fae5]/1" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,rgba(34,197,94,0.18),transparent_34%)]" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#e5f7eb]/60 via-transparent to-transparent" />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] max-w-7xl items-center px-5 pb-16 pt-16 md:px-8">

          <div className="max-w-4xl">

            {/* BADGE */}

            <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-green-600/15 bg-white/75 px-4 py-2 shadow-sm backdrop-blur-xl">

              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]" />

              <span className="text-[10px] font-bold tracking-[0.2em] text-green-800">
                TRUSTED SPECIALIST HEALTHCARE
              </span>

            </div>

            {/* TITLE */}

            <h1 className="hero-item mt-7 text-5xl font-black leading-[0.94] tracking-[-0.055em] text-[#123524] sm:text-6xl md:text-7xl lg:text-[5.9rem]">

              Advanced care.
              
              <p>With</p>
              
  
              <span className="text-green-600 pt-10">
                ANJANEYA

SUPER SPECIALITY HOSPITAL
              </span>

            </h1>

            {/* DESCRIPTION */}

            <p className="hero-item mt-7 max-w-2xl text-base leading-8 text-green-950/65 md:text-lg">
              Anjaneya Super Speciality Hospital & Neuro Centre,
              Meerut — delivering advanced medical care with
              experienced specialists, modern technology and
              patient-first treatment.
            </p>

            {/* BUTTONS */}

            <div className="hero-item mt-8 flex flex-col gap-3 sm:flex-row">

              <button
                onClick={() => scrollToSection("appointment")}
                className="rounded-2xl bg-gradient-to-r from-green-500 via-emerald-500 to-lime-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-green-500/20 transition hover:-translate-y-1 hover:shadow-green-500/30"
              >
                Book Appointment
              </button>

              <a
                href="tel:07947422163"
                className="rounded-2xl border border-green-600/20 bg-white/75 px-7 py-4 text-center text-sm font-black text-green-800 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-green-50"
              >
                Call 07947422163
              </a>

            </div>

            {/* FEATURES */}

            <div className="hero-item mt-10 flex flex-wrap gap-x-7 gap-y-3">

              {[
                "Specialist Care",
                "Modern Facilities",
                "Patient First",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-bold text-green-900/65"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-green-100 text-green-600">
                    ✓
                  </span>

                  {item}
                </div>
              ))}

            </div>

            {/* ADDRESS */}

            <div className="hero-item mt-8 flex max-w-2xl items-start gap-3 rounded-2xl border border-green-600/10 bg-white/65 p-4 shadow-sm backdrop-blur-md">

              <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
                <span className="text-sm">●</span>
              </div>

              <p className="text-xs leading-6 text-green-950/55">
                A-1, 2, 3, Opposite BSNL Office, Shrdhapuri, Phase 2,
                Meerut Bypass, Kanker Khera, Meerut-250001,
                Uttar Pradesh
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* ===================================================
          TRUST STRIP
      =================================================== */}

      <section className="border-y border-green-600/10 bg-white">

        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-5 md:grid-cols-4 md:px-8">

          {[
            ["24 / 7", "Emergency support"],
            ["Expert", "Specialist care"],
            ["Modern", "Clinical facilities"],
            ["Patient", "First approach"],
          ].map(([value, label]) => (

            <div
              key={label}
              className="flex items-center justify-between border-b border-green-600/10 pb-4 last:border-none md:border-b-0 md:border-r md:pb-0 md:pr-6 md:last:border-r-0"
            >

              <span className="text-xl font-black tracking-tight text-green-600 md:text-2xl">
                {value}
              </span>

              <span className="text-right text-xs font-semibold text-green-950/45">
                {label}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* ===================================================
          SERVICES
      =================================================== */}

      <section
        id="services"
        className="px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="reveal flex flex-col justify-between gap-7 md:flex-row md:items-end">

            <div className="lg:mb-60 md:mb-50">

              <p className="text-xs font-black tracking-[0.25em] text-green-600">
                OUR SPECIALITIES
              </p>
<br />
              <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-6xl">

                Specialized care.
                <br />

                <span className="text-green-900/25">
                  Complete confidence.
                </span>

              </h2>

            </div>

           

<div
  className="
    group relative
    h-[620px] lg:w-1/3   w-full
    overflow-hidden
    rounded-[2rem]
    border border-emerald-100
    bg-white
    shadow-[0_15px_40px_rgba(16,185,129,0.08)]
    transition-all
    duration-500
    hover:-translate-y-3
    hover:border-emerald-300
    hover:shadow-[0_30px_70px_rgba(16,185,129,0.18)]
  "
>
  {/* Doctor Image */}
  <img
    src={Dr}
    alt="Doctor"
    className="
      absolute inset-0
      h-full w-full
      object-cover object-top
      transition-transform
      duration-700
      ease-out
      group-hover:scale-110
    "
  />

  {/* Image Overlay */}
  <div
    className="
      absolute inset-0
      bg-gradient-to-t
      from-emerald-950
      via-emerald-950/20
      to-transparent
    "
  />

  {/* Green Hover Glow */}
  <div
    className="
      absolute inset-0
      bg-gradient-to-br
      from-emerald-400/10
      via-transparent
      to-lime-300/20
      opacity-0
      transition-opacity
      duration-500
      group-hover:opacity-100
    "
  />

  {/* Top Badge */}
  <div className="absolute left-5 top-5">
    <span
      className="
        inline-flex items-center gap-2
        rounded-full
        border border-white/20
        bg-emerald-950/40
        px-4 py-2
        text-[10px]
        font-bold
        uppercase
        tracking-[0.18em]
        text-lime-200
        backdrop-blur-md
      "
    >
      <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
      Specialist
    </span>
  </div>

  {/* Arrow */}
  <div
    className="
      absolute right-5 top-5
      flex h-11 w-11
      items-center justify-center
      rounded-full
      border border-white/20
      bg-white/10
      text-lg text-white
      backdrop-blur-md
      transition-all
      duration-500
      group-hover:rotate-[-45deg]
      group-hover:bg-emerald-500
      group-hover:border-emerald-400
    "
  >
    ↗
  </div>

  {/* Doctor Information */}
  <div
    className="
      absolute bottom-4 left-4 right-4
      rounded-[1.5rem]
      border border-white/15
      bg-emerald-950/75
      p-5
      text-white
      backdrop-blur-xl
      transition-all
      duration-500
      group-hover:bg-emerald-900/85
    "
  >
    <p
      className="
        text-[9px]
        font-black
        uppercase
        tracking-[0.22em]
        text-lime-300
      "
    >
      ANJANEYA SPECIALIST
    </p>

    <h3 className="mt-2 text-2xl font-black">
      Dr. Bhawana Tomar
    </h3>

    <p className="mt-2 text-sm text-emerald-100">
      Neurologist
    </p>

    <p className="mt-1 text-xs text-emerald-100/65">
      MD, DM, LLB
    </p>

    <div
      className="
        mt-4 h-px
        bg-gradient-to-r
        from-lime-300/60
        via-emerald-300/20
        to-transparent
      "
    />

    <div className="mt-4 flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-100/60">
        Specialist Care
      </span>

      <Link to={'/profile'} className="text-lime-300">
        View Profile
      </Link>
    </div>
  </div>
</div>


          </div>

          {/* SERVICE CARDS */}

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (

              <Link
                key={service.number}
                to={service.path}
                className="service-card group relative min-h-[300px] overflow-hidden rounded-[2rem] border border-green-600/10 bg-white p-7 shadow-[0_10px_40px_rgba(20,83,45,0.05)] transition duration-500 hover:-translate-y-2 hover:border-green-500/30 hover:bg-green-50/60 hover:shadow-[0_20px_60px_rgba(34,197,94,0.14)]"
              >

                <div className="absolute right-5 top-5 rounded-full bg-green-100 px-3 py-1.5 text-[10px] font-black tracking-wider text-green-700">
                  {service.tag}
                </div>

                <div className="flex items-center justify-between">

                  <span className="text-sm font-black text-green-600">
                    {service.number}
                  </span>

                  <span className="grid h-11 w-11 place-items-center rounded-full bg-green-100 text-xl text-green-600 transition duration-500 group-hover:rotate-45 group-hover:bg-green-500 group-hover:text-white">
                    ↗
                  </span>

                </div>

                <h3 className="mt-16 text-2xl font-black tracking-tight text-green-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-green-950/50">
                  {service.text}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-500 transition-all duration-500 group-hover:w-full" />

              </Link>

            ))}

          </div>

        </div>
      </section>

      {/* ===================================================
          ABOUT
      =================================================== */}

      <section
        id="about"
        className="overflow-hidden bg-gradient-to-br from-[#e7f8ed] via-[#dff5e7] to-[#f4fbf6] px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

          <div className="reveal">

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              ABOUT ANJANEYA
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-6xl">
              Specialized medicine with a personal touch.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-green-950/55">
              Anjaneya Super Speciality Hospital & Neuro Centre is focused
              on delivering dependable specialist healthcare with
              experienced medical professionals, modern infrastructure
              and compassionate patient care.
            </p>

            <button
              onClick={() => scrollToSection("appointment")}
              className="mt-8 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white shadow-lg shadow-green-500/15 transition hover:-translate-y-1"
            >
              Learn More About Us
            </button>

          </div>

          {/* STATS */}

          <div
            ref={statsRef}
            className="grid gap-4 sm:grid-cols-2"
          >

            {[
              ["24", "/7", "Emergency response"],
              ["100", "%", "Patient-first care"],
              ["01", "", "Specialist Neuro Centre"],
              ["24", "/7", "Healthcare support"],
            ].map(([value, suffix, label]) => (

              <div
                key={label}
                className="reveal rounded-[2rem] border border-green-600/10 bg-white p-7 shadow-[0_10px_40px_rgba(20,83,45,0.05)]"
              >

                <p className="text-5xl font-black tracking-tight text-[#123524]">

                  <span data-stat={Number(value)}>
                    {value}
                  </span>

                  <span className="text-green-600">
                    {suffix}
                  </span>

                </p>

                <p className="mt-7 max-w-[170px] text-sm font-semibold leading-6 text-green-950/50">
                  {label}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* ===================================================
          DOCTORS
      =================================================== */}

      <section
        id="doctors"
        className="px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-black tracking-[0.25em] text-green-600">
                OUR DOCTORS
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-6xl">

                Experienced specialists.
                <br />

                <span className="text-green-900/25">
                  Trusted treatment.
                </span>

              </h2>

            </div>

            <Link
              to="/doctors"
              className="w-fit rounded-xl border border-green-600/15 bg-white px-5 py-3 text-sm font-bold text-green-700 shadow-sm transition hover:-translate-y-1 hover:bg-green-50"
            >
              View All Doctors →
            </Link>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">

            {doctors.map((doctor) => (

              <div
                key={doctor.name}
                className="doctor-card group overflow-hidden rounded-[2rem] border border-green-600/10 bg-white shadow-[0_10px_40px_rgba(20,83,45,0.05)]"
              >

                <div className="relative h-[390px] overflow-hidden bg-green-100">

                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/90 p-4 text-[#123524] shadow-xl backdrop-blur-xl">

                    <p className="text-[10px] font-bold uppercase tracking-widest text-green-600">
                      ANJANEYA SPECIALIST
                    </p>

                    <p className="mt-1 text-lg font-black">
                      {doctor.name}
                    </p>

                    <p className="mt-1 text-xs text-green-950/50">
                      {doctor.role}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* ===================================================
          APPOINTMENT
      =================================================== */}

      <section
        id="appointment"
        className="px-5 pb-24 md:px-8 lg:pb-32"
      >

        <div className="appointment-box mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-green-600/15 bg-gradient-to-br from-green-100 via-emerald-50 to-white shadow-[0_20px_70px_rgba(20,83,45,0.08)]">

          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

            {/* LEFT */}

            <div className="p-7 md:p-10 lg:p-14">

              <p className="text-xs font-black tracking-[0.25em] text-green-600">
                BOOK A CONSULTATION
              </p>

              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-5xl">

                Your health.
                <br />

                Our priority.

              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-green-950/55">
                Schedule an appointment with our specialist team and take
                the next step toward better health.
              </p>

              <div className="mt-8 rounded-2xl border border-green-600/10 bg-white/80 p-4 shadow-sm">

                <p className="text-xs font-bold uppercase tracking-widest text-green-600">
                  Contact us
                </p>

                <a
                  href="tel:07947422163"
                  className="mt-2 block text-2xl font-black text-green-800"
                >
                  07947422163
                </a>

                <p className="mt-1 text-xs text-green-950/45">
                  For appointments and hospital enquiries
                </p>

              </div>

              <div className="mt-5 rounded-2xl border border-green-600/10 bg-white/70 p-4">

                <p className="text-xs font-black uppercase tracking-widest text-green-900/30">
                  Location
                </p>

                <p className="mt-2 text-sm leading-6 text-green-950/55">
                  A-1, 2, 3, Opposite BSNL Office, Shrdhapuri, Phase 2,
                  Meerut Bypass, Kanker Khera, Meerut-250001,
                  Uttar Pradesh
                </p>

              </div>

            </div>

            {/* FORM */}

            <div className="bg-white/80 p-7 md:p-10 lg:p-14">

              <div className="grid gap-5 md:grid-cols-2">

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-green-900/45">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-green-600/10 bg-green-50/60 px-4 py-4 text-sm text-green-950 outline-none transition placeholder:text-green-950/30 focus:border-green-500 focus:bg-white"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-green-900/45">
                    Phone
                  </label>

                  <input
                    type="text"
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-green-600/10 bg-green-50/60 px-4 py-4 text-sm text-green-950 outline-none transition placeholder:text-green-950/30 focus:border-green-500 focus:bg-white"
                  />

                </div>

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-green-900/45">
                    Department
                  </label>

                  <select
                    value={selectedDepartment}
                    onChange={(e) =>
                      setSelectedDepartment(e.target.value)
                    }
                    className="w-full rounded-xl border border-green-600/10 bg-green-50/60 px-4 py-4 text-sm text-green-950 outline-none focus:border-green-500 focus:bg-white"
                  >
                    {[
                      "Neurology",
                      "Neurosurgery",
                      "Emergency Care",
                      "Orthopedics",
                      "Critical Care",
                      "Diagnostics",
                    ].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                </div>

                <div>

                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-green-900/45">
                    Preferred Date
                  </label>

                  <input
                    type="date"
                    className="w-full rounded-xl border border-green-600/10 bg-green-50/60 px-4 py-4 text-sm text-green-950 outline-none focus:border-green-500 focus:bg-white"
                  />

                </div>

                <div className="md:col-span-2">

                  <label className="mb-2 block text-xs font-black uppercase tracking-widest text-green-900/45">
                    Message
                  </label>

                  <textarea
                    rows="4"
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-xl border border-green-600/10 bg-green-50/60 px-4 py-4 text-sm text-green-950 outline-none placeholder:text-green-950/30 focus:border-green-500 focus:bg-white"
                  />

                </div>

              </div>

              <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-4 text-sm font-black text-white shadow-lg shadow-green-500/20 transition hover:-translate-y-1 hover:from-green-600 hover:to-emerald-600">
                Request Appointment →
              </button>

              <p className="mt-3 text-center text-[11px] text-green-950/35">
                Your information is handled securely and confidentially.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* ===================================================
          INSIGHTS
      =================================================== */}

      <section
        id="insights"
        className="bg-[#e7f8ed] px-5 py-24 md:px-8 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="reveal">

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              HEALTH INSIGHTS
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-[#123524] md:text-6xl">

              Better information.
              <br />

              <span className="text-green-900/25">
                Better decisions.
              </span>

            </h2>

          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">

            {articles.map((article, index) => (

              <Link
                key={article.title}
                to={article.path}
                className={`reveal group rounded-[2rem] border border-green-600/10 p-7 transition duration-500 hover:-translate-y-2 hover:border-green-500/30 hover:shadow-[0_20px_60px_rgba(34,197,94,0.12)] ${
                  index === 0
                    ? "bg-white shadow-[0_10px_40px_rgba(20,83,45,0.05)]"
                    : "bg-green-50/70"
                }`}
              >

                <div className="flex items-center justify-between gap-4">

                  <span className="rounded-full bg-green-100 px-3 py-1.5 text-[10px] font-black tracking-widest text-green-700">
                    {article.category}
                  </span>

                  <span className="text-right text-[10px] font-bold text-green-900/30">
                    {article.date}
                  </span>

                </div>

                <h3 className="mt-16 text-2xl font-black leading-tight tracking-tight text-green-900">
                  {article.title}
                </h3>

                <div className="mt-8 flex items-center justify-between">

                  <span className="text-sm font-bold text-green-950/45">
                    Read article
                  </span>

                  <span className="grid h-10 w-10 place-items-center rounded-full border border-green-600/10 bg-white text-green-600 transition group-hover:rotate-45">
                    ↗
                  </span>

                </div>

              </Link>

            ))}

          </div>

        </div>
      </section>

      {/* ===================================================
          MAP
      =================================================== */}

      <section className="bg-white px-5 py-16 md:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8">

            <p className="text-xs font-black tracking-[0.25em] text-green-600">
              FIND US
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#123524] md:text-4xl">
              Visit Anjaneya Hospital
            </h2>

          </div>

          <div className="map-card overflow-hidden rounded-2xl border border-green-600/10 bg-green-50 shadow-[0_15px_50px_rgba(20,83,45,0.06)]">

            <div className="relative h-56 overflow-hidden sm:h-72">

              <img
                src={map}
                alt="Anjaneya Hospital location map"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 flex items-center justify-center bg-white/10">

                <div className="rounded-xl bg-white/95 px-5 py-3 text-center shadow-lg backdrop-blur">

                  <p className="text-sm font-black text-green-700">
                    Anjaneya Super Speciality Hospital
                  </p>

                  <p className="mt-1 text-xs text-green-950/50">
                    Meerut, Uttar Pradesh
                  </p>

                </div>

              </div>

            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Anjaneya+Super+Speciality+Hospital+Meerut"
              target="_blank"
              rel="noreferrer"
              className="block bg-green-50 px-5 py-4 text-center text-sm font-bold text-green-700 transition hover:bg-green-100"
            >
              📍 View Hospital Location
            </a>

          </div>

        </div>

      </section>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="bg-[#e5f7eb] px-5 pb-8 pt-16 text-[#123524] md:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[1.25fr_.75fr_.75fr_1fr]">

            {/* BRAND */}

            <div>

              <div className="flex items-center gap-3">

                <div className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/20">

                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt3dD7JEzqUR7o9ttm45NT88O9rUmV57kDNVPkGsS1l64Wx-CbdkVRqCFo&s=10"
                    alt="Anjaneya Hospital"
                    className="h-full w-full object-cover"
                  />

                </div>

                <div>

                  <p className="text-sm font-black tracking-[0.08em]">
                    ANJANEYA
                  </p>

                  <p className="text-[9px] font-semibold tracking-[0.16em] text-green-900/40">
                    SUPER SPECIALITY HOSPITAL
                  </p>

                </div>

              </div>

              <p className="mt-6 max-w-sm text-sm leading-7 text-green-950/50">
                Anjaneya Super Speciality Hospital & Neuro Centre is
                committed to providing advanced medical treatment with
                compassion and care.
              </p>

              <a
                href="tel:07947422163"
                className="mt-6 inline-block text-sm font-bold text-green-700"
              >
                07947422163
              </a>

            </div>

            {/* HOSPITAL */}

            <div>

              <p className="text-xs font-black uppercase tracking-widest text-green-900/40">
                Hospital
              </p>

              <div className="mt-5 space-y-3">

                {[
                  ["About Us", "about"],
                  ["Our Doctors", "doctors"],
                  ["Services", "services"],
                  ["Contact", "appointment"],
                ].map(([item, id]) => (

                  <button
                    key={item}
                    onClick={() => scrollToSection(id)}
                    className="block text-sm text-green-950/55 transition hover:text-green-700"
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            {/* DEPARTMENTS */}

            <div>

              <p className="text-xs font-black uppercase tracking-widest text-green-900/40">
                Departments
              </p>

              <div className="mt-5 space-y-3">

                {[
                  "Neurology",
                  "Neurosurgery",
                  "Emergency",
                  "Critical Care",
                ].map((item) => (

                  <button
                    key={item}
                    onClick={() => scrollToSection("services")}
                    className="block text-sm text-green-950/55 transition hover:text-green-700"
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            {/* ADDRESS */}

            <div>

              <p className="text-xs font-black uppercase tracking-widest text-green-900/40">
                Hospital Address
              </p>

              <p className="mt-5 text-sm leading-7 text-green-950/55">
                A-1, 2, 3, Opposite BSNL Office,
                <br />
                Shrdhapuri, Phase 2,
                <br />
                Meerut Bypass,
                <br />
                Kanker Khera,
                <br />
                Meerut-250001,
                <br />
                Uttar Pradesh
              </p>

              <a
                href="tel:07947422163"
                className="mt-5 block text-sm font-bold text-green-700"
              >
                07947422163
              </a>

            </div>

          </div>

          {/* COPYRIGHT */}

          <div className="mt-16 border-t border-green-900/10 pt-6">

            <div className="flex flex-col justify-between gap-3 text-xs text-green-950/35 md:flex-row">

              <p>
                © 2026 Anjaneya Super Speciality Hospital & Neuro Centre.
                All rights reserved.
              </p>

              <div className="flex gap-5">
                <span>Privacy</span>
                <span>Terms</span>
                <span>Accessibility</span>
              </div>

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Main;

