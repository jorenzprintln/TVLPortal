import { useState } from "react";
import { Menu, X, ExternalLink } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-900 flex items-center justify-center">
              <span className="text-white font-bold text-lg">TVL</span>
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900">
                TVL Portal
              </h1>
              <p className="text-xs text-slate-500">
                Learn. Build. Grow.
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="text-sm font-medium text-slate-700 hover:text-blue-900 transition"
            >
              Home
            </a>

            <a
                href="#quick-access"
                className="text-sm font-medium text-slate-700 hover:text-blue-900 transition"
            >
                Quick Access
            </a>

            <a
              href="#courses"
              className="text-sm font-medium text-slate-700 hover:text-blue-900 transition"
            >
              TVL Courses
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-slate-700 hover:text-blue-900 transition"
            >
              About
            </a>
          </nav>

          {/* Desktop Google Classroom Button */}
          <div className="hidden md:block">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-900 text-white text-sm font-medium hover:bg-blue-800 transition"
            >
              Google Classroom
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-700"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <nav className="flex flex-col gap-4">
              <a
                href="#home"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700"
              >
                Home
              </a>

              <a
                href="#courses"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700"
              >
                TVL Courses
              </a>

              <a
                href="#about"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700"
              >
                About
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-900 text-white text-sm font-medium"
              >
                Google Classroom
                <ExternalLink size={16} />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;