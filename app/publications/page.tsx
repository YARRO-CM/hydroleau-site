import Link from "next/link";

export default function Publications() {
  const publications = [
    {
      id: 1,
      title: "Les cycles de l'eau : comprendre l'évaporation",
      description: "Découvrez les mécanismes fascinants de l'évaporation et son rôle crucial dans le cycle hydrologique mondial. Une analyse approfondie des processus physiques et de leur impact sur le climat.",
      category: "Hydrologie",
      readTime: "5 min",
      date: "15 Janvier 2024",
      tags: ["Cycle de l'eau", "Évaporation", "Climatologie", "Hydrologie"]
    },
    {
      id: 2,
      title: "Assainissement urbain : défis et solutions",
      description: "Analyse des enjeux de l'assainissement dans les villes modernes et présentation des technologies innovantes pour traiter les eaux usées en milieu urbain.",
      category: "Assainissement",
      readTime: "8 min",
      date: "10 Janvier 2024",
      tags: ["Assainissement urbain", "Eaux usées", "Innovation", "Traitement"]
    },
    {
      id: 3,
      title: "Géopolitique de l'eau au Moyen-Orient",
      description: "Comment les ressources hydriques façonnent les relations internationales dans cette région stratégique. Une étude géopolitique des conflits et coopérations autour de l'eau.",
      category: "Géopolitique",
      readTime: "10 min",
      date: "5 Janvier 2024",
      tags: ["Géopolitique", "Moyen-Orient", "Ressources", "Conflits"]
    },
    {
      id: 4,
      title: "Innovations technologiques dans la gestion de l'eau",
      description: "Tour d'horizon des technologies émergentes qui révolutionnent la gestion des ressources hydriques : IoT, intelligence artificielle et capteurs intelligents.",
      category: "Innovation",
      readTime: "6 min",
      date: "28 Décembre 2023",
      tags: ["Technologie", "IoT", "IA", "Innovation"]
    },
    {
      id: 5,
      title: "Impact du changement climatique sur les ressources en eau",
      description: "Analyse des effets du réchauffement climatique sur le cycle hydrologique et les ressources en eau douce à l'échelle mondiale.",
      category: "Environnement",
      readTime: "7 min",
      date: "20 Décembre 2023",
      tags: ["Changement climatique", "Environnement", "Ressources", "Impact"]
    },
    {
      id: 6,
      title: "Les barrages hydrauliques : avantages et controverses",
      description: "Examen des bénéfices et des impacts environnementaux des grands barrages, avec études de cas de projets controversés.",
      category: "Hydrologie",
      readTime: "9 min",
      date: "12 Décembre 2023",
      tags: ["Barrages", "Énergie", "Environnement", "Controverses"]
    }
  ];

  const categories = [
    { name: "Tous", count: publications.length, color: "blue" },
    { name: "Hydrologie", count: publications.filter(p => p.category === "Hydrologie").length, color: "cyan" },
    { name: "Assainissement", count: publications.filter(p => p.category === "Assainissement").length, color: "green" },
    { name: "Géopolitique", count: publications.filter(p => p.category === "Géopolitique").length, color: "purple" },
    { name: "Innovation", count: publications.filter(p => p.category === "Innovation").length, color: "orange" },
    { name: "Environnement", count: publications.filter(p => p.category === "Environnement").length, color: "emerald" }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case "Hydrologie": return "bg-cyan-100 text-cyan-800";
      case "Assainissement": return "bg-green-100 text-green-800";
      case "Géopolitique": return "bg-purple-100 text-purple-800";
      case "Innovation": return "bg-orange-100 text-orange-800";
      case "Environnement": return "bg-emerald-100 text-emerald-800";
      default: return "bg-blue-100 text-blue-800";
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
            <h1 className="text-5xl font-bold text-blue-800 mb-6">Publications</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explorez nos articles de vulgarisation scientifique sur l'eau, l'hydraulique, l'hydrologie et l'assainissement
            </p>
          </div>

          {/* Filtres par catégorie */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Catégories</h2>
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

          {/* Liste des publications */}
          <div className="space-y-8">
            {publications.map((publication) => (
              <article 
                key={publication.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 p-8 group cursor-pointer"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  
                  {/* Contenu principal */}
                  <div className="flex-1">
                    {/* En-tête avec catégorie et temps de lecture */}
                    <div className="flex items-center gap-4 mb-4">
                      <span className={`${getCategoryColor(publication.category)} px-3 py-1 rounded-full text-sm font-medium`}>
                        {publication.category}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center gap-1">
                        <span>⏱️</span>
                        {publication.readTime}
                      </span>
                    </div>

                    {/* Titre */}
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-700 transition duration-300">
                      {publication.title}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {publication.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {publication.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Date et bouton */}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">{publication.date}</span>
                      <button className="text-blue-600 hover:text-blue-700 font-semibold transition duration-300 flex items-center gap-2 group-hover:underline">
                        Lire la suite
                        <span className="group-hover:translate-x-1 transition duration-300">→</span>
                      </button>
                    </div>
                  </div>

                  {/* Illustration */}
                  <div className="lg:w-48 lg:h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="text-center">
                      <div className="text-3xl mb-2">📖</div>
                      <p className="text-blue-600 text-sm font-medium">Article</p>
                    </div>
                  </div>

                </div>
              </article>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mt-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Restez informé</h2>
              <p className="mb-6 opacity-90">
                Recevez nos nouvelles publications directement dans votre boîte mail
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

          {/* Statistiques */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
              Notre Production Scientifique
            </h2>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">{publications.length}</div>
                <div className="text-gray-600">Articles publiés</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">5</div>
                <div className="text-gray-600">Catégories couvertes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-600 mb-2">45+</div>
                <div className="text-gray-600">Minutes de lecture</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">25+</div>
                <div className="text-gray-600">Sujets abordés</div>
              </div>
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
                Votre partenaire en solutions hydrauliques et génie rural.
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
              <h4 className="font-semibold mb-4">Ressources</h4>
              <div className="space-y-2">
                {["Documents", "Guides", "Études", "Publications"].map((item) => (
                  <Link key={item} href="/resources" className="block text-blue-200 hover:text-white transition duration-300">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-blue-200">contact@hydroleau.com</p>
              <p className="text-blue-200">+XX X XX XX XX XX</p>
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