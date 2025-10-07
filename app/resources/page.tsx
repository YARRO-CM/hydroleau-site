"use client";

import Link from "next/link";
import { useState } from "react";

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("tous");

  const resources = [
    {
      id: 1,
      title: "Guide Complet de l'Hydraulique Agricole",
      description: "Manuel détaillé sur les systèmes d'irrigation, la conception des réseaux hydrauliques et l'optimisation de l'utilisation de l'eau en agriculture.",
      category: "guides",
      type: "PDF",
      size: "4.2 MB",
      pages: 156,
      downloadCount: 284,
      date: "2024-01-15",
      tags: ["Irrigation", "Agriculture", "Systèmes hydrauliques", "Guide pratique"],
      level: "Débutant à Avancé"
    },
    {
      id: 2,
      title: "Étude : Modélisation des Bassins Versants",
      description: "Méthodologie complète pour la modélisation hydrologique des bassins versants avec études de cas du Maroc.",
      category: "etudes",
      type: "PDF",
      size: "8.7 MB",
      pages: 89,
      downloadCount: 167,
      date: "2024-01-10",
      tags: ["Hydrologie", "Modélisation", "Bassins versants", "Recherche"],
      level: "Intermédiaire à Expert"
    },
    {
      id: 3,
      title: "Calculs Hydrauliques - Feuille Excel",
      description: "Feuille de calcul automatisée pour les calculs de débit, perte de charge et dimensionnement des conduites.",
      category: "outils",
      type: "XLSX",
      size: "2.1 MB",
      pages: null,
      downloadCount: 432,
      date: "2024-01-08",
      tags: ["Calculs", "Excel", "Dimensionnement", "Outils pratiques"],
      level: "Tous niveaux"
    },
    {
      id: 4,
      title: "Présentation : Innovation dans l'Assainissement Rural",
      description: "Support de présentation sur les technologies innovantes pour l'assainissement en milieu rural marocain.",
      category: "presentations",
      type: "PPTX",
      size: "5.3 MB",
      pages: 42,
      downloadCount: 198,
      date: "2024-01-05",
      tags: ["Assainissement", "Innovation", "Rural", "Technologies"],
      level: "Tous niveaux"
    },
    {
      id: 5,
      title: "Bibliographie : Génie Rural et Développement Durable",
      description: "Collection commentée des références essentielles en génie rural et développement durable.",
      category: "references",
      type: "PDF",
      size: "1.8 MB",
      pages: 23,
      downloadCount: 156,
      date: "2024-01-03",
      tags: ["Bibliographie", "Références", "Génie rural", "Développement durable"],
      level: "Débutant à Expert"
    },
    {
      id: 6,
      title: "Checklist : Audit des Réseaux d'Eau Potable",
      description: "Checklist complète pour réaliser un audit technique des réseaux de distribution d'eau potable.",
      category: "outils",
      type: "PDF",
      size: "0.9 MB",
      pages: 12,
      downloadCount: 321,
      date: "2023-12-28",
      tags: ["Audit", "Réseaux", "Checklist", "Contrôle qualité"],
      level: "Intermédiaire"
    },
    {
      id: 7,
      title: "Rapport : Impact du Changement Climatique sur les Ressources en Eau",
      description: "Analyse approfondie des impacts du changement climatique sur les ressources hydriques au Maroc.",
      category: "etudes",
      type: "PDF",
      size: "6.5 MB",
      pages: 134,
      downloadCount: 278,
      date: "2023-12-25",
      tags: ["Changement climatique", "Ressources en eau", "Impact", "Étude"],
      level: "Intermédiaire à Expert"
    },
    {
      id: 8,
      title: "Modèles 3D : Stations de Pompage",
      description: "Fichiers 3D modifiables pour la conception de stations de pompage et de traitement.",
      category: "modeles",
      type: "ZIP",
      size: "15.2 MB",
      pages: null,
      downloadCount: 89,
      date: "2023-12-20",
      tags: ["3D", "Conception", "Stations de pompage", "Modèles"],
      level: "Expert"
    }
  ];

  const categories = [
    { id: "tous", name: "Toutes les ressources", count: resources.length, icon: "📚" },
    { id: "guides", name: "Guides Pratiques", count: resources.filter(r => r.category === "guides").length, icon: "📖" },
    { id: "etudes", name: "Études Techniques", count: resources.filter(r => r.category === "etudes").length, icon: "🔬" },
    { id: "outils", name: "Outils de Calcul", count: resources.filter(r => r.category === "outils").length, icon: "🛠️" },
    { id: "presentations", name: "Présentations", count: resources.filter(r => r.category === "presentations").length, icon: "📊" },
    { id: "references", name: "Références", count: resources.filter(r => r.category === "references").length, icon: "📋" },
    { id: "modeles", name: "Modèles 3D", count: resources.filter(r => r.category === "modeles").length, icon: "🎯" }
  ];

  const filteredResources = activeCategory === "tous" 
    ? resources 
    : resources.filter(resource => resource.category === activeCategory);

  const getFileIcon = (type) => {
    switch (type) {
      case "PDF": return "📄";
      case "XLSX": return "📊";
      case "PPTX": return "📽️";
      case "ZIP": return "📦";
      default: return "📁";
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case "Débutant": return "bg-green-100 text-green-800";
      case "Intermédiaire": return "bg-blue-100 text-blue-800";
      case "Expert": return "bg-purple-100 text-purple-800";
      case "Débutant à Avancé": return "bg-gradient-to-r from-green-100 to-blue-100 text-gray-800";
      case "Intermédiaire à Expert": return "bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800";
      case "Tous niveaux": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatDownloadCount = (count) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Navigation */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-blue-800 transition duration-300">
            Hydroleau
          </Link>
          <nav className="hidden md:flex space-x-8">
            {[
              { name: "Accueil", href: "/" },
              { name: "À propos", href: "/about" },
              { name: "Projets", href: "/projects" },
              { name: "Blog", href: "/blog" },
              { name: "Ressources", href: "/resources" },
              { name: "Contact", href: "/contact" },
              { name: "Publications", href: "/publications" },
            ].map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-blue-800 mb-6">Ressources Techniques</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bibliothèque complète de documents techniques, guides pratiques et outils pour les professionnels de l'eau et du génie rural
            </p>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">{resources.length}</div>
              <div className="font-semibold text-gray-800">Ressources</div>
              <div className="text-sm text-gray-600">Disponibles</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200">
              <div className="text-2xl md:text-3xl font-bold text-green-600 mb-2">
                {formatDownloadCount(resources.reduce((sum, res) => sum + res.downloadCount, 0))}
              </div>
              <div className="font-semibold text-gray-800">Téléchargements</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200">
              <div className="text-2xl md:text-3xl font-bold text-cyan-600 mb-2">{categories.length - 1}</div>
              <div className="font-semibold text-gray-800">Catégories</div>
              <div className="text-sm text-gray-600">Thématiques</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200">
              <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-2">100%</div>
              <div className="font-semibold text-gray-800">Gratuit</div>
              <div className="text-sm text-gray-600">Accès libre</div>
            </div>
          </div>

          {/* Filtres par catégorie */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Catégories de ressources</h2>
            <div className="flex flex-wrap gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-md hover:shadow-lg transition duration-300 border ${
                    activeCategory === category.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold">{category.name}</div>
                    <div className={`text-sm ${
                      activeCategory === category.id ? "text-blue-100" : "text-gray-500"
                    }`}>
                      {category.count} ressource{category.count > 1 ? 's' : ''}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Grille des ressources */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {filteredResources.map((resource) => (
              <div 
                key={resource.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group"
              >
                <div className="p-6">
                  {/* En-tête */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getFileIcon(resource.type)}</span>
                      <div>
                        <span className={`${getLevelColor(resource.level)} px-3 py-1 rounded-full text-xs font-medium`}>
                          {resource.level}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">{resource.type}</div>
                      <div className="text-xs text-gray-400">{resource.size}</div>
                    </div>
                  </div>

                  {/* Titre et description */}
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition duration-300">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {resource.description}
                  </p>

                  {/* Métadonnées */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                    {resource.pages && (
                      <div className="flex items-center gap-2">
                        <span>📄</span>
                        <span>{resource.pages} pages</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <span>⬇️</span>
                      <span>{formatDownloadCount(resource.downloadCount)} téléchargements</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {resource.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Boutons d'action */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold flex items-center justify-center gap-2">
                      <span>📥</span>
                      Télécharger
                    </button>
                    <button className="px-4 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition duration-300 flex items-center justify-center">
                      <span className="text-lg">👁️</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section Newsletter */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white text-center mb-16">
            <h2 className="text-2xl font-bold mb-4">Nouvelles ressources régulièrement</h2>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Soyez informé des nouvelles ressources ajoutées à la bibliothèque. Guides techniques, études récentes et outils pratiques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition duration-300">
                S'inscrire
              </button>
            </div>
          </div>

          {/* Section Contribution */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">Vous avez une ressource à partager ?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Contribuez à enrichir notre bibliothèque collective. Partagez vos guides, études ou outils avec la communauté des professionnels de l'eau.
            </p>
            <button className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition duration-300 font-semibold flex items-center gap-2 mx-auto">
              <span>➕</span>
              Proposer une ressource
            </button>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-blue-900 to-cyan-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Hydroleau</h3>
              <p className="text-blue-200">
                Partage de connaissances en hydraulique et génie rural.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <div className="space-y-2">
                {[
                  { name: "Accueil", href: "/" },
                  { name: "À propos", href: "/about" },
                  { name: "Projets", href: "/projects" },
                  { name: "Blog", href: "/blog" },
                  { name: "Ressources", href: "/resources" },
                  { name: "Contact", href: "/contact" },
                  { name: "Publications", href: "/publications" },
                ].map((link) => (
                  <Link 
                    key={link.name}
                    href={link.href}
                    className="block text-blue-200 hover:text-white transition duration-300"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Catégories</h4>
              <div className="space-y-2">
                {categories.slice(1, 5).map((category) => (
                  <button key={category.id} className="block text-blue-200 hover:text-white transition duration-300 text-left">
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-blue-200">contact@hydroleau.com</p>
              <p className="text-blue-200">Rabat, Maroc</p>
            </div>
          </div>
          <div className="border-t border-blue-700 pt-8 text-center">
            <p className="text-blue-300">© 2025 Hydroleau - Lassine Yarro. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}