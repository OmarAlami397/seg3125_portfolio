import { useState } from "react";

const SERVICES_DATA = [
  {
    id: "root-canals",
    title: "Pain-Free Root Canals",
    desc: "Using advanced localized numbing and optional mild sedation, we ensure you feel absolutely nothing but pressure. Your comfort is our clinical priority. We utilize state-of-the-art 3D imaging to precisely map your tooth's anatomy, allowing us to safely save your natural tooth and eliminate infection in a single, stress-free visit.",
    img: "pov.jpg",
  },
  {
    id: "cleanings",
    title: "Anxiety-Free Cleanings",
    desc: "Routine hygiene appointments in a quiet, private room. We offer noise-canceling headphones and a gentle touch for patients who experience dental anxiety. Our hygienists go beyond a simple polish, offering comprehensive plaque removal, gum health assessments, and personalized education to keep your smile bright between visits.",
    img: "office.jpg",
  },
  {
    id: "cosmetic",
    title: "Cosmetic & Restorative",
    desc: "From professional-grade whitening to custom veneers and implants, we restore your smile using state-of-the-art materials designed to look completely natural. We meticulously color-match every restoration to your surrounding teeth, ensuring a flawless, durable result that gives you the confidence to share your smile with the world.",
    img: "tools.jpg",
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    desc: "A fun, welcoming environment designed specifically for children. We focus on building positive early experiences and teaching lifelong oral hygiene habits. From their very first tooth to their teenage years, we provide gentle preventative care, cavity-protecting sealants, and fluoride treatments to ensure their smile grows strong and healthy.",
    img: "pediatric.jpg",
  },
  {
    id: "invisalign",
    title: "Invisalign & Clear Aligners",
    desc: "Straighten your smile discreetly. We use 3D digital scanning to create a custom, clear aligner treatment plan that fits seamlessly into your lifestyle without metal braces. Enjoy the freedom to eat whatever you want and brush normally, all while requiring fewer in-office visits and achieving a perfectly aligned smile faster than traditional orthodontics.",
    img: "invisalign.jpg",
  },
  {
    id: "emergency",
    title: "Emergency Dental Care",
    desc: "Tooth pain doesn't wait for appointments. We keep specific time slots open every day for same-day emergency treatments, extractions, and rapid pain relief. Whether you have suffered a sudden sports injury, a chipped tooth, or are experiencing severe, unexplained aching, our triage team is ready to get you out of pain immediately.",
    img: "xray.jpg",
  },
];

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-serif">
      <Header onOpenBooking={() => setIsBookingOpen(true)} />

      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <Services onOpenBooking={() => setIsBookingOpen(true)} />
      </main>

      <Footer />

      {isBookingOpen && (
        <BookingModal onClose={() => setIsBookingOpen(false)} />
      )}
    </div>
  );
}

