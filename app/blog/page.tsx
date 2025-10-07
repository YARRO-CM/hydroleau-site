"use client";

import Link from "next/link";

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "L'Intelligence Artificielle dans la Gestion des Ressources en Eau",
      description: "Comment l'IA révolutionne la prédiction des sécheresses, l'optimisation des réseaux de distribution et la gestion intelligente de l'eau. Exploration des applications concrètes et des bénéfices pour le secteur hydraulique.",
      category: "Innovation Technologique",
      readTime: "8 min",
      date: "20 Février 2024",
      tags: ["IA", "Smart Water", "Innovation", "Gestion intelligente"],
      featured: true,
      excerpt: "L'IA transforme radicalement notre approche de la gestion de l'eau, permettant des prédictions plus précises et une optimisation sans précédent des ressources."
    },
    {
      id: 2,
      title: "Génie Rural et Développement Durable : Synergies et Défis",
      description: "Analyse des interconnections entre le génie rural et les objectifs de développement durable. Focus sur les projets intégrés qui concilient développement agricole et préservation des ressources hydriques.",
      category: "Génie Rural",
      readTime: "6 min",
      date: "15 Février 2024",
      tags: ["Génie Rural", "Développement Durable", "Agriculture", "ODD"],
      featured: false,
      excerpt: "Le génie rural joue un rôle crucial dans l'atteinte des objectifs de développement durable, particulièrement dans les zones rurales marocaines."
    },
    {
      id: 3,
      title: "Hydraulique Agricole : Innovations pour une Irrigation Efficiente",
      description: "Tour d'horizon des systèmes d'irrigation modernes et des technologies qui permettent d'optimiser l'utilisation de l'eau en agriculture. Cas pratiques du Maroc et perspectives d'avenir.",
      category: "Hydraulique Agricole",
      readTime: "7 min",
      date: "10 Février 2024",
      tags: ["Irrigation", "Efficacité hydrique", "Agriculture", "Technologie"],
      featured: false,
      excerpt: "Les innovations en hydraulique agricole transforment l'irrigation traditionnelle en systèmes intelligents et économes en eau."
    },
    {
      id: 4,
      title: "Les Enjeux de l'Assainissement en Milieu Rural Marocain",
      description: "Étude approfondie des défis spécifiques à l'assainissement dans les zones rurales du Maroc et présentation de solutions adaptées au contexte local. Retour d'expérience sur des projets réalisés.",
      category: "Assainissement",
      readTime: "9 min",
      date: "5 Février 2024",
      tags: ["Assainissement rural", "Eaux usées", "Santé publique", "Maroc"],
      featured: false,
      excerpt: "L'assainissement en milieu rural représente un défi complexe nécessitant des solutions adaptées au contexte local."
    },
    {
      id: 5,
      title: "Modélisation Hydrologique : Outils et Méthodologies",
      description: "Guide pratique sur les différents modèles hydrologiques utilisés dans la gestion des bassins versants. Comparaison des approches et recommandations pour les projets de recherche.",
      category: "Hydrologie",
      readTime: "10 min",
      date: "1 Février 2024",
      tags: ["Modélisation", "Hydrologie", "Bassins versants", "Recherche"],
      featured: false,
      excerpt: "La modélisation hydrologique est essentielle pour anticiper les comportements des systèmes hydriques complexes."
    },
    {
      id: 6,
      title: "Vulgarisation Scientifique : Rendre l'Hydraulique Accessible",
      description: "Réflexion sur l'importance de la vulgarisation dans le domaine de l'hydraulique et partage d'expériences sur la création de contenu pédagogique pour différents publics.",
      category: "Vulgarisation",
      readTime: "5 min",
      date: "25 Janvier 2024",
      tags: ["Vulgarisation", "Pédagogie", "Communication scientifique", "Hydroleau"],
      featured: false,
      excerpt: "La vulgarisation scientifique brise les barrières entre expertise technique et compréhension publique."
    },
    {
      id: 7,
      title: "Étudiant en Génie Rural : Parcours et Perspectives",
      description: "Témoignage personnel sur le parcours académique en génie rural à l'IAV Hassan II, les défis rencontrés et les opportunités professionnelles dans le secteur de l'eau au Maroc.",
      category: "Parcours",
      readTime: "6 min",
      date: "20 Janvier 2024",
      tags: ["Génie Rural", "IAV Hassan II", "Parcours étudiant", "Carrière"],
      featured: false,
      excerpt: "Le génie rural offre des perspectives passionnantes pour contribuer aux défis hydriques contemporains."
    },
    {
      id: 8,
      title: "Changement Climatique et Stress Hydrique au Maroc",
      description: "Analyse des impacts du changement climatique sur les ressources en eau au Maroc et stratégies d'adaptation pour faire face au stress hydrique croissant.",
      category: "Environnement",
      readTime: "8 min",
      date: "15 Janvier 2024",
      tags: ["Changement climatique", "Stress hydrique", "Adaptation", "Maroc"],
      featured: false,
      excerpt: "Le Maroc fait face à des défis hydriques croissants nécessitant des stratégies d'adaptation innovantes."
    }
  ];

  const categories = [
    { name: "Tous les articles", count: articles.length, color: "blue" },
    { name: "Innovation Technologique", count: articles.filter(a => a.category === "Innovation Technologique").length, color: "purple" },
    { name: "Génie Rural", count: articles.filter(a => a.category === "Génie Rural").length, color: "green" },
    { name: "Hydraulique Agricole", count: articles.filter(a => a.category === "Hydraulique Agricole").length, color: "cyan" },
    { name: "Assainissement", count: articles.filter(a => a.category === "Assainissement").length, color: "orange" },
    { name: "Hydrologie", count: articles.filter(a => a.category === "Hydrologie").length, color: "blue" },
    { name: "Vulgarisation", count: articles.filter(a => a.category === "Vulgarisation").length, color: "pink" },
    { name: "Environnement", count: articles.filter(a => a.category === "Environnement").length, color: "emerald" }
  ];

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);

  const getCategoryColor = (category) => {
    switch (category) {
      case "Innovation Technologique": return "bg-purple-100 text-purple-800";
      case "Génie Rural": return "bg-green-100 text-green-800";
      case "Hydraulique Agricole": return "bg-cyan-100 text-cyan-800";
      case "Assainissement": return "bg-orange-100 text-orange-800";
      case "Hydrologie": return "bg-blue-100 text-blue-800";
      case "Vulgarisation": return "bg-pink-100 text-pink-800";
      case "Environnement": return "bg-emerald-100 text-emerald-800";
      case "Parcours": return "bg-indigo-100 text-indigo-800";
      default: return "bg-gray-100 text-gray-800";
    }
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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-blue-800 mb-6">Blog Hydroleau</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Vulgarisation scientifique, analyses techniques et réflexions sur l'eau, l'hydraulique et le génie rural
            </p>
          </div>

          {/* Article à la une */}
          {featuredArticle && (
            <div className="mb-16">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden group cursor-pointer">
                <div className="md:flex">
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`${getCategoryColor(featuredArticle.category)} px-3 py-1 rounded-full text-sm font-medium`}>
                        {featuredArticle.category}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <span>⭐</span>
                        Article à la une
                      </span>
                    </div>
                    
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 group-hover:text-blue-700 transition duration-300">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredArticle.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{featuredArticle.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <span>⏱️</span>
                          {featuredArticle.readTime}
                        </span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 font-semibold transition duration-300 flex items-center gap-2 group-hover:underline">
                        Lire l'article complet
                        <span className="group-hover:translate-x-1 transition duration-300">→</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="md:w-1/3 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center p-8">
                    <div className="text-white text-center">
                      <div className="text-5xl mb-4">🚀</div>
                      <p className="text-lg font-semibold">Article Vedette</p>
                      <p className="text-sm opacity-90 mt-2">Découvrez notre dernier sujet phare</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Filtres par catégorie */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Parcourir par thème</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition duration-300 border border-gray-200"
                >
                  <span className="font-medium text-gray-700">{category.name}</span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Grille des articles */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {regularArticles.map((article) => (
              <article 
                key={article.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group cursor-pointer"
              >
                {/* Illustration */}
                <div className="h-40 bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl mb-2">📝</div>
                    <p className="text-blue-600 text-sm font-medium">Article</p>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`${getCategoryColor(article.category)} px-2 py-1 rounded-full text-xs font-medium`}>
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-xs flex items-center gap-1">
                      <span>⏱️</span>
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition duration-300 line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {article.tags.slice(0, 2).map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                    {article.tags.length > 2 && (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                        +{article.tags.length - 2}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">{article.date}</span>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold transition duration-300 flex items-center gap-1 group-hover:underline">
                      Lire
                      <span className="group-hover:translate-x-0.5 transition duration-300">→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Ne manquez aucun article</h2>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Abonnez-vous à la newsletter Hydroleau pour recevoir nos derniers articles de vulgarisation scientifique directement dans votre boîte mail
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition duration-300">
                S'abonner
              </button>
            </div>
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
                Vulgarisation scientifique sur l'eau et le génie rural.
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
                  <button key={category.name} className="block text-blue-200 hover:text-white transition duration-300 text-left">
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