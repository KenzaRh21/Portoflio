import React from 'react';

const ContactRow = ({ label, value, href, actionLabel }) => (
  <div className="group grid grid-cols-1 md:grid-cols-12 items-center py-8 border-b border-gray-200 hover:bg-gray-50/50 transition-all px-4">
    <div className="md:col-span-3">
      <span className="text-xs font-mono font-black text-teal-600 uppercase tracking-[0.2em]">{label}</span>
    </div>
    <div className="md:col-span-6 mt-2 md:mt-0">
      <span className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tighter">{value}</span>
    </div>
    <div className="md:col-span-3 mt-4 md:mt-0 md:text-right">
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-teal-500 transition-colors"
      >
        <span>{actionLabel}</span>
        <span className="text-lg">→</span>
      </a>
    </div>
  </div>
);

export default function Contact() {
  const handleDownloadCV = () => {
    // Créer un lien temporaire pour télécharger le CV
    const link = document.createElement('a');
    link.href = '/CV RAIHAN kenza.pdf'; // Chemin vers votre CV dans le dossier public
    link.download = 'CV_Kenza_Raihan_2026.pdf'; // Nom du fichier téléchargé
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-white py-24 px-6 relative">
      {/* Background : Fine technical grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-40"></div>

      <div className="max-w-6xl mx-auto relative">
        
        {/* Header Section - Style Document Technique */}
        <header className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b-2 border-gray-900 pb-12">
          <div className="w-full">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
              <span className="font-mono text-xs font-bold tracking-widest uppercase text-gray-400">Status: Remote / On-site Ready</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-gray-900 leading-none tracking-tighter">
              CONTACT<span className="text-teal-500">.</span>
            </h1>
          </div>
          <div className="w-full md:text-right">
            <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-md md:ml-auto">
              Ingénierie de solutions intelligentes & développement mobile haute performance. 
              Disponible pour collaborations techniques.
            </p>
          </div>
        </header>

        {/* Section de données de contact */}
        <div className="border-t border-gray-900">
          <ContactRow 
            label="Professional Network" 
            value="LinkedIn / Kenza Raihan" 
            href="https://www.linkedin.com/in/kenza-raihan-63231b269/"
            actionLabel="Connect"
          />
          <ContactRow 
            label="Source Code" 
            value="GitHub / @kenzaraihan" 
            href="https://github.com/KenzaRh21"
            actionLabel="Review Code"
          />
          <ContactRow 
            label="Direct Line" 
            value="+212 660 553 888" 
            href="https://wa.me/212660553888"
            actionLabel="WhatsApp"
          />
          <ContactRow 
            label="Official Mail" 
            value="raihankenza@gmail.com" 
            href="mailto:raihankenza@gmail.com"
            actionLabel="Send Email"
          />
        </div>

        {/* Localisation & Disponibilité */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
            <h3 className="font-mono text-xs font-bold text-teal-600 mb-4 uppercase tracking-widest">// Localisation</h3>
            <p className="text-xl font-bold text-gray-900">Casablanca, Maroc</p>
            <p className="text-gray-500 text-sm mt-1">UTC+1 Timezone</p>
          </div>
          
          <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 md:col-span-2 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="font-mono text-xs font-bold text-teal-600 mb-4 uppercase tracking-widest">// Documentation</h3>
              <p className="text-xl font-bold text-gray-900">Curriculum Vitae 2026</p>
              <p className="text-gray-500 text-sm mt-1">Format PDF - 2.4 MB</p>
            </div>
            <button 
              onClick={handleDownloadCV}
              className="w-full md:w-auto bg-teal-500 text-black px-8 py-4 rounded-xl font-black hover:bg-teal-400 transition shadow-lg shadow-teal-500/20"
            >
              DOWNLOAD CV
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

