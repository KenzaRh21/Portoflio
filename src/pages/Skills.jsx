import React from 'react';

const SkillBadge = ({ name }) => (
  <div className="group relative px-4 py-2 bg-white/40 backdrop-blur-md border border-white/20 rounded-xl shadow-sm hover:shadow-teal-500/20 hover:border-teal-400 transition-all duration-300">
    <span className="text-gray-700 font-medium group-hover:text-teal-600 transition-colors">
      {name}
    </span>
    {/* Petit point décoratif style terminal */}
    <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-teal-300 opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </div>
);

const SkillSection = ({ title, skills, description }) => (
  <div className="relative p-8 bg-gradient-to-br from-white to-gray-50/50 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50">
    <div className="flex flex-col mb-6">
      <h3 className="text-2xl font-black text-gray-800 tracking-tight mb-2 uppercase text-sm italic border-b-2 border-teal-500 w-fit">
        {title}
      </h3>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
    <div className="flex flex-wrap gap-3">
      {skills.map(s => <SkillBadge key={s} name={s} />)}
    </div>
  </div>
);

export default function Skills() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-20 px-6 overflow-hidden">
      {/* Éléments de fond décoratifs (Blob) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-100/40 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header avec une grille style ingénieur */}
        <header className="mb-20 relative">
          <div className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-bold mb-4 uppercase tracking-widest">
            Stack Technique
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-none">
            SKILLS<span className="text-teal-500">.</span>
          </h1>
          <div className="mt-6 flex flex-col md:flex-row md:items-center gap-6">
            <p className="text-xl text-gray-600 max-w-xl">
              Architecture logicielle, développement mobile et intégration de modèles de <span className="text-gray-900 font-bold underline decoration-teal-400">Deep Learning</span>.
            </p>
            <div className="h-[1px] flex-grow bg-gray-200 hidden md:block"></div>
          </div>
        </header>

        {/* Grille principale asymétrique */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Section Mobile & IA - Plus large car c'est ton point fort */}
          <div className="md:col-span-8">
            <SkillSection 
              title="Intelligence Artificielle & Mobile"
              description="Spécialisée dans les assistants intelligents et le NLP."
              skills={["Flutter", "NLP", "Recherche Sémantique", "Résumé Automatique", "Python", "Flask", "Android"]}
            />
          </div>

          <div className="md:col-span-4">
            <SkillSection 
              title="DevOps & Cloud"
              description="Déploiement et infrastructure."
              skills={["Git", "Docker", "OCI", "Azure SQL"]}
            />
          </div>

          {/* Section Backend & DB */}
          <div className="md:col-span-5">
            <SkillSection 
              title="Backend Engine"
              description="Architectures robustes et scalables."
              skills={["Spring Boot", "J2EE", ".NET", "Java", "PHP"]}
            />
          </div>

          <div className="md:col-span-7">
            <SkillSection 
              title="Ingénierie de données & Systèmes"
              description="Modélisation et gestion de serveurs."
              skills={["MySQL", "Oracle", "SQL Server", "UML", "Linux", "Windows Server", "HTML/CSS", "JS"]}
            />
          </div>
        </div>

        {/* Footer Skill : Certification Card - Design futuriste */}
        <div className="mt-12 bg-gray-900 rounded-[2.5rem] p-1 text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
           <div className="bg-gray-900 rounded-[2.4rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-white">
                <p className="text-teal-400 font-mono mb-2">// Certification Officielle</p>
                <h3 className="text-3xl font-bold">Oracle Cloud Infrastructure 2025</h3>
                <p className="text-gray-400 text-lg">DevOps Professional Certified</p>
              </div>
              <div className="flex -space-x-4">
                {/* Simulation de badges de validation */}
                <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-500/50 flex items-center justify-center backdrop-blur-xl">
                  <span className="text-white text-xs font-bold font-mono">2025</span>
                </div>
                <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center backdrop-blur-xl">
                  <span className="text-white text-xs font-bold font-mono">OCI</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}