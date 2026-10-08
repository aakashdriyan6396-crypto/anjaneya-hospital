import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

/* =========================================================
   DOCTORS DATA
   Local images:
   src/assets/doctors/

   Each doctor also has a unique fallback image.
========================================================= */

const doctors = [
  {
    name: "Dr. Bhawana Tomar",
    department: "Neurologist",
    qualification: "MD, DM, LLB",
    image: "/doctors/dr-bhawana-tomar.jpg",
    fallback:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Abhinav Bansal",
    department: "Neurosurgeon",
    qualification: "MCh, DNB",
    image: "/doctors/dr-abhinav-bansal.jpg",
    fallback:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Vivek Tomar",
    department: "Neurosurgeon",
    qualification: "MS, DNB",
    image: "/doctors/dr-vivek-tomar.jpg",
    fallback:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Shobit Tomar",
    department: "Cardiologist",
    qualification: "MD, DM",
    image: "/doctors/dr-shobit-tomar.jpg",
    fallback:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Amit Sharma",
    department: "Cardiologist",
    qualification: "MD, DM",
    image: "/doctors/dr-amit-sharma.jpg",
    fallback:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Abhishek Yadav",
    department: "Gastroenterologist",
    qualification: "MD, DM",
    image: "/doctors/dr-abhishek-yadav.jpg",
    fallback:
      "https://images.unsplash.com/photo-1618498082410-b4aa22193b38?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Puru Tyagi",
    department: "Nephrologist",
    qualification: "MD, DM",
    image: "/doctors/dr-puru-tyagi.jpg",
    fallback:
      "https://images.unsplash.com/photo-1643297654410-4a5f13c8e547?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Sandeep Kansal",
    department: "Plastic Surgeon",
    qualification: "MS, M.Ch",
    image: "/doctors/dr-sandeep-kansal.jpg",
    fallback:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Bhanu Pratap Singh",
    department: "Plastic Surgeon",
    qualification: "MS, M.Ch",
    image: "/doctors/dr-bhanu-pratap-singh.jpg",
    fallback:
      "https://images.unsplash.com/photo-1622902046580-2b47f6d5a4e9?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Sachin Kr. Gupta",
    department: "Medicine Specialist",
    qualification: "M.D.",
    image: "/doctors/dr-sachin-gupta.jpg",
    fallback:
      "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Vikki",
    department: "Medicine Specialist",
    qualification: "M.D.",
    image: "/doctors/dr-vikki.jpg",
    fallback:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Pravendra Malik",
    department: "Orthopaedic Surgeon",
    qualification: "MS, D'Ortho, DNB",
    image: "/doctors/dr-pravendra-malik.jpg",
    fallback:
      "https://images.unsplash.com/photo-1580281658223-9b93f18ae9ae?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Akhil Ahlawat",
    department: "Orthopaedic Surgeon",
    qualification: "MS, Ortho",
    image: "/doctors/dr-akhil-ahlawat.jpg",
    fallback:
      "https://images.unsplash.com/photo-1666887361418-8f9f5c7c3f32?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Nikhil Punia",
    department: "Orthopaedic Surgeon",
    qualification: "MS",
    image: "/doctors/dr-nikhil-punia.jpg",
    fallback:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Vijay Agarwal",
    department: "General Surgeon",
    qualification: "MS",
    image: "/doctors/dr-vijay-agarwal.jpg",
    fallback:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Anshul Vishnoi",
    department: "Laparoscopic Surgeon",
    qualification: "MS, FMAS, FACS, FCLS",
    image: "/doctors/dr-anshul-vishnoi.jpg",
    fallback:
      "https://images.unsplash.com/photo-1638202993928-7d113f8d7d9f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Himanshu Choudhry",
    department: "General Surgeon",
    qualification: "MS",
    image: "/doctors/dr-himanshu-choudhry.jpg",
    fallback:
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. V.K. Khokhar",
    department: "Physiotherapist",
    qualification: "BPT, Cardio & Neuro",
    image: "/doctors/dr-vk-khokhar.jpg",
    fallback:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Vikash Baliyan",
    department: "Physiotherapist",
    qualification: "MPT, F.N.R.",
    image: "/doctors/dr-vikash-baliyan.jpg",
    fallback:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Shilpi Singh",
    department: "Gynaecologist",
    qualification: "MS",
    image: "/doctors/dr-shilpi-singh.jpg",
    fallback:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Madhulika Sharma",
    department: "Gynaecologist",
    qualification: "MOG, DNB",
    image: "/doctors/dr-madhulika-sharma.jpg",
    fallback:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Prakash Thakur",
    department: "Paediatrician",
    qualification: "MD",
    image: "/doctors/dr-prakash-thakur.jpg",
    fallback:
      "https://images.unsplash.com/photo-1643297654410-4a5f13c8e547?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Amit Jain",
    department: "Paediatrician",
    qualification: "MD",
    image: "/doctors/dr-amit-jain.jpg",
    fallback:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Lalit Mohan",
    department: "Paediatrician",
    qualification: "MD, DCH",
    image: "/doctors/dr-lalit-mohan.jpg",
    fallback:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Gyanendra Chaudhary",
    department: "Paediatric Surgeon",
    qualification: "MS, M.Ch",
    image: "/doctors/dr-gyanendra-chaudhary.jpg",
    fallback:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Neha Malik",
    department: "Ophthalmologist",
    qualification: "MS",
    image: "/doctors/dr-neha-malik.jpg",
    fallback:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Sindhuja Singh",
    department: "Ophthalmologist",
    qualification: "DOMS, DNB, FPM",
    image: "/doctors/dr-sindhuja-singh.jpg",
    fallback:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Isha Sinha",
    department: "ENT Specialist",
    qualification: "MS",
    image: "/doctors/dr-isha-sinha.jpg",
    fallback:
      "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Arjun Singh",
    department: "Oral & Maxillofacial Surgeon",
    qualification: "MDS",
    image: "/doctors/dr-arjun-singh.jpg",
    fallback:
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Rahul Puri",
    department: "Anaesthesiologist",
    qualification: "MD",
    image: "/doctors/dr-rahul-puri.jpg",
    fallback:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Govind Segan",
    department: "Anaesthesiologist",
    qualification: "MD",
    image: "/doctors/dr-govind-segan.jpg",
    fallback:
      "https://images.unsplash.com/photo-1580281657527-47f249e8f3f7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Pankaj Tyagi",
    department: "Pathologist",
    qualification: "MD",
    image: "/doctors/dr-pankaj-tyagi.jpg",
    fallback:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Jaideep Tomar",
    department: "Radiologist",
    qualification: "DMRD, DNB",
    image: "/doctors/dr-jaideep-tomar.jpg",
    fallback:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Dr. Bhupendra Singh Gujral",
    department: "Radiologist",
    qualification: "DMRD",
    image: "/doctors/dr-bhupendra-singh-gujral.jpg",
    fallback:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=85",
  },
];


