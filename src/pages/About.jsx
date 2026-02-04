import React, { useState } from 'react';
import { ArrowUpRightIcon, DownloadIcon } from "../components/Icons";

// 1. AJOUT DU COMPOSANT MANQUANT POUR LES SKILLS
const SkillBadge = ({ name }) => (
  <span className="bg-teal-50 text-teal-700 px-4 py-1 rounded-full text-sm font-medium border border-teal-100">
    {name}
  </span>
);

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'Application Mobile (Flutter)',
    description: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const sendToWhatsApp = (e) => {
    e.preventDefault();
    const phoneNumber = "212660553888"; 
    const message = `Bonjour Kenza !%0A%0A` +
      `*Nouveau projet de :* ${formData.name}%0A` +
      `*Type :* ${formData.type}%0A` +
      `*Description :* ${formData.description}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    setIsModalOpen(false);
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isModalOpen ? 'overflow-hidden' : ''}`}>

      {/* --- HERO SECTION --- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Bonjour, je suis <span className="text-teal-500">Kenza RAIHAN</span>
        </h1>
        <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto mb-8">
          Ingénieure informatique passionnée par le développement mobile, le web et l’intelligence artificielle. Je crée des expériences digitales qui allient innovation, performance et simplicité.
        </p>
        <div className="flex justify-center gap-6">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-teal-500 text-white px-8 py-3 rounded-full hover:bg-teal-600 transition flex items-center space-x-2 shadow-lg"
          >
            <span>Démarrer un projet</span>
            <ArrowUpRightIcon />
          </button>
           <a 
  href="/CV_Kenza_Raihan.pdf"
  download="CV_Kenza_Raihan.pdf"
  className="bg-white text-black px-8 py-3 rounded-full hover:bg-gray-100 transition no-underline inline-block font-bold"
>
  Télécharger CV
</a>
        </div>
      </section>

      {/* --- SECTION PARCOURS AVEC DÉCORATION PHOTO --- */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Une approche centrée sur <br/>
            <span className="text-teal-500 underline decoration-teal-200 underline-offset-8">l'innovation</span>
          </h2>
          <div className="space-y-4 text-gray-600 text-lg">
            <p>
              Mon parcours d'ingénieure m'a appris que le code n'est qu'un outil. Ce qui compte vraiment, c'est la valeur ajoutée pour l'utilisateur final.
            </p>
            
          </div>
          
          <div className="mt-8 flex flex-wrap gap-2">
            {["Flutter", "React", "Node.js", "Python", "IA / ML", "UML", "ERP/CRM"].map(skill => (
              <SkillBadge key={skill} name={skill} />
            ))}
          </div>
        </div>

        {/* --- ZONE PHOTO AVEC DÉCORATION RÉTABLIE --- */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative group">
            {/* Rectangle de décoration en arrière-plan */}
            <div className="absolute -inset-4 bg-teal-100 rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
            
            {/* Conteneur de l'image */}
            <div className="relative w-72 h-80 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500">
              <img
                src="/public/photo cv .jpeg"
                alt="Kenza RAIHAN Portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- TIMELINE --- */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Quelques étapes clés</h2>
          <div className="space-y-12 relative border-l-2 border-teal-100 ml-6 md:ml-10">
            <div className="relative pl-10">
              <div className="absolute -left-[11px] top-2 w-5 h-5 bg-teal-500 rounded-full border-4 border-white shadow"></div>
              <p className="text-teal-600 font-bold mb-1">2025</p>
              <h3 className="text-xl font-bold mb-2">Développeuse Mobile Flutter @ AGO IT Solutions</h3>
              <p className="text-gray-600">Intégration ERP CRM et optimisation des flux API.</p>
            </div>
            <div className="relative pl-10">
              <div className="absolute -left-[11px] top-2 w-5 h-5 bg-teal-500 rounded-full border-4 border-white shadow"></div>
              <p className="text-teal-600 font-bold mb-1">2024</p>
              <h3 className="text-xl font-bold mb-2">Stage Développement Web @ Pol IT</h3>
              <p className="text-gray-600">Conception UML et création de sites vitrines réactifs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Nouveau Projet </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={sendToWhatsApp} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Votre Nom</label>
                <input required type="text" name="name" className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Ex: RAIHAN kenza" onChange={handleInputChange} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Type de service</label>
                <select name="type" className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" onChange={handleInputChange}>
                  <option>Application Mobile (Flutter)</option>
                  <option>Site Web (React/Next)</option>
                  <option>Intelligence Artificielle</option>
                  <option>Consulting Technique</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea required name="description" rows="3" className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Dites-moi en plus..." onChange={handleInputChange}></textarea>
              </div>
              <button type="submit" className="w-full bg-[#25D366] text-white font-bold py-3 rounded-lg hover:bg-[#128C7E] transition flex items-center justify-center space-x-3 shadow-lg">
                <span>Envoyer sur WhatsApp</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}