export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="min-h-screen bg-[#2F4F3E] text-[#F6EEDC] relative overflow-hidden">
        {/* Background text pattern */}
        <div className="absolute inset-0 flex flex-col justify-center items-end pr-12 opacity-10">
          <h1 className="text-[120px] md:text-[150px] leading-none font-serif select-none">PORTFOLIO</h1>
          <h1 className="text-[120px] md:text-[150px] leading-none font-serif select-none text-[#F4B41A]">ENGINEER</h1>
          <h1 className="text-[120px] md:text-[150px] leading-none font-serif select-none">STUDENT</h1>
          <h1 className="text-[120px] md:text-[150px] leading-none font-serif select-none text-[#F4B41A]">PORTFOLIO</h1>
        </div>

   {/* ================= HERO CONTENT ================= */}
<div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-20 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
  
  {/* LEFT - Image */}
  <div className="relative flex justify-center md:justify-start">
    <div className="bg-[#B86A3E] rounded-xl overflow-hidden shadow-2xl w-full max-w-md md:max-w-none">
      <img
        src="/public/photo cv .jpeg"
        alt="Kenza Raihan"
        className="w-full h-[500px] md:h-[550px] object-cover grayscale hover:grayscale-0 transition duration-500"
      />
      <div className="absolute bottom-0 left-0 w-full bg-[#2F4F3E] bg-opacity-90 text-[#F6EEDC] p-4 md:p-6">
        <p className="text-sm md:text-base leading-relaxed">
          Passionnée par le développement mobile, les ERP et les solutions intelligentes.
        </p>
      </div>
    </div>
  </div>

  {/* RIGHT - Info / badges */}
  <div className="flex flex-col justify-center gap-6">
    <h1 className="text-4xl md:text-5xl font-serif mb-4">
      Hi, I'm <span className="text-[#F4B41A]">Kenza</span>
    </h1>
    <p className="text-base md:text-lg leading-relaxed mb-6">
      Étudiante en ingénierie informatique & réseaux, spécialisée en développement web et mobile.
    </p>

    {/* Mini badges / traits forts */}
    <div className="flex flex-wrap gap-4 mb-6">
      <span className="bg-[#F4B41A] text-black px-4 py-2 rounded-full font-medium shadow-sm">Mobile Dev</span>
      <span className="bg-[#F4B41A] text-black px-4 py-2 rounded-full font-medium shadow-sm">ERP Enthusiast</span>
      <span className="bg-[#F4B41A] text-black px-4 py-2 rounded-full font-medium shadow-sm">Problem Solver</span>
    </div>

    {/* Call-to-action */}
    <a
      href="#contact"
      className="inline-block bg-[#F4B41A] text-black px-6 md:px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
    >
      Get in touch!
    </a>
  </div>
</div>

{/* Scroll Button */}
<div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
  <div className="bg-[#F4B41A] text-black px-8 py-4 rounded-full animate-bounce cursor-pointer shadow-md">
    Scroll down
  </div>
</div>

      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="bg-[#F6EEDC] text-[#0F0F0F] py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* LEFT */}
          <div>
            <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-6 md:mb-8">
              Hello,<br />I'm Kenza!
            </h2>
            <p className="text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Étudiante en ingénierie informatique & réseaux, spécialisée en développement web et mobile.
              Intéressée par les ERP, les systèmes intelligents et la création de solutions performantes
              orientées utilisateur.
            </p>
            <a
              href="https://linkedin.com"
              className="inline-block bg-[#F4B41A] text-black px-6 md:px-8 py-3 rounded-full hover:scale-105 transition shadow-sm"
            >
              🔍 linkedin.com/in/kenza-raihan
            </a>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <div className="bg-[#2F4F3E] p-4 md:p-6 rounded-xl shadow-lg">
              <img
                src="/public/photo cv .jpeg"
                alt="Kenza Raihan Portrait"
                className="w-full h-[400px] md:h-[450px] object-cover rounded-lg"
              />
            </div>

            {/* Badges */}
            <div className="absolute -bottom-6 -right-6 bg-[#F4B41A] text-black px-4 py-2 rounded-full text-sm shadow-md">
              Engineering student
            </div>
            

            {/* Contact Card */}
            <div className="absolute -bottom-20 -left-30 bg-black text-[#F6EEDC] p-6 rounded-lg w-72 md:w-80 shadow-lg">
              <h3 className="font-serif text-2xl md:text-3xl mb-2 md:mb-4">Contact</h3>
              <p className="text-sm md:text-base mb-1 md:mb-2">📍 Morocco</p>
              <p className="text-sm md:text-base mb-1 md:mb-2">✉️ kenza.raihan@email.com</p>
              <p className="text-sm md:text-base">📞 +212 XX XX XX XX</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RESUME ================= */}
      <section id="resume" className="bg-[#2F4F3E] text-[#F6EEDC] py-24 md:py-32 px-6 md:px-12 relative">
        <div className="absolute right-12 md:right-20 top-12 md:top-20 text-[100px] md:text-[120px] font-serif opacity-10 select-none">
          RESUME<br />RESUME
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 relative z-10">
          {/* Education */}
          <div className="space-y-12 md:space-y-16">
            <div>
  <h2 className="font-serif text-4xl md:text-5xl mb-6 md:mb-10 text-[#F4B41A]">Education</h2>

  <div className="relative border-l-2 border-[#F4B41A] pl-8 md:pl-12 space-y-8">
    {/* Timeline Item 1 */}
    <div className="relative">
      <span className="absolute -left-5 md:-left-6 top-1.5 w-4 h-4 md:w-5 md:h-5 bg-[#F4B41A] rounded-full"></span>
      <p className="text-lg md:text-xl font-semibold">2021 – 2023</p>
      <h3 className="text-xl md:text-2xl mt-1 md:mt-2">Classes préparatoires intégrées</h3>
      <p className="text-[#E5E0D8] mt-1 md:mt-2">Mathématiques, informatique, réseaux</p>
    </div>

    {/* Timeline Item 2 */}
    <div className="relative">
      <span className="absolute -left-5 md:-left-6 top-1.5 w-4 h-4 md:w-5 md:h-5 bg-[#F4B41A] rounded-full"></span>
      <p className="text-lg md:text-xl font-semibold">2023 – 2026</p>
      <h3 className="text-xl md:text-2xl mt-1 md:mt-2">Cycle ingénieur – Informatique & Réseaux</h3>
      <p className="text-[#E5E0D8] mt-1 md:mt-2">Développement mobile, ERP & solutions intelligentes</p>
    </div>
  </div>
