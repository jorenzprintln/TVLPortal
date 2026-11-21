import {
  GraduationCap,
  ArrowUp,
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

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-blue-800 flex items-center justify-center">
                <GraduationCap
                  size={21}
                  className="text-white"
                />
              </div>

              <div>
                <p className="text-white font-bold">
                  TVL Learning Portal
                </p>

                <p className="text-xs text-slate-400">
                  Learn. Build. Grow.
                </p>
              </div>

            </div>

            <p className="mt-5 max-w-sm text-sm text-slate-400 leading-6">
              A student learning portal designed to provide easy access
              to TVL courses, learning resources, and important
              communication channels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3">

              <a
                href="#home"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                Home
              </a>

              <a
                href="#quick-access"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                Quick Access
              </a>

              <a
                href="#courses"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                TVL Courses
              </a>

              <a
                href="#about"
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                About the Teacher
              </a>

            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
              Connect
            </h3>

            <p className="mt-4 text-sm text-slate-400 leading-6">
              Stay connected with your teacher through the available
              communication channels.
            </p>

            <div className="mt-5 flex items-center gap-3">

              {/* Facebook */}
              <a
                href={teacherLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-colors"
              >
                <FaFacebookF size={17} />
              </a>

              {/* Messenger */}
              <a
                href={teacherLinks.messenger}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Messenger"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-colors"
              >
                <FaFacebookMessenger size={18} />
              </a>

              {/* Gmail */}
              <a
                href={teacherLinks.gmail}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-colors"
              >
                <SiGmail size={17} />
              </a>

              {/* Google Classroom */}
              <a
                href="#classroom-links"
                aria-label="Google Classroom"
                className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-colors"
              >
                <SiGoogleclassroom size={18} />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-xs sm:text-sm text-slate-500 text-center sm:text-left">
            © {currentYear} TVL Learning Portal. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
          >
            Back to top
            <ArrowUp size={15} />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;