function Header({ onOpenBooking }) {
  const scrollToService = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm border-b border-sky-100">
      <nav className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:flex-row justify-between items-center gap-4">
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-bold text-xl sm:text-2xl text-green-800 cursor-pointer focus:outline-none tracking-tight"
          >
            Alami Dental
          </div>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-6 items-center font-bold font-sans text-sm sm:text-base">
            
            <div className="relative group py-2">
              <button className="cursor-pointer flex items-center gap-1.5 hover:text-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 rounded-sm px-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Services
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-slate-400 group-hover:text-green-800 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div className="absolute top-full left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-0 mt-1 w-56 sm:w-64 bg-white border border-sky-100 rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden font-semibold">
                <div className="py-2">
                  {SERVICES_DATA.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => scrollToService(service.id)}
                      className="w-full text-left cursor-pointer px-4 py-3 text-sm text-slate-600 hover:bg-sky-50 hover:text-green-800 transition-colors border-b border-slate-50 last:border-0 focus:outline-none focus:bg-sky-50"
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button className="cursor-pointer flex items-center gap-1.5 hover:text-green-800 transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 rounded-sm px-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Our Team
            </button>

            <div className="flex items-center gap-1 sm:gap-2 text-green-800 bg-green-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-green-100 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 hidden sm:block text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-bold text-xs sm:text-sm tracking-wide">
                contact@alamidental.com
              </span>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 text-red-600 bg-red-50 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-red-100 shadow-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 hidden sm:block"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              <span className="font-bold text-xs sm:text-sm tracking-wide">
                24/7 ER: (123) 456-7890
              </span>
            </div>

            <button
              onClick={onOpenBooking}
              className="cursor-pointer bg-green-800 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-md hover:bg-green-900 transition-colors shadow-sm font-bold focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2"
            >
              Quick Book
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Hero({ onOpenBooking }) {
  return (
    <section
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-sky-100"
      style={{
        backgroundImage:
          "url('hero.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-slate-900/65"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-8 flex flex-col items-center text-center z-10">
        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl text-white mb-6">
          Stress-Free Dental Care
        </h1>
        <p className="text-lg sm:text-xl text-sky-50 mb-10 max-w-2xl px-2 font-medium">
          Transparent treatments, advanced pain management, and flexible
          scheduling for the whole family.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0 font-sans">
          <button
            onClick={onOpenBooking}
            className="cursor-pointer w-full sm:w-auto bg-green-700 text-white font-bold px-8 py-4 rounded-md hover:bg-green-600 transition-colors shadow-lg focus:outline-none focus:ring-4 focus:ring-green-500/50 text-lg"
          >
            Book an Appointment
          </button>
          <button className="cursor-pointer w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-md border border-white/30 hover:bg-white/20 transition-colors shadow-lg focus:outline-none focus:ring-4 focus:ring-white/50 text-lg">
            Explore Comfort Options
          </button>
        </div>
      </div>
    </section>
  );
}

function Services({ onOpenBooking }) {
  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-8">
      <h2 className="font-bold text-3xl md:text-4xl mb-12 md:mb-16 text-center text-slate-800">
        Patient Comfort & Services
      </h2>

      <div className="flex flex-col gap-8 md:gap-12">
        {SERVICES_DATA.map((s, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={s.id}
              id={s.id}
              className={`flex flex-col lg:flex-row ${isEven ? "" : "lg:flex-row-reverse"} bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 scroll-mt-24 md:scroll-mt-32`}
            >
              <div className="lg:w-1/2 h-56 sm:h-72 lg:h-auto min-h-[250px] lg:min-h-[300px]">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:w-1/2 p-6 sm:p-8 lg:p-12 flex flex-col justify-center items-start hover:bg-sky-50/30 transition-colors">
                <h3 className="font-bold text-xl sm:text-2xl text-green-800 mb-3 md:mb-4">
                  {s.title}
                </h3>
                <p className="text-slate-600 mb-6 md:mb-8 leading-relaxed text-base md:text-lg font-medium">
                  {s.desc}
                </p>
                <button
                  onClick={onOpenBooking}
                  className="cursor-pointer text-green-800 font-bold underline decoration-2 underline-offset-4 hover:text-green-900 focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-4 rounded-sm font-sans"
                >
                  Discuss Your Care &rarr;
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function BookingModal({ onClose }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [patientType, setPatientType] = useState("returning");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex justify-center items-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden border border-sky-100 flex flex-col max-h-[95vh] sm:max-h-[90vh] font-sans">
        <div className="bg-green-800 p-4 sm:p-6 flex justify-between items-center text-white shrink-0">
          <h2 className="font-bold text-lg sm:text-xl truncate pr-4 tracking-wide font-serif">
            {isSubmitted ? "Booking Confirmed" : "Request an Appointment"}
          </h2>
          <button
            onClick={onClose}
            className="cursor-pointer text-green-100 hover:text-white text-2xl sm:text-3xl font-bold leading-none focus:outline-none focus:ring-2 focus:ring-white rounded-sm px-1 shrink-0"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <div className="p-4 sm:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="h-20 w-20 sm:h-24 sm:w-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 sm:h-12 sm:w-12 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-800 mb-2">
                Request Received!
              </h3>
              <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-8 px-4 font-medium">
                Thank you for choosing Alami Dental. Our front desk team will
                contact you shortly to confirm your exact appointment time.
              </p>

              <div className="bg-slate-50 border border-slate-200 p-4 sm:p-6 rounded-lg w-full max-w-sm mb-8 text-center">
                <p className="text-xs sm:text-sm text-slate-700 font-bold mb-4">
                  How was your booking experience today? We'd love your quick
                  feedback! 🌟
                </p>
                <button
                  type="button"
                  className="cursor-pointer w-full bg-white border-2 border-green-800 text-green-800 font-bold py-2.5 rounded hover:bg-green-50 transition-colors focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 text-sm sm:text-base"
                >
                  Share Quick Feedback
                </button>
              </div>

              <button
                onClick={onClose}
                className="cursor-pointer bg-green-800 text-white font-bold px-8 py-3 rounded-md hover:bg-green-900 transition-colors shadow-sm focus:outline-none focus:ring-4 focus:ring-green-800/30 w-full max-w-sm text-sm sm:text-base"
              >
                Close & Return to Site
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 sm:gap-6 font-medium"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-2 sm:mb-4 gap-1">
                  <label className="block text-sm font-bold text-slate-600">
                    Are you a new patient?
                  </label>
                  <span className="text-xs text-slate-500 italic">
                    <span className="text-red-500 font-black">*</span> Required
                    fields
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setPatientType("returning")}
                    className={`cursor-pointer flex-1 font-bold py-3 rounded transition-all focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 text-sm sm:text-base ${
                      patientType === "returning"
                        ? "bg-sky-50 text-green-800 border-2 border-green-800"
                        : "bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    Returning Patient
                  </button>
                  <button
                    type="button"
                    onClick={() => setPatientType("new")}
                    className={`cursor-pointer flex-1 font-bold py-3 rounded transition-all focus:outline-none focus:ring-2 focus:ring-green-800 focus:ring-offset-2 text-sm sm:text-base ${
                      patientType === "new"
                        ? "bg-sky-50 text-green-800 border-2 border-green-800"
                        : "bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    New Patient
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Full Name <span className="text-red-500 font-black">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow text-sm sm:text-base font-medium"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Phone Number{" "}
                    <span className="text-red-500 font-black">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="(555) 123-4567"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow text-sm sm:text-base font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Service Needed
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow bg-white text-slate-700 text-sm sm:text-base font-medium"
                  >
                    <option value="">General Checkup / Unsure</option>
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow text-sm sm:text-base font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow text-slate-700 text-sm sm:text-base font-medium"
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-bold text-slate-600 mb-2"
                  >
                    Preferred Time of Day
                  </label>
                  <select
                    id="time"
                    className="w-full px-4 py-3 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent transition-shadow bg-white text-slate-700 text-sm sm:text-base font-medium"
                  >
                    <option value="morning">Morning (8am - 12pm)</option>
                    <option value="afternoon">Afternoon (12pm - 4pm)</option>
                    <option value="evening">Evening (4pm - 7pm)</option>
                  </select>
                </div>
              </div>

              <div className="mt-2 sm:mt-4 pt-5 sm:pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer w-full sm:w-auto px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300 text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer w-full sm:w-auto bg-green-800 text-white font-bold px-8 py-3 rounded-md hover:bg-green-900 transition-colors shadow-md focus:outline-none focus:ring-4 focus:ring-green-800/30 text-sm sm:text-base"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-10 sm:py-12 border-t border-sky-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center justify-center text-slate-500 text-sm text-center">
        <div className="font-bold text-lg text-green-800 mb-2">
          Alami Dental
        </div>
        
        <div className="flex items-center gap-1.5 mb-4 font-medium text-slate-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p>123 Dentist Drive, Ottawa, ON</p>
        </div>

        <p className="bg-sky-50 text-green-800 px-4 py-2 rounded-full border border-sky-100 font-bold text-xs sm:text-sm font-sans">
          Designed by Omar Alami Chentoufi
        </p>
      </div>
    </footer>
  );
}