/* =========================================================
   DOCTOR CARD
========================================================= */

function DoctorCard({ doctor }) {
  return (
    <article className="group relative h-[500px]">

      {/* Magnetic glow */}
      <div
        className="
          pointer-events-none
          absolute
          -inset-2
          rounded-[2rem]
          bg-emerald-300/20
          opacity-0
          blur-2xl
          transition
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Card */}
      <div
        className="
          relative
          h-full
          overflow-hidden
          rounded-[2rem]
          border
          border-emerald-100
          bg-white
          shadow-[0_12px_35px_rgba(16,185,129,0.08)]
          transition-all
          duration-500
          group-hover:-translate-y-3
          group-hover:border-emerald-300
          group-hover:shadow-[0_28px_65px_rgba(16,185,129,0.18)]
        "
      >

        {/* Doctor Image */}
        <div className="absolute inset-0 overflow-hidden">

          <img
            src={doctor.image}
            alt={doctor.name}
            onError={(e) => {
              if (!e.currentTarget.dataset.fallbackUsed) {
                e.currentTarget.dataset.fallbackUsed = "true";
                e.currentTarget.src = doctor.fallback;
              }
            }}
            className="
              h-full
              w-full
              object-cover
              object-top
              transition-all
              duration-700
              ease-out
              group-hover:scale-[1.07]
            "
          />

        </div>


        {/* Image darkening */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-emerald-950
            via-emerald-950/15
            to-transparent
            opacity-80
          "
        />


        {/* Green tint */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-emerald-500/0
            via-transparent
            to-emerald-900/25
            opacity-0
            transition
            duration-500
            group-hover:opacity-100
          "
        />


        {/* Top Specialist Badge */}
        <div className="absolute left-5 top-5">

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-emerald-950/35
              px-3.5
              py-2
              text-[10px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-lime-200
              backdrop-blur-md
            "
          >
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />

            Specialist
          </div>

        </div>


        {/* Department Floating Tag */}
        <div
          className="
            absolute
            right-5
            top-5
            rounded-full
            border
            border-white/20
            bg-white/10
            px-3
            py-2
            text-[10px]
            font-semibold
            text-white
            opacity-0
            backdrop-blur-md
            transition
            duration-500
            group-hover:opacity-100
          "
        >
          {doctor.department}
        </div>


        {/* Information Glass */}
        <div
          className="
            absolute
            bottom-4
            left-4
            right-4
            rounded-[1.5rem]
            border
            border-white/15
            bg-emerald-950/75
            p-5
            text-white
            backdrop-blur-xl
            transition-all
            duration-500
            group-hover:bg-emerald-900/85
          "
        >

          {/* Specialist */}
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


          {/* Name */}
          <h3
            className="
              mt-2
              text-xl
              font-black
              leading-tight
              tracking-tight
              md:text-2xl
            "
          >
            {doctor.name}
          </h3>


          {/* Department */}
          <p className="mt-2 text-sm font-medium text-emerald-100">
            {doctor.department}
          </p>


          {/* Qualification */}
          <div className="mt-3 flex items-center gap-2">

            <span className="h-1 w-1 rounded-full bg-lime-300" />

            <p className="text-xs text-emerald-100/70">
              {doctor.qualification}
            </p>

          </div>


          {/* Bottom Divider */}
          <div className="mt-4 h-px bg-gradient-to-r from-lime-300/50 via-emerald-300/20 to-transparent" />


          {/* View Profile */}
          <div
            className="
              mt-4
              flex
              items-center
              justify-between
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-emerald-100/60
              transition
              duration-300
              group-hover:text-lime-200
            "
          >
            <span>Specialist Care</span>

            <span
              className="
                text-lg
                transition
                duration-300
                group-hover:translate-x-1
              "
            >
              ↗
            </span>
          </div>

        </div>

      </div>

    </article>
  );
}


/* =========================================================
   MAIN PAGE
========================================================= */

export default function Doctors() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const departments = useMemo(() => {
    return [
      "All",
      ...new Set(
        doctors.map((doctor) => doctor.department)
      ),
    ];
  }, []);

  const filteredDoctors = useMemo(() => {
    const query = search.toLowerCase().trim();

    return doctors.filter((doctor) => {

      const matchesSearch =
        doctor.name.toLowerCase().includes(query) ||
        doctor.department.toLowerCase().includes(query);

      const matchesDepartment =
        department === "All" ||
        doctor.department === department;

      return (
        matchesSearch &&
        matchesDepartment
      );
    });
  }, [search, department]);


  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fff9] text-[#123d2a]">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#073b23] px-6 pb-28 pt-32 text-white">

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-emerald-400/20 blur-[130px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-lime-300/15 blur-[120px]" />

        {/* Decorative circle */}
        <div className="pointer-events-none absolute right-[10%] top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-emerald-300/10 lg:block" />

        <div className="relative mx-auto max-w-7xl">

          {/* Back */}
          <Link
            to="/"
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
            ← Back to Home
          </Link>


          {/* Label */}
          <p
            className="
              mt-12
              text-xs
              font-bold
              uppercase
              tracking-[0.32em]
              text-lime-300
            "
          >
            ANJANEYA HOSPITAL
          </p>


          {/* Heading */}
          <h1
            className="
              mt-5
              max-w-5xl
              text-5xl
              font-black
              leading-[0.95]
              tracking-tight
              md:text-7xl
            "
          >
            Meet the people
            <br />

            <span className="text-lime-300">
              behind your care.
            </span>
          </h1>


          {/* Description */}
          <p
            className="
              mt-7
              max-w-2xl
              text-base
              leading-8
              text-emerald-50/80
              md:text-lg
            "
          >
            Our team of experienced doctors and specialists
            is committed to delivering advanced medical care,
            precision treatment and compassionate support.
          </p>

        </div>


        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f7fff9] to-transparent" />

      </section>


      {/* =====================================================
          SEARCH + FILTER
      ===================================================== */}

      <section className="relative z-20 -mt-10 px-5">

        <div
          className="
            mx-auto
            max-w-7xl
            rounded-[1.7rem]
            border
            border-emerald-100
            bg-white/95
            p-4
            shadow-[0_20px_50px_rgba(16,185,129,0.10)]
            backdrop-blur-xl
            md:p-5
          "
        >

          <div className="flex flex-col gap-4 lg:flex-row">

            {/* Search */}
            <div
              className="
                flex
                flex-1
                items-center
                gap-3
                rounded-2xl
                border
                border-emerald-100
                bg-[#f4fcf6]
                px-5
                py-3.5
                transition
                duration-300
                focus-within:border-emerald-300
                focus-within:bg-white
                focus-within:shadow-[0_0_0_4px_rgba(16,185,129,0.06)]
              "
            >

              <span className="text-xl text-emerald-500">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search doctor or speciality..."
                className="
                  w-full
                  bg-transparent
                  text-sm
                  font-medium
                  text-emerald-950
                  outline-none
                  placeholder:text-emerald-950/35
                "
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="
                    text-lg
                    font-bold
                    text-emerald-950/30
                    transition
                    hover:text-emerald-600
                  "
                >
                  ×
                </button>
              )}

            </div>


            {/* Department */}
            <select
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
              className="
                rounded-2xl
                border
                border-emerald-100
                bg-[#f4fcf6]
                px-5
                py-3.5
                text-sm
                font-semibold
                text-emerald-950
                outline-none
                transition
                focus:border-emerald-300
                focus:bg-white
                lg:w-72
              "
            >

              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

          </div>

        </div>

      </section>


      {/* =====================================================
          DOCTORS
      ===================================================== */}

      <section className="relative px-5 py-24">

        {/* Decorative Glow */}
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-200/25 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

            <div>

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.25em]
                  text-emerald-600
                "
              >
                Our Medical Team
              </p>

              <h2
                className="
                  mt-3
                  text-4xl
                  font-black
                  tracking-tight
                  text-emerald-950
                  md:text-5xl
                "
              >
                Specialists you can trust.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-emerald-950/55">
                Meet our experienced medical professionals
                across multiple specialties and departments.
              </p>

            </div>


            {/* Count */}
            <div
              className="
                inline-flex
                w-fit
                items-center
                gap-3
                rounded-full
                border
                border-emerald-100
                bg-white
                px-4
                py-2.5
                shadow-sm
              "
            >

              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-sm font-semibold text-emerald-950/65">
                {filteredDoctors.length} specialists
              </span>

            </div>

          </div>


          {/* Doctor Grid */}
          {filteredDoctors.length > 0 ? (

            <div
              className="
                grid
                gap-6
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
              "
            >

              {filteredDoctors.map((doctor) => (

                <DoctorCard
                  key={`${doctor.name}-${doctor.department}`}
                  doctor={doctor}
                />

              ))}

            </div>

          ) : (

            /* Empty State */
            <div
              className="
                rounded-[2rem]
                border
                border-emerald-100
                bg-white
                px-6
                py-24
                text-center
                shadow-[0_10px_30px_rgba(16,185,129,0.05)]
              "
            >

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                🩺
              </div>

              <h3 className="mt-6 text-2xl font-bold text-emerald-950">
                No doctor found
              </h3>

              <p className="mt-2 text-emerald-950/50">
                Try another name or speciality.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDepartment("All");
                }}
                className="
                  mt-6
                  rounded-full
                  bg-emerald-500
                  px-6
                  py-3
                  text-sm
                  font-bold
                  text-white
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:bg-emerald-400
                  hover:shadow-lg
                  hover:shadow-emerald-200
                "
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="relative px-5 pb-24">

        <div
          className="
            relative
            mx-auto
            max-w-7xl
            overflow-hidden
            rounded-[2rem]
            bg-gradient-to-br
            from-emerald-900
            via-emerald-800
            to-[#064e3b]
            px-7
            py-14
            text-center
            text-white
            shadow-[0_25px_70px_rgba(16,185,129,0.15)]
            md:px-14
            md:py-16
          "
        >

          {/* Glow */}
          <div className="absolute left-1/2 top-[-100px] h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-[110px]" />

          <div className="relative">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-lime-300">
              Personalized Medical Care
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              The right specialist
              <br />
              <span className="text-lime-300">
                makes a difference.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-emerald-50/70">
              Connect with our specialist doctors for professional
              medical consultation and personalized treatment.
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
                  hover:shadow-[0_12px_35px_rgba(190,242,100,0.2)]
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
                  px-8
                  py-4
                  font-bold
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
          Specialists • Compassion • Advanced Care
        </p>

      </footer>

    </main>
  );
}