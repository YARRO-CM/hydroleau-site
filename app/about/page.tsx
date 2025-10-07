import Link from "next/link";

export default function About() {
  const values = [
    {
      title: "Pédagogie",
      description: "Rendre accessible les concepts complexes grâce à une approche pédagogique adaptée à tous les publics",
      icon: "📚"
    },
    {
      title: "Accessibilité", 
      description: "Garantir un accès libre et gratuit à l'information scientifique pour démocratiser le savoir",
      icon: "🔓"
    },
    {
      title: "Innovation",
      description: "Utiliser les outils numériques modernes pour créer des contenus interactifs et engageants",
      icon: "💡"
    },
    {
      title: "Durabilité",
      description: "Promouvoir une gestion responsable et durable des ressources hydriques pour les générations futures",
      icon: "🌱"
    }
  ];

  const competences = [
    "Génie Rural",
    "Hydraulique", 
    "Hydrologie",
    "Assainissement"
  ];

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
            <h1 className="text-5xl font-bold text-blue-800 mb-6">À propos d'Hydroleau</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez l'histoire, la mission et les valeurs qui animent notre plateforme de vulgarisation scientifique sur l'eau
            </p>
          </div>

          {/* Section Lassine Yarro */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white text-3xl font-bold">LY</span>
              </div>
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold text-blue-800 mb-2">Lassine Yarro</h2>
                <p className="text-gray-600 text-lg">
                  Étudiant passionné en Génie Rural à l'Institut Agronomique et Vétérinaire Hassan II de Rabat
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                Je me spécialise dans les domaines de l'hydraulique, de l'hydrologie et de l'assainissement.
                Ma passion pour l'eau et ses enjeux m'a conduit à créer Hydroleau, une plateforme dédiée à la vulgarisation scientifique.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                Mon objectif est de rendre accessible les connaissances complexes liées à la gestion de l'eau à travers 
                des contenus éducatifs, visuels et engageants.
              </p>

              {/* Compétences */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Domaines d'expertise</h3>
                <div className="flex flex-wrap gap-3">
                  {competences.map((competence, index) => (
                    <span 
                      key={index}
                      className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium text-sm"
                    >
                      {competence}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vision et Mission */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
              <h3 className="text-2xl font-bold text-blue-800 mb-4">Notre Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Devenir la référence francophone en matière de vulgarisation scientifique sur l'eau, en créant un pont 
                entre la recherche académique et le grand public. Nous aspirons à sensibiliser et éduquer sur les enjeux 
                hydriques contemporains pour favoriser une gestion plus durable et équitable des ressources en eau.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-8 border border-cyan-200">
              <h3 className="text-2xl font-bold text-cyan-800 mb-4">Notre Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Démocratiser l'accès aux connaissances scientifiques sur l'eau en proposant des contenus pédagogiques, 
                visuels et accessibles. Nous nous engageons à traduire la complexité technique en informations 
                compréhensibles pour tous, favorisant ainsi une meilleure compréhension des défis liés à l'eau.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">
              Nos Valeurs
            </h2>
            <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
              Les principes fondamentaux qui guident notre approche de la vulgarisation scientifique
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition duration-300"
                >
                  <div className="text-3xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Parcours Académique */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200">
            <h2 className="text-3xl font-bold text-emerald-800 mb-6 text-center">
              Parcours Académique
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Formation et expertise en génie rural
            </p>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">IAV</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Institut Agronomique et Vétérinaire Hassan II
                  </h3>
                  <p className="text-emerald-600 font-semibold mb-3">Génie Rural - En cours</p>
                  <p className="text-gray-700 mb-4">
                    Formation spécialisée en hydraulique agricole, gestion des ressources en eau, 
                    systèmes d'irrigation, assainissement rural et développement durable.
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {["Hydraulique agricole", "Gestion des eaux", "Irrigation", "Développement rural"].map((item, index) => (
                      <span 
                        key={index}
                        className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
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