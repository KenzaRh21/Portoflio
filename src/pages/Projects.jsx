import React from 'react';
import { ArrowUpRightIcon } from "../components/Icons";

const ProjectCard = ({ title, category, description, tech, featured = false }) => (
  <div className={`relative group p-[1px] rounded-3xl overflow-hidden bg-gradient-to-b from-gray-700 to-transparent hover:from-teal-500 transition-all duration-500 ${featured ? 'md:col-span-12' : 'md:col-span-6'}`}>
    
    {/* Fond de la carte */}
    <div className="bg-[#0B1120] rounded-[calc(1.5rem-1px)] h-full p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
      
      {/* Effet de lueur (glow) en arrière-plan */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px] group-hover:bg-teal-500/20 transition-all"></div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="font-mono text-xs tracking-tighter text-teal-400 border border-teal-500/30 px-3 py-1 rounded-full bg-teal-500/5 uppercase">
            {category}
          </span>
          <span className="text-gray-600 font-mono text-[10px]">VER. 2025.01</span>
        </div>

        <h3 className={`font-bold text-white mb-4 ${featured ? 'text-3xl md:text-5xl' : 'text-2xl'}`}>
          {title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-8 max-w-2xl text-lg">
          {description}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2 mb-8">
          {tech.map(t => (
            <span key={t} className="text-[11px] font-mono text-teal-300/70 py-1 px-2 border border-teal-500/20 rounded bg-teal-500/5">
              &gt; {t}
            </span>
          ))}
        </div>

        <button className="inline-flex items-center space-x-2 text-white font-bold py-3 px-6 rounded-xl bg-white/5 hover:bg-teal-500 transition-all border border-white/10 group-hover:border-teal-400">
          <span>Documentation / Code</span>
          <ArrowUpRightIcon />
        </button>
      </div>
    </div>
  </div>
);

export default function Projects() {
  const projects = [
    {
      title: "Assistant Juridique Intelligent",
      category: "AI & NLP MODULE",
      description: "Système de RAG (Retrieval-Augmented Generation) pour l'analyse sémantique de textes légaux marocains. Implémentation de modèles de résumé automatique.",
      tech: ["Python", "Transformers", "Flask", "Flutter"],
      featured: true
    },
    {
      title: "ERP Softigo Mobile",
      category: "ENTERPRISE SOLUTION",
      description: "Architecture mobile distribuée pour la gestion de stocks et CRM. Optimisation de la latence réseau et gestion du cache offline.",
      tech: ["Flutter", "Dart", "REST API", "Softigo"],
      featured: false
    },
    {
      title: "Smart Wardrobe ML",
      category: "COMPUTER VISION",
      description: "Application Android utilisant CNN pour la classification d'articles vestimentaires et recommandations basées sur la météo.",
      tech: ["Android SDK", "TensorFlow Lite", "Java"],
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white py-24 px-6 relative selection:bg-teal-500/30">
      
      {/* Grille de fond style Blueprint */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Minimaliste */}
        <header className="mb-24">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500 italic">Projects</span>_Academiques
          </h1>
          <div className="max-w-xl h-1 bg-gradient-to-r from-teal-500 to-transparent mb-8"></div>
          <p className="text-gray-400 font-mono text-sm uppercase tracking-widest leading-loose">
            Exploration des systèmes et algorithmes // <br/> 
            Focus sur la performance et l'intelligence appliquée.
          </p>
        </header>

        {/* Liste des projets */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {projects.map((p, index) => (
            <ProjectCard 
              key={index}
              title={p.title}
              category={p.category}
              description={p.description}
              tech={p.tech}
              featured={p.featured}
            />
          ))}
        </div>

        {/* GitHub Link en style Terminal */}
        <div className="mt-20 flex justify-center">
          <div className="bg-[#0B1120] border border-gray-800 p-6 rounded-2xl flex items-center space-x-6">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <code className="text-teal-400 text-sm">git checkout projects_full_history</code>
            <a href="https://github.com" className="bg-teal-500 text-black px-4 py-1 rounded text-xs font-bold hover:bg-teal-400 transition">Execute</a>
          </div>
        </div>
      </div>
    </div>
  );
}