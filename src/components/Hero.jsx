import {
  ArrowDown,
  Wrench,
  GraduationCap,
  Settings,
  ClipboardCheck,
} from "lucide-react";

function Hero() {
  return (
    <section id="home" className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">

          {/* =========================
              LEFT CONTENT
          ========================== */}
          <div className="w-full">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-900 text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-blue-700 shrink-0"></span>
              SENIOR HIGH SCHOOL TVL TRACK • S.Y. 2026–2027
            </div>

            {/* Heading */}
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-slate-900">
              Explore. Learn.
              <br />
              <span className="text-blue-800">
                Build Your Future.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-5 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Your learning portal for Technical-Vocational-Livelihood
              education.
            </p>

            {/* Description */}
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7 max-w-xl">
              Explore TVL courses, discover the hands-on competencies you
              will master, and access curriculum modules, TESDA-aligned
              training rubrics, and direct class resources in one
              dedicated workspace.
            </p>

            {/* CTA */}
            <div className="mt-6">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-blue-800 text-white text-sm sm:text-base font-semibold shadow-sm hover:bg-blue-900 transition-colors"
              >
                Explore TVL Courses
                <ArrowDown size={18} />
              </a>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7 max-w-2xl">

              {/* Stat 1 */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-bold text-blue-800">
                  4
                </div>

                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Major TVL Strands
                </p>
              </div>

              {/* Stat 2 */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-bold text-blue-800">
                  17+
                </div>

                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  TESDA Specializations
                </p>
              </div>

              {/* Stat 3 */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
                <div className="text-2xl sm:text-3xl font-bold text-blue-800">
                  100%
                </div>

                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  DepEd K-12 Aligned
                </p>
              </div>

            </div>
          </div>

          {/* =========================
              RIGHT FRAMEWORK CARD
          ========================== */}
          <div className="w-full flex justify-center lg:justify-end">

            <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-xl p-4 sm:p-5 lg:p-6">

              {/* Card Header */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">

                <div className="flex items-center gap-3 min-w-0">

                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <Wrench
                      size={20}
                      className="text-blue-800"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="font-semibold text-slate-900 text-sm sm:text-base">
                      Pedagogical Framework
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-500">
                      Competency-Based Training (CBT)
                    </p>
                  </div>

                </div>

                <span className="hidden sm:inline-flex shrink-0 px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-medium">
                  ⚙ NC I - III
                </span>

              </div>

              {/* Framework Diagram */}
            <div className="mt-4 bg-blue-50 rounded-xl p-4 sm:p-5">

            <div className="relative h-40 sm:h-44">

                {/* Connection Lines */}
                <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 180"
                preserveAspectRatio="none"
                aria-hidden="true"
                >
                {/* Center → ICT */}
                <line
                    x1="200"
                    y1="90"
                    x2="90"
                    y2="42"
                    stroke="currentColor"
                    className="text-blue-800"
                    strokeWidth="1.5"
                />

                {/* Center → H.E. */}
                <line
                    x1="200"
                    y1="90"
                    x2="310"
                    y2="42"
                    stroke="currentColor"
                    className="text-blue-800"
                    strokeWidth="1.5"
                />

                {/* Center → I.A. */}
                <line
                    x1="200"
                    y1="90"
                    x2="90"
                    y2="138"
                    stroke="currentColor"
                    className="text-blue-800"
                    strokeWidth="1.5"
                />

                {/* Center → AFA */}
                <line
                    x1="200"
                    y1="90"
                    x2="310"
                    y2="138"
                    stroke="currentColor"
                    className="text-blue-800"
                    strokeWidth="1.5"
                />
                </svg>

                {/* Center TVL */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blue-800 flex items-center justify-center shadow-md">
                <span className="text-white text-xs sm:text-sm font-bold">
                    TVL
                </span>
                </div>

                {/* ICT */}
                <div className="absolute left-[18%] top-[8%] -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-slate-400 flex items-center justify-center z-10">
                <span className="text-[11px] sm:text-xs font-medium text-slate-700">
                    ICT
                </span>
                </div>

                {/* H.E. */}
                <div className="absolute right-[18%] top-[8%] translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-slate-400 flex items-center justify-center z-10">
                <span className="text-[11px] sm:text-xs font-medium text-slate-700">
                    H.E.
                </span>
                </div>

                {/* I.A. */}
                <div className="absolute left-[18%] bottom-[8%] -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-slate-400 flex items-center justify-center z-10">
                <span className="text-[11px] sm:text-xs font-medium text-slate-700">
                    I.A.
                </span>
                </div>

                {/* AFA */}
                <div className="absolute right-[18%] bottom-[8%] translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 border-slate-400 flex items-center justify-center z-10">
                <span className="text-[11px] sm:text-xs font-medium text-slate-700">
                    AFA
                </span>
                </div>

            </div>

            {/* Diagram Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-blue-800">

                <span className="flex items-center gap-2">
                <Settings size={15} />
                Practical Skills
                </span>

                <span className="flex items-center gap-2">
                <ClipboardCheck size={15} />
                TESDA Assessment
                </span>

            </div>

            </div>

              {/* Curriculum Information */}
              <div className="mt-4 bg-blue-100 rounded-xl p-4 flex gap-3">

                <GraduationCap
                  size={20}
                  className="text-blue-800 mt-0.5 shrink-0"
                />

                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    DepEd TVL Curriculum Aligned
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-5">
                    DepEd Order No. 21, s. 2019 & TESDA Training
                    Regulations applied.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;