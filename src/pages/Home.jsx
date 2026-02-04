import React, { useState } from 'react';
import { Link } from 'react-router-dom';
// Icônes SVG
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export default function PortfolioHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(1);

  const projects = [
    { 
      id: 1, 
      title: "Assistant Juridique Intelligent",
      tags: ["Flutter", "NLP", "IA", "Recherche Sémantique"],
      description: "Application mobile intelligente utilisant le traitement du langage naturel pour l'assistance juridique automatisée. Projet académique de fin d'études.",
      image: true
    },
    { 
      id: 2, 
      title: "ERP Softigo - Mobile",
      tags: ["Flutter", "API Integration", "CRM/ERP", "Spring Boot"],
      description: "Développement de la version mobile de l'ERP Softigo avec intégration complète des modules CRM. Stage professionnel chez AGO IT Solutions.",
      image: true
    },
    { 
      id: 3, 
      title: "Réservation Hôtel Web",
      tags: ["Spring Boot", "MySQL", "Backend", "J2EE"],
      description: "Application web complète de gestion et réservation d'hôtels avec architecture backend robuste et gestion de base de données.",
      image: true
    },
    { 
      id: 4, 
      title: "Gestion des Dépenses",
      tags: [".NET", "SQL Server", "Desktop App", "C#"],
      description: "Application de gestion financière personnelle développée avec .NET Framework pour le suivi des dépenses et budgets.",
      image: true
    },
    { 
      id: 5, 
      title: "Wardrobe App",
      tags: ["Android", "Java", "Mobile", "SQLite"],
      description: "Application Android native de gestion de garde-robe personnelle avec catégorisation et suggestions de tenues.",
      image: true
    }
  ];

  const skills = ["Flutter", "Spring Boot", "IA", ".NET", "Oracle Cloud","ERP"];
  const bottomServices = ["Mobile Development", "Backend & ERP", "IA Appliquée", "DevOps"];

  return (
    <div className="min-h-screen bg-gray-50">
      

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center mb-8">
          <p className="text-teal-500 text-sm mb-4 flex items-center justify-center space-x-2">
            <span className="w-8 h-0.5 bg-teal-500"></span>
            <span>Bienvenue !</span>
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Je suis <span className="text-teal-500">Kenza RAIHAN</span>
            <span className="text-teal-500 text-2xl">*</span>
          </h1>
          <p className="text-gray-600">Ingénieure IT – Développement Mobile & IA</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Circular badge */}
          <div className="absolute -top-10 right-4 md:right-12 w-20 h-20 md:w-24 md:h-24 z-10">
            <div className="w-full h-full border-2 border-teal-500 rounded-full flex items-center justify-center transform rotate-12">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-500 rounded-full flex items-center justify-center text-white">
                <ArrowUpRightIcon />
              </div>
            </div>
          </div>

          {/* Main content card */}
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between">
              {/* Left side - Certifications */}
              <div className="md:w-1/3 mb-8 md:mb-0">
                <div className="text-teal-500 text-4xl mb-4">"</div>
                <p className="text-gray-600 mb-6">
                  Étudiante en 5ᵉ année d'ingénierie informatique et réseaux, spécialisée en développement mobile, ERP et intégration de solutions intelligentes.
                </p>
                
                <p className="text-teal-500 font-bold text-xl">Oracle Cloud <span className="text-black">Certified</span></p>
                <p className="text-gray-500 text-sm">DevOps Professional 2025</p>
              </div>

              {/* Center - Profile Image */}
              <div className="md:w-1/3 flex justify-center mb-20 md:mb-0">
                <div className="relative">
                 <div className="w-48 h-48 md:w-56 md:h-56 bg-teal-500 rounded-full flex items-center justify-center overflow-hidden">
  <img 
    src="/public/photo cv .jpeg" 
    alt="Kenza RAIHAN" 
    className="w-full h-full object-cover"
  />
</div>
             <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-4 whitespace-nowrap z-20">
  
  {/* Bouton Projets - On utilise un lien vers l'ID de la section projets */}
  <Link to="/projects">
  <button className="bg-teal-500 text-white px-8 py-3 rounded-full flex items-center space-x-2 hover:bg-teal-600 transition">
    <span>Projets</span>
    <ArrowUpRightIcon />
  </button>
</Link>

  {/* Lien CV - Corrigé sans le bouton parent */}
  <a 
    href="/CV RAIHAN kenza.pdf" 
    download="CV_Kenza_Raihan.pdf"
    className="bg-white border-2 border-black px-6 py-3 rounded-full hover:bg-gray-50 transition flex items-center space-x-2 no-underline text-black shadow-lg"
  >
    <DownloadIcon />
    <span className="font-bold">CV</span>
  </a>

