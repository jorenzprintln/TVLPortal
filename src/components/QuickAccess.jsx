import {
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaFacebookMessenger,
} from "react-icons/fa";

import {
  SiGmail,
  SiGoogleclassroom,
} from "react-icons/si";

const teacherLinks = {
  facebook: "https://www.facebook.com/mariazia.duran.9",
  messenger: "https://m.me/mariazia.duran.9",
  gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=mariazia.duran%40deped.gov.ph",
};

const classroomGroups = [
  {
    name: "AFA 11 Tech-Pro",
    subjects: [
      {
        name: "Poultry - Chicken NC II",
        href: "https://classroom.google.com/c/ODc0MjUyNDgwNzk0?cjc=6pugdf7o",
        image:
          "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    name: "ALS 12 HUMSS",
    subjects: [
      {
        name: "Media & Information Literacy",
        href: null,
        image:
          "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Trends, Networks & Critical Thinking Skills in the 21st Century",
        href: null,
        image:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    name: "ALS 11 Tech-Pro",
    subjects: [
      {
        name: "Kitchen Operation - Cookery NC II",
        href: "https://classroom.google.com/c/ODkwNDU1Njk4MDM1?cjc=cfxpxan3",
        image:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
];

function QuickAccess() {
  const links = [
    {
      title: "Facebook",
      description:
        "Follow the teacher's Facebook page for updates and announcements.",
      action: "Visit Facebook",
      href: teacherLinks.facebook,
      icon: FaFacebookF,
    },
    {
      title: "Messenger",
      description:
        "Send a message for questions, concerns, or class-related inquiries.",
      action: "Message Teacher",
      href: teacherLinks.messenger,
      icon: FaFacebookMessenger,
    },
    {
      title: "Gmail",
      description:
        "Send respectful emails for school-related communication and concerns.",
      action: "Send Email",
      href: teacherLinks.gmail,
      icon: SiGmail,
    },
  ];

  return (
    <section
      id="quick-access"
      className="bg-white border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">

        {/* Section Header */}
        <div className="max-w-2xl mb-8 sm:mb-10">
          <p className="text-sm font-semibold text-blue-800 mb-2">
            QUICK ACCESS
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Stay connected
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
            Access important communication channels and your Google
            Classroom from one convenient place.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">

          {links.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all duration-200"
              >

                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-blue-100 flex items-center justify-center mb-5">
                  <Icon
                    size={21}
                    className="text-blue-800"
                  />
                </div>

                {/* Content */}
                <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                  {link.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-6">
                  {link.description}
                </p>

                {/* Action */}
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-800">
                  {link.action}

                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </div>

              </a>
            );
          })}

          <a
            href="#classroom-links"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("classroom-links")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="group bg-blue-800 border border-blue-800 rounded-xl p-5 sm:p-6 text-white hover:bg-blue-900 hover:shadow-md transition-all"
          >
            <div className="w-11 h-11 rounded-lg bg-white/15 flex items-center justify-center mb-5">
              <SiGoogleclassroom size={21} />
            </div>

            <h3 className="text-base sm:text-lg font-semibold">
              Google Classroom
            </h3>

            <p className="mt-2 text-sm text-blue-100 leading-6">
              Choose your class and open the correct subject classroom.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
              View class links
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
          </a>

        </div>

        {/* Google Classroom Classes */}
        <div id="classroom-links" className="mt-12 scroll-mt-6">
          <div className="flex items-center gap-2">
            <SiGoogleclassroom size={21} className="text-blue-800" />
            <h3 className="text-xl font-bold text-slate-900">
              Google Classroom Classes
            </h3>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {classroomGroups.map((group) => (
              <div
                key={group.name}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5"
              >
                <h4 className="text-base font-semibold text-slate-900">
                  {group.name}
                </h4>

                <div className="mt-3 space-y-2">
                  {group.subjects.map((subject) =>
                    subject.href ? (
                      <a
                        key={subject.name}
                        href={subject.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundImage: `linear-gradient(90deg, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.42)), url(${subject.image})`,
                        }}
                        className="min-h-24 flex items-end justify-between gap-3 rounded-lg bg-cover bg-center border border-slate-300 p-3 text-sm text-white hover:border-blue-300 transition-colors"
                      >
                        <span className="font-medium">{subject.name}</span>
                        <ArrowUpRight size={16} className="shrink-0" />
                      </a>
                    ) : (
                      <div
                        key={subject.name}
                        style={{
                          backgroundImage: `linear-gradient(90deg, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.42)), url(${subject.image})`,
                        }}
                        className="min-h-24 flex flex-col justify-end rounded-lg bg-cover bg-center border border-slate-300 p-3 text-white"
                      >
                        <p className="text-sm font-medium">{subject.name}</p>
                        <p className="mt-1 text-xs text-slate-200">
                          Classroom link coming soon
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuickAccess;