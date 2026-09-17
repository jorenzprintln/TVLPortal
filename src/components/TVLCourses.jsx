import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Laptop,
  Leaf,
  TreePine,
  Wrench,
} from "lucide-react";

function TVLCourses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const courseData = {
    "Computer Systems Servicing": {
      area: "Information and Communications Technology",
      shortArea: "ICT",
      description:
        "Develop practical skills in computer hardware, software installation, networking, and system maintenance.",
      skills: [
        "Computer hardware servicing",
        "Operating system installation",
        "Basic networking",
        "System troubleshooting",
      ],
      careers: ["Computer Technician", "IT Support Staff", "Network Technician"],
      drive: "#",
    },
    Programming: {
      area: "Information and Communications Technology",
      shortArea: "ICT",
      description:
        "Learn the fundamentals of programming, software development, and problem-solving through practical activities.",
      skills: [
        "Programming fundamentals",
        "Problem solving",
        "Web development",
        "Database fundamentals",
      ],
      careers: ["Junior Programmer", "Web Developer", "Software Support"],
      drive: "#",
    },
    Animation: {
      area: "Information and Communications Technology",
      shortArea: "ICT",
      description:
        "Develop creative and technical skills in digital animation, visual storytelling, and multimedia production.",
      skills: [
        "2D animation",
        "Digital illustration",
        "Character design",
        "Multimedia production",
      ],
      careers: ["Animation Artist", "Multimedia Artist", "Digital Content Creator"],
      drive: "#",
    },
    "Visual Graphic Design": {
      area: "Information and Communications Technology",
      shortArea: "ICT",
      description:
        "Develop skills in visual communication, graphic design, layout, branding, and digital media production.",
      skills: [
        "Graphic design",
        "Digital layout",
        "Image editing",
        "Visual communication",
      ],
      careers: ["Graphic Designer", "Layout Artist", "Digital Designer"],
      drive: "#",
    },
    Cookery: {
      area: "Home Economics",
      shortArea: "HE",
      description:
        "Develop practical knowledge and skills in food preparation, cooking techniques, kitchen operations, and food safety.",
      skills: [
        "Food preparation",
        "Cooking techniques",
        "Kitchen safety",
        "Food presentation",
      ],
      careers: ["Cook", "Kitchen Assistant", "Food Service Worker"],
      drive: "#",
    },
    "Bread and Pastry Production": {
      area: "Home Economics",
      shortArea: "HE",
      description:
        "Learn the preparation, production, presentation, and proper handling of breads and pastry products.",
      skills: [
        "Baking techniques",
        "Pastry preparation",
        "Food safety",
        "Product presentation",
      ],
      careers: ["Baker", "Pastry Assistant", "Food Production Worker"],
      drive: "#",
    },
    "Food and Beverage Services": {
      area: "Home Economics",
      shortArea: "HE",
      description:
        "Build practical skills in food and beverage service, dining operations, customer service, and hospitality.",
      skills: [
        "Table service",
        "Food and beverage preparation",
        "Customer service",
        "Dining operations",
      ],
      careers: ["Food Service Attendant", "Waiter", "Hospitality Staff"],
      drive: "#",
    },
    Caregiving: {
      area: "Home Economics",
      shortArea: "HE",
      description:
        "Develop foundational skills for providing care and assistance while following proper health and safety practices.",
      skills: [
        "Basic caregiving",
        "Personal care assistance",
        "Health and safety",
        "Communication",
      ],
      careers: ["Caregiving Assistant", "Healthcare Support Worker", "Care Assistant"],
      drive: "#",
    },
    Carpentry: {
      area: "Industrial Arts",
      shortArea: "IA",
      description:
        "Develop practical skills in woodworking, construction, measurement, tools, and basic building techniques.",
      skills: ["Woodworking", "Measurement", "Hand and power tools", "Basic construction"],
      careers: ["Carpenter", "Construction Worker", "Woodworking Assistant"],
      drive: "#",
    },
    "Electrical Installation and Maintenance": {
      area: "Industrial Arts",
      shortArea: "IA",
      description:
        "Learn basic electrical installation, maintenance, troubleshooting, and safe electrical work practices.",
      skills: [
        "Electrical installation",
        "Circuit fundamentals",
        "Electrical maintenance",
        "Safety procedures",
      ],
      careers: ["Electrical Installation Worker", "Maintenance Worker", "Electrical Assistant"],
      drive: "#",
    },
    Welding: {
      area: "Industrial Arts",
      shortArea: "IA",
      description:
        "Develop practical skills in welding processes, metal preparation, equipment operation, and workplace safety.",
      skills: [
        "Welding fundamentals",
        "Metal preparation",
        "Equipment operation",
        "Welding safety",
      ],
      careers: ["Welder", "Fabrication Worker", "Welding Assistant"],
      drive: "#",
    },
    "Automotive Servicing": {
      area: "Industrial Arts",
      shortArea: "IA",
      description:
        "Learn basic automotive maintenance, inspection, servicing procedures, tools, and workshop safety.",
      skills: [
        "Vehicle inspection",
        "Basic automotive maintenance",
        "Tool handling",
        "Workshop safety",
      ],
      careers: ["Automotive Service Technician", "Automotive Assistant", "Service Shop Worker"],
      drive: "#",
    },
    "Agricultural Crops Production": {
      area: "Agri-Fishery Arts",
      shortArea: "AFA",
      description:
        "Develop practical skills in crop production, farm operations, plant care, and agricultural practices.",
      skills: ["Crop production", "Plant propagation", "Farm operations", "Agricultural safety"],
      careers: ["Farm Worker", "Crop Production Assistant", "Agricultural Worker"],
      drive: "#",
    },
    "Animal Production": {
      area: "Agri-Fishery Arts",
      shortArea: "AFA",
      description:
        "Learn fundamental practices in animal care, production, feeding, housing, and farm management.",
      skills: ["Animal care", "Animal feeding", "Housing management", "Farm safety"],
      careers: ["Animal Production Worker", "Farm Assistant", "Livestock Worker"],
      drive: "#",
    },
    Fishery: {
      area: "Agri-Fishery Arts",
      shortArea: "AFA",
      description:
        "Develop practical knowledge of fishery operations, aquatic resources, equipment, and responsible practices.",
      skills: [
        "Fishery operations",
        "Aquatic resource management",
        "Equipment handling",
        "Safety practices",
      ],
      careers: ["Fishery Worker", "Aquaculture Assistant", "Fisheries Support Staff"],
      drive: "#",
    },
    Aquaculture: {
      area: "Agri-Fishery Arts",
      shortArea: "AFA",
      description:
        "Learn fundamental aquaculture practices including aquatic animal care, water management, and production.",
      skills: [
        "Aquatic animal care",
        "Water quality management",
        "Aquaculture operations",
        "Production practices",
      ],
      careers: ["Aquaculture Worker", "Aquaculture Assistant", "Fisheries Worker"],
      drive: "#",
    },
  };

  // Layout: IA (top-left), AFA (top-right), ICT (mid-left), HE (mid-right)
  const areas = [
    {
      id: "IA",
      name: "Industrial Arts",
      icon: Wrench,
      slot: "top-left",
      courses: [
        "Carpentry",
        "Electrical Installation and Maintenance",
        "Welding",
        "Automotive Servicing",
      ],
    },
    {
      id: "AFA",
      name: "Agri-Fishery Arts",
      icon: Leaf,
      slot: "top-right",
      courses: [
        "Agricultural Crops Production",
        "Animal Production",
        "Fishery",
        "Aquaculture",
      ],
    },
    {
      id: "ICT",
      name: "Information and Communications Technology",
      icon: Laptop,
      slot: "mid-left",
      courses: [
        "Computer Systems Servicing",
        "Programming",
        "Animation",
        "Visual Graphic Design",
      ],
    },
    {
      id: "HE",
      name: "Home Economics",
      icon: GraduationCap,
      slot: "mid-right",
      courses: [
        "Cookery",
        "Bread and Pastry Production",
        "Food and Beverage Services",
        "Caregiving",
      ],
    },
  ];

  const handleCourseClick = (course) => {
    setSelectedCourse({ title: course, ...courseData[course] });
  };

  const byslot = (slot) => areas.find((a) => a.slot === slot);

  return (
    <section id="courses" className="bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs sm:text-sm font-semibold">
            <TreePine size={15} />
            TVL COURSE PATHWAY
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
            Explore TVL Courses
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-7">
            Follow the TVL learning pathway from its foundation to the different areas of
            specialization. Select a specialization to view its skills, career opportunities,
            and learning materials.
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-10 lg:mt-12 grid lg:grid-cols-[1.35fr_0.65fr] gap-8 lg:gap-10 items-start">
          {/* ========================= TREE (desktop/tablet) ========================= */}
          <div className="hidden md:block relative bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 lg:p-8 overflow-hidden">
            {/*
              Coordinate system: everything below (SVG paths + card positions) is expressed
              as a percentage of this container, mapped from a conceptual 800x900 canvas.
              IA/AFA sit near the top with real clearance before ICT/HE start lower down,
              so the cards can never collide the way the old 8%/27% layout did.
            */}
            <div className="relative min-h-[760px] lg:min-h-[860px]">
              {/* Branches + trunk + roots */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 800 900"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {/* trunk: hub (400,560) down to root split (400,780) */}
                <path d="M400 560 L400 780" fill="none" stroke="#8B6F47" strokeWidth="26" strokeLinecap="round" />
                {/* roots to Foundation */}
                <path d="M400 780 C340 810 300 840 250 862" fill="none" stroke="#8B6F47" strokeWidth="9" strokeLinecap="round" />
                <path d="M400 780 C460 810 500 840 550 862" fill="none" stroke="#8B6F47" strokeWidth="9" strokeLinecap="round" />

                {/* hub to ICT / HE (mid branches) */}
                <path d="M400 560 C300 520 220 480 155 435" fill="none" stroke="#8B6F47" strokeWidth="15" strokeLinecap="round" />
                <path d="M400 560 C500 520 580 480 645 435" fill="none" stroke="#8B6F47" strokeWidth="15" strokeLinecap="round" />

                {/* mid branches up to IA / AFA (top branches) */}
                <path d="M230 460 C245 380 250 300 235 225" fill="none" stroke="#8B6F47" strokeWidth="10" strokeLinecap="round" />
                <path d="M570 460 C555 380 550 300 565 225" fill="none" stroke="#8B6F47" strokeWidth="10" strokeLinecap="round" />
              </svg>

              {/* Foundation pill */}
              <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "93.5%" }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold whitespace-nowrap">
                  <BookOpen size={15} />
                  Foundation
                </div>
              </div>

              {/* TVL hub */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ top: "62.2%" }}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-800 border-[6px] border-blue-100 shadow-lg flex items-center justify-center">
                  <div className="text-center">
                    <TreePine size={20} className="text-white mx-auto mb-0.5" />
                    <span className="text-white text-sm font-bold">TVL</span>
                  </div>
                </div>
              </div>

              {/* IA — top left */}
              <div className="absolute" style={{ left: "2%", top: "2%", width: "40%" }}>
                <BranchCard area={byslot("top-left")} onSelect={handleCourseClick} selectedCourse={selectedCourse} />
              </div>

              {/* AFA — top right */}
              <div className="absolute" style={{ right: "2%", top: "2%", width: "40%" }}>
                <BranchCard area={byslot("top-right")} onSelect={handleCourseClick} selectedCourse={selectedCourse} />
              </div>

              {/* ICT — mid left, well below IA */}
              <div className="absolute" style={{ left: "2%", top: "39%", width: "40%" }}>
                <BranchCard area={byslot("mid-left")} onSelect={handleCourseClick} selectedCourse={selectedCourse} />
              </div>

              {/* HE — mid right, well below AFA */}
              <div className="absolute" style={{ right: "2%", top: "39%", width: "40%" }}>
                <BranchCard area={byslot("mid-right")} onSelect={handleCourseClick} selectedCourse={selectedCourse} />
              </div>
            </div>
          </div>

          {/* ========================= TREE (mobile fallback) =========================
              An absolutely-positioned tree can't reflow safely at narrow widths, so phones
              get a simple stacked list instead — same data, no risk of overlap. */}
          <div className="md:hidden space-y-5">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-blue-800 border-[6px] border-blue-100 shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <TreePine size={18} className="text-white mx-auto mb-0.5" />
                  <span className="text-white text-xs font-bold">TVL</span>
                </div>
              </div>
            </div>
            {areas.map((area) => (
              <div key={area.id} className="bg-white border border-slate-200 rounded-2xl p-4">
                <BranchCard area={area} onSelect={handleCourseClick} selectedCourse={selectedCourse} />
              </div>
            ))}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                <BookOpen size={15} />
                Foundation
              </div>
            </div>
          </div>

          {/* ========================= COURSE INFO ========================= */}
          <div className="lg:sticky lg:top-24">
            {selectedCourse ? (
              <CourseInformation course={selectedCourse} />
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <TreePine size={23} className="text-blue-800" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Select a specialization
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-6">
                  Choose a course from the TVL tree to view its description, practical skills,
                  career opportunities, and learning materials.
                </p>
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <div className="flex items-start gap-3">
                    <GraduationCap size={19} className="text-blue-800 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Learning through competencies
                      </p>
                      <p className="mt-1 text-xs text-slate-500 leading-5">
                        Explore each specialization and discover the skills you can develop
                        through TVL education.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================= BRANCH CARD ================================= */

function BranchCard({ area, onSelect, selectedCourse }) {
  if (!area) return null;
  const Icon = area.icon;

  return (
    <div className="relative z-10 bg-white/95 backdrop-blur-sm rounded-xl">
      {/* Area label */}
      <div className="flex items-center gap-2 mb-2.5">
        <div className="w-9 h-9 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0">
          <Icon size={17} className="text-blue-800" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900">{area.id}</p>
          <p className="text-[10px] text-slate-500 leading-4 truncate">{area.name}</p>
        </div>
      </div>

      {/* Specializations */}
      <div className="space-y-1.5">
        {area.courses.map((course) => {
          const isSelected = selectedCourse?.title === course;
          return (
            <button
              key={course}
              onClick={() => onSelect(course)}
              className={`group w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs transition-all ${
                isSelected
                  ? "bg-blue-800 border-blue-800 text-white"
                  : "bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              <span className="leading-4">{course}</span>
              <ChevronRight
                size={13}
                className={`shrink-0 ${
                  isSelected ? "text-white" : "text-slate-400 group-hover:text-blue-700"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ================================= COURSE INFORMATION ================================= */

function CourseInformation({ course }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm">
      {/* Category */}
      <div className="flex items-center gap-2 text-xs font-semibold text-blue-800">
        <span className="px-2.5 py-1 rounded-full bg-blue-50">{course.shortArea}</span>
        <span className="text-slate-400">/</span>
        <span>{course.area}</span>
      </div>

      {/* Title */}
      <h3 className="mt-4 text-2xl font-bold text-slate-900 leading-tight">{course.title}</h3>

      {/* Description */}
      <p className="mt-4 text-sm text-slate-600 leading-6">{course.description}</p>

      {/* Skills */}
      <div className="mt-6">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Wrench size={17} className="text-blue-800" />
          Skills you can develop
        </h4>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {course.skills.map((skill) => (
            <div key={skill} className="flex items-start gap-2 text-xs text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-700 mt-1.5 shrink-0"></span>
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Career Opportunities */}
      <div className="mt-6">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Briefcase size={17} className="text-blue-800" />
          Career opportunities
        </h4>
        <div className="mt-3 space-y-2">
          {course.careers.map((career) => (
            <div key={career} className="text-xs text-slate-600">
              • {career}
            </div>
          ))}
        </div>
      </div>

      {/* Google Drive */}
      <div className="mt-7 pt-5 border-t border-slate-100">
        {course.drive !== "#" ? (
          <a
            href={course.drive}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-800 text-white text-sm font-semibold hover:bg-blue-900 transition-colors"
          >
            Open Google Drive
            <ExternalLink size={16} />
          </a>
        ) : (
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-center">
            <p className="text-xs text-slate-500">Learning materials coming soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TVLCourses;