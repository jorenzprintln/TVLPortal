import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MessageCircle,
} from "lucide-react";

import {
  FaFacebookF,
  FaFacebookMessenger,
} from "react-icons/fa";

import {
  SiGmail,
  SiGoogleclassroom,
} from "react-icons/si";

function QuickAccess() {
  const links = [
    {
      title: "Facebook",
      description:
        "Follow the teacher's Facebook page for updates and announcements.",
      action: "Visit Facebook",
      href: "#",
      icon: FaFacebookF,
    },
    {
      title: "Messenger",
      description:
        "Send a message for questions, concerns, or class-related inquiries.",
      action: "Message Teacher",
      href: "#",
      icon: FaFacebookMessenger,
    },
    {
      title: "Gmail",
      description:
        "Send respectful emails for school-related communication and concerns.",
      action: "Send Email",
      href: "#",
      icon: SiGmail,
    },
    {
      title: "Google Classroom",
      description:
        "Access your class, activities, assignments, and learning materials.",
      action: "Join Classroom",
      href: "#",
      icon: SiGoogleclassroom,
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

        </div>
      </div>
    </section>
  );
}

export default QuickAccess;