</div>
                </div>
              </div>

              {/* Right side - Skills & Social */}
              <div className="md:w-1/3 flex flex-col items-center md:items-end">
                <div className="flex flex-wrap gap-2 mb-8 justify-center md:justify-end">
                  {skills.map((skill, index) => (
                    <span 
                      key={index}
                      className={`px-4 py-2 rounded-full text-sm ${
                        index === 1 ? 'bg-teal-500 text-white' : 'bg-white border border-gray-300'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-3">Suivez-moi sur</p>
                <div className="flex space-x-3">
                  {['Li', 'Gh'].map((social, index) => (
                    <div key={index} className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs hover:bg-teal-500 transition cursor-pointer">
                      {social}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom black bar */}
          <div className="bg-black text-white rounded-3xl mt-4 py-6 px-8 flex justify-between items-center overflow-x-auto">
            {bottomServices.map((service, index) => (
              <React.Fragment key={service}>
                <span className="whitespace-nowrap font-medium">{service}</span>
                {index < bottomServices.length - 1 && (
                  <span className="text-teal-500 text-2xl mx-4">+</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-teal-500 text-sm mb-2 flex items-center space-x-2">
            <span className="w-8 h-0.5 bg-teal-500"></span>
            <span>Mes Réalisations</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-teal-500">Projets</span> Techniques
            <span className="text-teal-500">*</span>
          </h2>
        </div>

        <div className="space-y-4">
          {projects.map((project) => (
            <div 
              key={project.id}
              className={`rounded-2xl transition-all ${
                expandedProject === project.id 
                  ? 'bg-black text-white' 
                  : 'bg-white hover:shadow-lg'
              }`}
            >
              <div 
                className="flex justify-between items-center p-6 cursor-pointer"
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              >
                <div className="flex items-center space-x-4">
                  <span className={`text-2xl font-bold ${
                    expandedProject === project.id ? 'text-white' : 'text-gray-400'
                  }`}>
                    0{project.id}.
                  </span>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                </div>
                <button className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  expandedProject === project.id 
                    ? 'bg-teal-500 text-white' 
                    : 'bg-gray-100'
                }`}>
                  <ArrowUpRightIcon />
                </button>
              </div>

              {expandedProject === project.id && project.tags && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-800 px-4 py-2 rounded-lg text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Link to="/projects">
  <button className="bg-teal-500 text-white px-8 py-3 rounded-full flex items-center space-x-2 hover:bg-teal-600 transition">
    <span>Voir Tous Les Projets</span>
    <ArrowUpRightIcon />
  </button>
</Link>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-teal-500 text-sm mb-2 flex items-center space-x-2">
              <span className="w-8 h-0.5 bg-teal-500"></span>
              <span>Compétences Techniques</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-teal-500">Skills</span> & Technologies
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="font-bold text-lg mb-3">Mobile Development</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Flutter</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Android</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Java</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="font-bold text-lg mb-3">Backend & ERP</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Spring Boot</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">.NET</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Softigo</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">🤖</div>
              <h3 className="font-bold text-lg mb-3">IA & NLP</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">NLP</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Recherche Sémantique</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Python</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">💾</div>
              <h3 className="font-bold text-lg mb-3">Bases de Données</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">MySQL</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Oracle</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">SQL Server</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="font-bold text-lg mb-3">DevOps & Cloud</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Git</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Docker</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Oracle Cloud</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition">
              <div className="text-3xl mb-4">🖥️</div>
              <h3 className="font-bold text-lg mb-3">Langages</h3>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Java</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">Python</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">JavaScript</span>
                <span className="bg-white px-3 py-1 rounded-full text-sm border">PHP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-teal-500 text-sm mb-2 flex items-center space-x-2">
            <span className="w-8 h-0.5 bg-teal-500"></span>
            <span>Parcours Professionnel</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-teal-500">Expériences</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-teal-200"></div>

          <div className="space-y-12">
            {/* Experience 1 */}
            <div className="relative pl-20">
              <div className="absolute left-6 top-2 w-5 h-5 bg-teal-500 rounded-full border-4 border-white shadow"></div>
              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">AGO IT Solutions</h3>
                    <p className="text-teal-500 font-medium">Développeuse Mobile Flutter</p>
                  </div>
                  <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm mt-2 md:mt-0 inline-block w-fit">2025</span>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• Développement mobile Flutter</li>
                  <li>• ERP CRM Softigo</li>
                  <li>• Intégration API</li>
                  <li>• Travail en équipe backend</li>
                </ul>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="relative pl-20">
              <div className="absolute left-6 top-2 w-5 h-5 bg-gray-400 rounded-full border-4 border-white shadow"></div>
              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Pol IT</h3>
                    <p className="text-gray-600 font-medium">Stage Développement Web</p>
                  </div>
                  <span className="bg-gray-500 text-white px-4 py-1 rounded-full text-sm mt-2 md:mt-0 inline-block w-fit">2024</span>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• Site vitrine</li>
                  <li>• Formulaire dynamique</li>
                  <li>• Conception UML</li>
                  <li>• Design mobile</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-black text-white rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Travaillons Ensemble</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Disponible pour opportunités professionnelles et projets techniques
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
  <button className="bg-teal-500 text-white px-8 py-3 rounded-full hover:bg-teal-600 transition">
    Me Contacter
  </button>
</Link>
           <a 
  href="/CV_Kenza_Raihan.pdf"
  download="CV_Kenza_Raihan.pdf"
  className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-100 transition no-underline inline-block font-bold"
>
  Télécharger CV
</a>
          </div>
        </div>
      </section>
    </div>
  );
}