</div>


            {/* Experience */}
            <div className="relative group">
  <div className="absolute -inset-1 bg-gradient-to-r from-[#F4B41A] to-[#B86A3E] rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
  <div className="relative bg-[#F4B41A] text-black p-6 md:p-10 rounded-lg shadow-2xl">
    <h2 className="font-serif text-4xl md:text-5xl mb-6 md:mb-8">Experience</h2>
    
    <div className="space-y-6">
      {/* AGO IT Solutions */}
      <div className="border-l-4 border-black pl-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl md:text-2xl font-bold">AGO IT Solutions</h3>
          <span className="text-sm font-semibold bg-black text-[#F4B41A] px-3 py-1 rounded-full">2025</span>
        </div>
        <p className="text-sm md:text-base font-medium mb-2">Stage - Développement mobile</p>
        <ul className="space-y-1 text-sm md:text-base">
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Développement mobile Flutter</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>ERP CRM Softigo</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Intégration API & travail en équipe backend</span>
          </li>
        </ul>
      </div>

      {/* Pol IT */}
      <div className="border-l-4 border-black pl-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl md:text-2xl font-bold">Pol IT</h3>
          <span className="text-sm font-semibold bg-black text-[#F4B41A] px-3 py-1 rounded-full">2024</span>
        </div>
        <p className="text-sm md:text-base font-medium mb-2">Stage - Développement web</p>
        <ul className="space-y-1 text-sm md:text-base">
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Site vitrine & formulaire dynamique</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Conception UML</span>
          </li>
          <li className="flex items-start gap-2">
            <span>•</span>
            <span>Participation au design mobile</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>
          </div>

          {/* Skills & Languages */}
         <div className="space-y-12 md:space-y-16">
  {/* Technical Skills */}
  <div>
    <h2 className="font-serif text-4xl md:text-5xl mb-6 md:mb-8 text-[#F4B41A]">Technical Skills</h2>
    <div className="flex flex-wrap gap-3">
      {["React", "Flutter", "Spring Boot", "Python", "MySQL", "Firebase", "Git", "REST APIs"].map((skill) => (
        <span
          key={skill}
          className="bg-[#2F4F3E] text-[#F6EEDC] px-4 py-2 rounded-full shadow-sm text-sm md:text-base hover:bg-[#F4B41A] hover:text-black transition"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>

  {/* Languages */}
  <div>
    <h2 className="font-serif text-4xl md:text-5xl mb-4 md:mb-6 text-[#F4B41A]">Languages</h2>
    <div className="flex flex-wrap gap-6">
      {[
        { name: "Arabic", level: 5 },
        { name: "French", level: 4 },
        { name: "English", level: 4 },
      ].map((lang) => (
        <div key={lang.name} className="flex items-center gap-2 text-sm md:text-base">
          <span className="font-medium">{lang.name}:</span>
          <span className="text-[#F4B41A]">
            {"★".repeat(lang.level) + "☆".repeat(5 - lang.level)}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>

        </div>
      </section>
    </>
  )
}
