function App() {
  return (
    <div className="min-h-screen bg-[#121212] text-[#E0E0E0] p-8 md:p-16">
      <main className="max-w-4xl mx-auto mt-8 md:mt-16">
        {/* HEADER & PHOTO */}
        <section className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-[#BB86FC] overflow-hidden shrink-0 bg-gray-800 shadow-lg shadow-[#BB86FC]/10">
            <img
              src="/profile_pic.jpg"
              alt="Omar Profile Photo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left justify-between py-1 h-48 md:h-56 w-full md:w-fit">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl  font-bold text-[#BB86FC] tracking-tight">
                Omar Alami Chentoufi
              </h1>
              <h2 className="text-xl md:text-2xl mt-2 text-gray-400 font-mono">
                &gt; Software Engineer @ uOttawa
              </h2>
            </div>

            <div className="flex gap-4 w-full h-12 md:h-14">
              <a
                href="https://github.com/OmarAlami397"
                className="flex-1 flex items-center justify-center gap-3 px-4 border-2 border-[#BB86FC] text-[#BB86FC] rounded hover:bg-[#BB86FC] hover:text-[#121212] transition-colors font-mono text-base font-bold shadow-sm group"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/omar-alami-chentoufi/"
                className="flex-1 flex items-center justify-center gap-3 px-4 border-2 border-[#BB86FC] text-[#BB86FC] rounded hover:bg-[#BB86FC] hover:text-[#121212] transition-colors font-mono text-base font-bold shadow-sm group"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT ME BIO */}
        <section className="mt-16 md:mt-24">
          <h3 className="text-2xl font-mono text-[#BB86FC] font-bold mb-6">
            &gt; cd ~/about_me
          </h3>

          <div className="space-y-4 text-lg leading-relaxed text-gray-300 font-mono">
            <p>
              I'm a Software Engineering student at uOttawa focused on building
              <span className="text-[#BB86FC]"> backend</span> and
              <span className="text-[#BB86FC]"> full-stack</span> applications
              that scale. During my past internships at
              <span className="text-[#BB86FC]"> Nokia</span> and
              <span className="text-[#BB86FC]"> Outstem</span>, I gained
              hands-on experience turning complex requirements into
              production-ready software. I genuinely enjoy the entire
              development process, from mapping out a solid backend
              architecture, to writing the clean, efficient code that brings it
              to life.
            </p>
          </div>
        </section>

        {/* ROW 3: HOW I WORK */}
        <section className="mt-16 md:mt-24">
          <h3 className="text-2xl font-mono text-[#BB86FC] font-bold mb-6">
            &gt; cd ~/how_i_work
          </h3>

          <div className="space-y-4 text-lg leading-relaxed text-gray-300 font-mono">
            <p>
              While my core engineering background is rooted in backend and
              full-stack development, I am actively taking a{" "}
              <span className="text-[#BB86FC] font-bold">
                UI design course (SEG 3125)
              </span>{" "}
              to bridge the gap between complex system logic and the end-user
              experience. Since I am currently learning these design elements,
              my workflow relies on researching UX standards, frequently
              referencing styling documentation from{" "}
              <a
                href="https://www.w3schools.com/css/default.asp"
                className="text-[#BB86FC] hover:underline transition-colors font-bold"
              >
                W3Schools
              </a>{" "}
              and UX guidelines from organizations like the{" "}
              <a
                href="https://www.nngroup.com/"
                className="text-[#BB86FC] hover:underline transition-colors font-bold"
              >
                Nielsen Norman Group (NN/g)
              </a>
              . As I continue to develop these skills, I plan to outline my
              formal design process and integrate concepts like user-centered
              design and heuristic evaluation directly into how I design UI.
            </p>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section className="mt-16 md:mt-24 mb-32">
          <h3 className="text-2xl font-mono text-[#BB86FC] font-bold mb-12">
            &gt; ls ./case_studies
          </h3>

          <div className="relative border-l-2 border-gray-800 ml-4 md:ml-8 space-y-16">
            {/* PROJECT 1: SERVICE SITE */}
            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#BB86FC] ring-4 ring-[#121212]"></div>

              <div className="pt-1 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-3 flex-wrap">
                    Local Service Platform
                    <span className="text-xs font-mono text-[#BB86FC] border border-[#BB86FC] px-2 py-1 rounded-full whitespace-nowrap">
                      [COMING SOON]
                    </span>
                  </h4>
                  <p className="text-gray-400 font-mono text-sm md:text-base">
                    A comprehensive service booking and management interface
                    designed for a local business (e.g., bike repair, dentist).
                    Focuses on streamlined scheduling and user experience.
                  </p>
                </div>

                <a
                  href="https://alami-dental.netlify.app/"
                  className="w-full md:w-5/12 shrink-0 block rounded-lg overflow-hidden border border-gray-800 hover:border-[#BB86FC] transition-colors group relative bg-gray-900"
                >
                  <img
                    src="/bike_repair.png"
                    alt="Service Site Prototype"
                    className="w-full h-48 md:h-40 object-cover opacity-50 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-[#121212]/80 text-[#BB86FC] px-3 py-1.5 rounded font-mono text-xs font-bold border border-[#BB86FC]">
                      View Case Study
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* PROJECT 2: JEU DE MÉMOIRE */}
            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#BB86FC] ring-4 ring-[#121212]"></div>

              <div className="pt-1 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-3 flex-wrap">
                    Jeu de Mémoire
                    <span className="text-xs font-mono text-[#BB86FC] border border-[#BB86FC] px-2 py-1 rounded-full whitespace-nowrap">
                      [COMING SOON]
                    </span>
                  </h4>
                  <p className="text-gray-400 font-mono text-sm md:text-base">
                    An interactive, browser-based memory game demonstrating
                    dynamic state management, user feedback loops, and
                    responsive component design.
                  </p>
                </div>

                <a
                  href="https://recall-tiles.netlify.app/"
                  className="w-full md:w-5/12 shrink-0 block rounded-lg overflow-hidden border border-gray-800 hover:border-[#BB86FC] transition-colors group relative bg-gray-900"
                >
                  <img
                    src="/memory_game.png"
                    alt="Memory Game Prototype"
                    className="w-full h-48 md:h-40 object-cover opacity-50 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-[#121212]/80 text-[#BB86FC] px-3 py-1.5 rounded font-mono text-xs font-bold border border-[#BB86FC]">
                      View Case Study
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* PROJECT 3: E-COMMERCE */}
            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#BB86FC] ring-4 ring-[#121212]"></div>

              <div className="pt-1 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-3 flex-wrap">
                    E-Commerce Storefront
                    <span className="text-xs font-mono text-[#BB86FC] border border-[#BB86FC] px-2 py-1 rounded-full whitespace-nowrap">
                      [COMING SOON]
                    </span>
                  </h4>
                  <p className="text-gray-400 font-mono text-sm md:text-base">
                    A full-featured digital storefront mockup including product
                    catalogs, shopping cart logic, and a seamless checkout user
                    flow.
                  </p>
                </div>

                <a
                  href="https://sneaks-store.netlify.app/"
                  className="w-full md:w-5/12 shrink-0 block rounded-lg overflow-hidden border border-gray-800 hover:border-[#BB86FC] transition-colors group relative bg-gray-900"
                >
                  <img
                    src="/ecommerce.png"
                    alt="E-Commerce Prototype"
                    className="w-full h-48 md:h-40 object-cover opacity-50 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-[#121212]/80 text-[#BB86FC] px-3 py-1.5 rounded font-mono text-xs font-bold border border-[#BB86FC]">
                      View Case Study
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* PROJECT 4: ANALYTICS SITE */}
            <div className="relative pl-8 md:pl-12">
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[#BB86FC] ring-4 ring-[#121212]"></div>

              <div className="pt-1 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                <div className="flex-1">
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-3 flex-wrap">
                    BI Analytics Dashboard
                    <span className="text-xs font-mono text-[#BB86FC] border border-[#BB86FC] px-2 py-1 rounded-full whitespace-nowrap">
                      [COMING SOON]
                    </span>
                  </h4>
                  <p className="text-gray-400 font-mono text-sm md:text-base">
                    A data visualization interface for business intelligence.
                    Designed to present complex datasets through interactive and
                    highly readable charts.
                  </p>
                </div>

                <a
                  href="https://canada-aero-stats.netlify.app/"
                  className="w-full md:w-5/12 shrink-0 block rounded-lg overflow-hidden border border-gray-800 hover:border-[#BB86FC] transition-colors group relative bg-gray-900"
                >
                  <img
                    src="/analytics.png"
                    alt="Analytics Prototype"
                    className="w-full h-48 md:h-40 object-cover opacity-50 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-[#121212]/80 text-[#BB86FC] px-3 py-1.5 rounded font-mono text-xs font-bold border border-[#BB86FC]">
                      View Case Study
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
