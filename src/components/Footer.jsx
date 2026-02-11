export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left - Copyright */}
          <p className="text-gray-600 text-sm">
            © 2026 Kenza Raihan. All rights reserved.
          </p>

          {/* Center - Links */}
          <div className="flex gap-6 text-sm">
            <a 
              href="https://github.com/KenzaRh21" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#F4B41A] transition-colors"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/kenza-raihan-63231b269/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#F4B41A] transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href="mailto:raihankenza@gmail.com" 
              className="text-gray-600 hover:text-[#F4B41A] transition-colors"
            >
              Email
            </a>
          </div>

          {/* Right - Location */}
          <p className="text-gray-600 text-sm">
            Made in Morocco 🇲🇦
          </p>
        </div>
      </div>
    </footer>
  );
}