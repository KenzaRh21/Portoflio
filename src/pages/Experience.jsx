import React from 'react';

const ExperienceItem = ({ year, company, role, description, skills, isLast }) => (
  <div className="relative pl-12 pb-16">
    {/* Ligne verticale de connexion */}
    {!isLast && (
      <div className="absolute left-[11px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-teal-500 via-gray-100 to-transparent"></div>
    )}

    {/* Point indicateur (Node) */}
    <div className="absolute left-0 top-2 w-6 h-6 rounded-full border-4 border-white bg-teal-500 shadow-sm z-10"></div>

    <div className="group relative bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-teal-500/20 transition-all duration-500">
      {/* Badge Année flottant */}
      <div className="absolute -top-4 right-8 bg-gray-900 text-white px-4 py-1 rounded-full text-xs font-mono font-bold tracking-widest">
        {year}
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
        <div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">{role}</h3>
          <p className="text-teal-600 font-bold flex items-center gap-2">
            <span className="w-4 h-[1px] bg-teal-500"></span>
            {company}
          </p>
        </div>
      </div>

      <p className="text-gray-500 text-lg leading-relaxed mb-6 max-w-3xl">
        {description}
      </p>

      {/* Tags de réalisations spécifiques */}
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill} className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-mono font-bold rounded-md border border-gray-100 group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-colors">
            # {skill}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default function Experience() {
  const experiences = [
    {
  year: "2025-2026 (actuel)",
  role: "Développeuse IA & Intégration ERP",
  company: "Projet de Fin d'Études",
  description: "Développement de modules IA pour l'ERP Dolibarr : assistant conversationnel, analyse prédictive (CA, scoring clients), automatisation intelligente. Architecture FastAPI avec modèles ML/LLM intégrés au cœur de l'ERP.",
  skills: ["Python", "FastAPI", "Machine Learning", "Dolibarr ERP", "LLM", "API Design"]
},
    {
      year: "2025 ",
      role: "Développeuse Mobile Flutter",
      company: "AGO IT Solutions",
      description: "Responsable de l'extension mobile de l'ERP Softigo. Travail intensif sur la synchronisation des données CRM et l'optimisation des requêtes API pour les utilisateurs en mobilité. Collaboration étroite avec l'équipe backend pour l'intégration de nouvelles fonctionnalités.",
      skills: ["Flutter", "Dart", "ERP Integration", "API REST", "Agile"]
    },
    {
      year: "2024",
      role: "Stagiaire Développeuse Web",
      company: "Pol IT",
      description: "Conception et développement de sites vitrines réactifs. Phase importante de modélisation UML avant implémentation et mise en place de formulaires dynamiques complexes.",
      skills: ["HTML/CSS", "JavaScript", "UML", "UI/UX Design"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] py-24 px-6 relative">
      {/* Grille Blueprint */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_6rem] -z-10"></div>

      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <header className="mb-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-teal-500 font-mono font-bold tracking-widest text-sm">05 // WORK_HISTORY</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-none">
            EXP<span className="text-teal-500 italic">.</span>
          </h1>
        </header>

        {/* Timeline des expériences */}
        <div className="mt-12">
          {experiences.map((exp, index) => (
            <ExperienceItem 
              key={index}
              {...exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>

        {/* Note de fin style Terminal */}
        <div className="mt-10 p-6 bg-teal-50 border border-teal-100 rounded-2xl flex items-start gap-4">
          <div className="text-teal-500 text-xl mt-1">💡</div>
          <p className="text-teal-800 text-sm leading-relaxed font-medium">
            <strong>Mon approche :</strong> Chaque expérience est pour moi un cycle d'ingénierie complet : 
            analyse du besoin, conception d'architecture, et déploiement de solutions scalables.
          </p>
        </div>

      </div>
    </div>
  );
}