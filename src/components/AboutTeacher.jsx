import {
  BookOpen,
  Wrench,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

import teacherPhoto from "../assets/profile-pic-fotor-enhance-20261107124238.jpg";

import {
  FaFacebookF,
  FaFacebookMessenger,
} from "react-icons/fa";  

import {
  SiGmail,
} from "react-icons/si";    

const teacher = {
  name: "Maria Zia Duran",
  role: "TVL Teacher",

  bio: "Welcome! I’m Maria Zia Duran, a Technical-Vocational-Livelihood (TVL) teacher committed to helping students develop practical skills, explore their interests, and prepare for future opportunities.",

  description:
    "This learning portal provides students with convenient access to learning resources, important links, and communication channels in one place.",

  teachingFocus: [
    {
      title: "Practical Learning",
      icon: BookOpen,
    },
    {
      title: "Technical Skills",
      icon: Wrench,
    },
    {
      title: "Student Development",
      icon: Users,
    },
    {
      title: "Career Preparation",
      icon: BriefcaseBusiness,
    },
  ],

  facebook: "https://www.facebook.com/mariazia.duran.9",
  messenger: "https://m.me/mariazia.duran.9",
  gmail: "mariazia.duran@deped.gov.ph",
};

const composeEmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  teacher.gmail
)}`;

function AboutTeacher() {
  return (
    <section
      id="about"
      className="bg-slate-50 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">

        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-blue-800 mb-2">
            ABOUT THE TEACHER
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Meet your teacher
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
            Get to know the teacher behind this learning portal and the
            learning environment created to support TVL students.
          </p>
        </div>

        {/* Teacher Profile */}
        <div className="grid lg:grid-cols-[360px_1fr] gap-10 lg:gap-14 items-center">

          {/* Teacher Photo */}
        <div className="flex justify-center lg:justify-start">
            <div className="relative">

            {/* Decorative Shape */}
            <div className="absolute -inset-2 rounded-[1.5rem] bg-blue-100 rotate-2" />

            <div className="relative w-56 h-64 sm:w-60 sm:h-68 rounded-[1.5rem] bg-white border border-slate-200 shadow-md overflow-hidden">
              <img
                src={teacherPhoto}
                alt={`${teacher.name} - ${teacher.role}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
        </div>
        </div>

          {/* Teacher Information */}
          <div>

            <p className="text-sm font-semibold text-blue-800">
              {teacher.role}
            </p>

            <h3 className="mt-1 text-3xl sm:text-4xl font-bold text-slate-900">
              {teacher.name}
            </h3>

            <div className="w-14 h-1 bg-blue-800 rounded-full mt-4 mb-6" />

            <p className="text-sm sm:text-base text-slate-600 leading-7">
              {teacher.bio}
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-7">
              {teacher.description}
            </p>

            {/* Teaching Focus */}
            <div className="mt-8">

              <h4 className="text-base font-semibold text-slate-900 mb-4">
                Teaching Focus
              </h4>

              <div className="grid sm:grid-cols-2 gap-3">

                {teacher.teachingFocus.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                        <Icon
                          size={18}
                          className="text-blue-800"
                        />
                      </div>

                      <span className="text-sm text-slate-700">
                        {item.title}
                      </span>
                    </div>
                  );
                })}

              </div>
            </div>

          </div>
        </div>

        {/* Contact */}
        <div className="mt-16 rounded-2xl bg-blue-900 px-6 py-8 sm:px-10 sm:py-10">

          <div className="text-center">

            <h3 className="text-2xl font-bold text-white">
              Connect with your teacher
            </h3>

            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-blue-100 leading-6">
              Have a question or need assistance? Reach out through the
              available communication channels.
            </p>

          </div>

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap justify-center gap-3">

            {/* Facebook */}
            <a
              href={teacher.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-900 text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              <FaFacebookF size={17} />
              Facebook
            </a>

            {/* Messenger */}
            <a
              href={teacher.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-900 text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              <FaFacebookMessenger size={18} />
              Messenger
            </a>

            {/* Gmail */}
            <a
              href={composeEmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Compose an email to ${teacher.gmail}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-900 text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              <SiGmail size={17} />
              Gmail
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutTeacher;