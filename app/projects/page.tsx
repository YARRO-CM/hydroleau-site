import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Étude Démographique et Projection des Besoins en Eau - 2050",
      description: "Analyse prospective de l'évolution démographique et modélisation des besoins futurs en eau potable pour les communes rurales. Ce projet utilise des données de croissance démographique pour anticiper les infrastructures nécessaires.",
      category: "Hydrologie & Démographie",
      status: "En cours",
      location: "Région de Rabat-Salé-Kénitra",
      duration: "8 mois",
      technologies: ["Analyse statistique", "Projections démographiques", "GIS", "Modélisation hydraulique"],
      image: "/project-demographie.jpg",
      objectives: [
        "Projection précise de la population 2050",
        "Estimation des besoins en eau futurs",
        "Planification des infrastructures hydrauliques",
        "Optimisation des ressources disponibles"
      ],
      features: [
        "Taux d'accroissement : 1,087%",
        "Projection sur 20+ communes",
        "Analyse par douar",
        "Modélisation proportionnelle"
      ]
    },
    {
      id: 2,
      title: "Système d'Irrigation Intelligente pour l'Agriculture Durable",
      description: "Développement d'un système d'irrigation automatisé utilisant des capteurs d'humidité et des données météorologiques pour optimiser l'utilisation de l'eau dans les cultures maraîchères.",
      category: "Hydraulique Agricole",
      status: "Terminé",
      location: "Périmètre irrigué du Gharb",
      duration: "6 mois",
      technologies: ["Capteurs IoT", "Automatisation", "Systèmes goutte-à-goutte", "Applications mobiles"],
      image: "/project-irrigation.jpg",
      objectives: [
        "Réduction de 40% de la consommation d'eau",
        "Augmentation de 25% du rendement",
        "Automatisation complète du processus",
        "Surveillance en temps réel"
      ],
      features: [
        "Contrôle à distance",
        "Alertes automatiques",
        "Optimisation en fonction du climat",
        "Interface utilisateur intuitive"
      ]
    },
    {
      id: 3,
      title: "Optimisation du Réseau de Distribution d'Eau Potable",
      description: "Amélioration de l'efficacité d'un réseau de distribution existant grâce à des technologies de détection de fuites et de gestion intelligente de la pression.",
      category: "Ingénierie des Réseaux",
      status: "En cours",
      location: "Ville de Fès",
      duration: "12 mois",
      technologies: ["Détecteurs de fuites", "Systèmes SCADA", "Modélisation hydraulique", "Capteurs de pression"],
      image: "/project-reseau.jpg",
      objectives: [
        "Réduction des pertes d'eau de 35%",
        "Amélioration de l'efficacité énergétique de 20%",
        "Approvisionnement continu 24h/24",
        "Détection rapide des anomalies"
      ],
      features: [
        "Surveillance permanente",
        "Cartographie des fuites",
        "Gestion optimale de la pression",
        "Rapports automatiques"
      ]
    },
    {
      id: 4,
      title: "Station d'Épuration Écologique à Faible Coût",
      description: "Conception d'une station d'épuration utilisant des procédés naturels (lagunage, filtres plantés) pour le traitement des eaux usées en milieu rural.",
      category: "Assainissement",
      status: "Terminé",
      location: "Région de Souss-Massa",
      duration: "10 mois",
      technologies: ["Lagunage naturel", "Filtres plantés", "Phytoremédiation", "Énergie solaire"],
      image: "/project-epuration.jpg",
      objectives: [
        "Traitement de 1000 m³/jour d'eaux usées",
        "Coût de construction réduit de 50%",
        "Réutilisation des eaux traitées pour l'agriculture",
        "Maintenance simplifiée"
      ],
      features: [
        "Procédés 100% naturels",
        "Faible consommation énergétique",
        "Intégration paysagère",
        "Autonomie opérationnelle"
      ]
    },
    {
      id: 5,
      title: "Plateforme de Surveillance de la Qualité des Eaux Souterraines",
      description: "Développement d'un système de monitoring en temps réel de la qualité des nappes phréatiques avec alertes automatiques et tableau de bord interactif.",
      category: "Hydrologie",
      status: "En cours",
      location: "Bassin du Sebou",
      duration: "9 mois",
      technologies: ["Capteurs multiparamètres", "IoT", "Cloud Computing", "Applications web"],
      image: "/project-surveillance.jpg",
      objectives: [
        "Surveillance de 50 points de prélèvement",
        "Détection précoce de la pollution",
        "Alertes automatiques aux autorités",
        "Base de données historique"
      ],
      features: [
        "Mesures en temps réel",
        "Alertes SMS/Email",
        "Tableau de bord interactif",
        "Export des données"
      ]
    },
    {
      id: 6,
      title: "Système de Réutilisation des Eaux Grises Résidentielles",
      description: "Installation pilote de systèmes de traitement et réutilisation des eaux grises pour l'arrosage et les chasses d'eau dans des habitations collectives.",
      category: "Innovation & Recyclage",
      status: "Planifié",
      location: "Marrakech",
      duration: "7 mois",
      technologies: ["Filtres membranaires", "Désinfection UV", "Systèmes compacts", "Automatisation"],
      image: "/project-eaux-grises.jpg",
      objectives: [
        "Réduction de 30% de la consommation d'eau potable",
        "Système abordable pour les ménages",
        "Facilité d'installation et d'utilisation",
        "Conformité aux normes sanitaires"
      ],
      features: [
        "Traitement multi-étapes",
        "Contrôle automatique",
        "Faible encombrement",
        "Maintenance minimale"
      ]
    }
  ];

  const projectStats = [
    {
      value: "6",
      label: "Projets Actifs",
      description: "En cours et planifiés"
    },
    {
      value: "40%",
      label: "Économie d'Eau",
      description: "Moyenne réalisée"
    },
    {
      value: "5+",
      label: "Régions Couvertes",
      description: "À travers le Maroc"
    },
    {
      value: "1000+",
      label: "Bénéficiaires",
      description: "Impact direct"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Terminé": return "bg-green-100 text-green-800 border-green-200";
      case "En cours": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Planifié": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Hydrologie & Démographie": return "bg-cyan-100 text-cyan-800";
      case "Hydraulique Agricole": return "bg-green-100 text-green-800";
      case "Ingénierie des Réseaux": return "bg-purple-100 text-purple-800";
      case "Assainissement": return "bg-orange-100 text-orange-800";
      case "Hydrologie": return "bg-blue-100 text-blue-800";
      case "Innovation & Recyclage": return "bg-pink-100 text-pink-800";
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-blue-800 mb-6">Nos Projets</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos réalisations et projets innovants dans le domaine de l'hydraulique, 
              de l'hydrologie et du génie rural au Maroc
            </p>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {projectStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg border border-gray-200">
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="font-semibold text-gray-800 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>

          {/* Grille des projets */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden group"
              >
                {/* En-tête du projet */}
                <div className="h-48 bg-gradient-to-br from-blue-400 to-cyan-400 relative overflow-hidden">
                  <div className="w-full h-full bg-blue-300 group-hover:scale-105 transition duration-500 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">💧</div>
                      <p className="text-sm opacity-90">{project.category}</p>
                    </div>
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className={`${getStatusColor(project.status)} px-3 py-1 rounded-full text-sm font-medium border`}>
                      {project.status}
                    </span>
                    <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Contenu du projet */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-700 transition duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Métadonnées */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <span>📍</span>
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span>⏱️</span>
                      <span>{project.duration}</span>
                    </div>
                  </div>

                  {/* Objectifs */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">Objectifs :</h4>
                    <ul className="space-y-1">
                      {project.objectives.map((objective, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                          {objective}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Caractéristiques */}
                  {project.features && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-2">Caractéristiques :</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.features.map((feature, index) => (
                          <span 
                            key={index}
                            className="bg-cyan-50 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-2">Technologies :</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span 
                          key={index}
                          className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bouton d'action */}
                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold flex items-center justify-center gap-2">
                    Voir les détails du projet
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Section Collaboration */}
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Intéressé par une collaboration ?</h2>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Contactez-moi pour discuter de projets de recherche, partenariats ou opportunités de collaboration
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition duration-300"
              >
                Me Contacter
              </Link>
              <button className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition duration-300">
                Voir mon CV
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