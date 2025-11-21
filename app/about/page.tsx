"use client";

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AboutPage() {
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
    { name: "Génie Rural", icon: "🌾" },
    { name: "Hydraulique", icon: "💧" },
    { name: "Hydrologie", icon: "🌊" },
    { name: "Assainissement", icon: "♻️" },
    { name: "SIG & Cartographie", icon: "🗺️" },
    { name: "Modélisation", icon: "📊" }
  ];

  const stats = [
    { number: "5+", label: "Années d'études", icon: "🎓" },
    { number: "10+", label: "Projets réalisés", icon: "📁" },
    { number: "5+", label: "Stages professionnels", icon: "💼" },
    { number: "150+", label: "Étudiants accompagnés", icon: "👥" }
  ];

  const timeline = [
    {
      year: "Juil - Sept 2025",
      title: "Stage AEP et Assainissement",
      company: "NOVEC - Bureau d'études",
      location: "Salé, Maroc",
      description: "Participation à des études techniques liées aux réseaux d'Alimentation en Eau Potable (AEP) et d'Assainissement. Modélisation hydraulique sous EPANET et cartographie SIG avec QGIS.",
      icon: "🚰",
      skills: ["QGIS", "EPANET", "AEP", "Assainissement"]
    },
    {
      year: "Févr - Mars 2025",
      title: "Stage Diagnostic des Périmètres Irrigués et GIRE",
      company: "Institut Agronomique et Vétérinaire Hassan II",
      location: "Gharb Bouregreg et Chaouia, Maroc",
      description: "Contribution à l'analyse du mégaprojet de transfert d'eau Sebou-Bouregreg. Étude de dépollution de l'Oued Sebou, analyse des ressources hydriques, évaluation des infrastructures, suivi de la qualité de l'eau et analyse des impacts environnementaux.",
      icon: "💧",
      skills: ["Gestion des ressources en eau", "Qualité de l'eau", "Analyse environnementale", "Hydraulique"]
    },
    {
      year: "2024-2025",
      title: "Projet IA - Détection de Fuites d'Eau",
      company: "AMEIGR - Comité Projet",
      location: "IAV Hassan II, Rabat",
      description: "Développement d'un modèle intelligent de Machine Learning pour détecter et prédire les fuites sur les réseaux hydrauliques. Présentation du projet lors du Grand Forum de l'IAV Hassan II sous présidence du Ministre de l'Agriculture.",
      icon: "🤖",
      skills: ["Python", "Machine Learning", "Intelligence Artificielle", "Réseaux hydrauliques"]
    },
    {
      year: "Déc 2023 - Janv 2024",
      title: "Stage d'Application en Exploitation Agricole",
      company: "PhytoProd S.A",
      location: "Province de Taounate, Fès-Meknès, Maroc",
      description: "Analyse approfondie du milieu naturel : climat, aménagement de l'exploitation agricole, étude des sols et évaluation de l'impact social.",
      icon: "🌾",
      skills: ["Agronomie", "Analyse des sols", "Systèmes d'irrigation", "Impact social"]
    },
    {
      year: "2023-2024",
      title: "Président de l'AMESE",
      company: "Amicale des Étudiants et Stagiaires Étrangers",
      location: "IAV Hassan II, Rabat",
      description: "Direction d'une association de 150+ étudiants internationaux. Organisation d'événements culturels, sportifs et d'intégration.",
      icon: "👨‍💼",
      skills: ["Leadership", "Gestion d'équipe", "Communication interculturelle", "Organisation d'événements"]
    },
    {
      year: "Juil 2023",
      title: "Stage 'Ruralisme'",
      company: "Institut Agronomique et Vétérinaire Hassan II",
      location: "Khenifra, Béni Mellal-Khénifra, Maroc",
      description: "Exploration de la vie rurale à Moha Hamou Zayani. Collecte de données sur les activités agricoles, sensibilisation au rôle vital de l'agriculture dans les communautés rurales.",
      icon: "🏘️",
      skills: ["Impact social", "Travail d'équipe", "Collecte de données", "Développement rural"]
    },
    {
      year: "Juil 2022",
      title: "Stage Découverte de la Nature",
      company: "Institut Agronomique et Vétérinaire Hassan II",
      location: "Azrou, Fès-Meknès, Maroc",
      description: "Stage d'initiation aux sciences naturelles : zoologie, géologie structurale et découverte de la biodiversité.",
      icon: "🌲",
      skills: ["Zoologie", "Géologie structurale", "Biodiversité", "Sciences naturelles"]
    }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Hero Section avec animation */}
          <div className="text-center mb-16 animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-800 mb-6 animate-slideDown">
              À propos d'Hydroleau
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Découvrez l'histoire, la mission et les valeurs qui animent notre plateforme de vulgarisation scientifique sur l'eau
            </p>
          </div>

          {/* Section Statistiques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card-background rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition duration-300 transform hover:-translate-y-1 border border-border"
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-700 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Section Lassine Yarro - Améliorée */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 hover:shadow-2xl transition duration-300">
            <div className="flex flex-col lg:flex-row items-center gap-8 mb-8">
              {/* Photo de profil */}
              <div className="relative group">
                <div className="w-40 h-40 rounded-full overflow-hidden shadow-xl group-hover:shadow-2xl transition duration-300 transform group-hover:scale-105 border-4 border-blue-500">
                  <Image
                    src="/profile.jpg"
                    alt="Lassine Yarro - Ingénieur en Génie Rural"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover"
                    priority
                    onError={(e) => {
                      // Fallback vers les initiales si l'image ne charge pas
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback avec initiales */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600 flex items-center justify-center opacity-0 peer-error:opacity-100">
                    <span className="text-white text-4xl font-bold">LY</span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                  <span className="text-white text-xs">✓</span>
                </div>
              </div>

              <div className="text-center lg:text-left flex-1">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-2">Lassine Yarro</h2>
                <p className="text-gray-600 text-base md:text-lg mb-4 leading-relaxed">
                  Rural Engineering Student | Hydraulics, Hydrology, Hydrogeology & Water Resources Management | Sustainable Infrastructure, Sanitation & Civil Engineering | Water Quality, Pollution & Environmental Impacts
                </p>
                <p className="text-blue-600 font-semibold text-sm">
                  📍 Institut Agronomique et Vétérinaire Hassan II, Rabat
                </p>

                {/* Badges de statut */}
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    🎓 3ème année
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    📊 Top 10/45
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    🏆 Bourse d'Excellence
                  </span>
                </div>

                {/* Boutons d'action */}
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <a
                    href="/CV_Lassine_YARRO.pdf"
                    download
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Télécharger CV
                  </a>
                  <Link
                    href="/contact"
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition duration-300 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Me contacter
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-gray-700 text-lg leading-relaxed">
                💧 Passionné par les enjeux de l'eau et du développement durable, je me spécialise dans les domaines de l'<strong>hydraulique</strong>, de l'<strong>hydrologie</strong> et de l'<strong>assainissement</strong>.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed">
                🎯 Mon objectif avec <strong>Hydroleau</strong> est de démocratiser les connaissances scientifiques complexes liées à la gestion de l'eau à travers des contenus éducatifs, visuels et engageants, accessibles à tous.
              </p>

              <p className="text-gray-700 text-lg leading-relaxed">
                🚀 J'aspire à contribuer activement à la résolution des défis hydriques en Afrique et dans le monde, en combinant expertise technique, innovation et engagement communautaire.
              </p>

              {/* Compétences avec icônes */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  Domaines d'expertise
                </h3>
                <div className="flex flex-wrap gap-3">
                  {competences.map((competence, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-4 py-2 rounded-full font-medium text-sm hover:shadow-md transition duration-300 transform hover:scale-105 cursor-default flex items-center gap-2"
                    >
                      <span>{competence.icon}</span>
                      {competence.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline - Parcours */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center flex items-center justify-center gap-3">
              <span className="text-4xl">⏳</span>
              Mon Parcours
            </h2>

            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 group hover:bg-blue-50 p-4 rounded-xl transition duration-300"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition duration-300 flex-shrink-0">
                      {item.icon}
                    </div>
                    {index !== timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-blue-200 mt-2"></div>
                    )}
                  </div>

                  <div className="flex-1 pb-8">
                    <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-2">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-blue-600 font-medium text-sm mb-1">{item.company}</p>
                    <p className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {item.location}
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-3">{item.description}</p>

                    {/* Compétences développées */}
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vision et Mission - Améliorées */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4">🔭</div>
              <h3 className="text-2xl font-bold text-blue-800 mb-4">Notre Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Devenir la <strong>référence francophone</strong> en matière de vulgarisation scientifique sur l'eau, en créant un pont
                entre la recherche académique et le grand public. Nous aspirons à sensibiliser et éduquer sur les enjeux
                hydriques contemporains pour favoriser une gestion plus durable et équitable des ressources en eau.
              </p>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-8 border border-cyan-200 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-cyan-800 mb-4">Notre Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Démocratiser l'accès aux connaissances scientifiques sur l'eau en proposant des contenus <strong>pédagogiques,
                  visuels et accessibles</strong>. Nous nous engageons à traduire la complexité technique en informations
                compréhensibles pour tous, favorisant ainsi une meilleure compréhension des défis liés à l'eau.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center flex items-center justify-center gap-3">
              <span className="text-4xl">⭐</span>
              Nos Valeurs
            </h2>
            <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
              Les principes fondamentaux qui guident notre approche de la vulgarisation scientifique
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center border border-gray-200 hover:shadow-lg transition duration-300 transform hover:-translate-y-2 cursor-default"
                >
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Parcours Académique */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 border border-emerald-200 mb-12">
            <h2 className="text-3xl font-bold text-emerald-800 mb-6 text-center flex items-center justify-center gap-3">
              <span className="text-4xl">🎓</span>
              Formation Académique
            </h2>
            <p className="text-gray-600 text-center mb-8">
              Excellence en génie rural et ingénierie de l'eau
            </p>

            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition duration-300">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                  <span className="text-white font-bold text-lg">IAV</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Institut Agronomique et Vétérinaire Hassan II
                  </h3>
                  <p className="text-emerald-600 font-semibold mb-1">Cycle Ingénieur en Génie Rural</p>
                  <p className="text-gray-500 text-sm mb-3">2023 - Présent | Rabat, Maroc</p>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Formation d'excellence en <strong>hydraulique agricole</strong>, <strong>gestion des ressources en eau</strong>,
                    systèmes d'irrigation, assainissement et développement durable.
                  </p>

                  {/* Résultats académiques */}
                  <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-emerald-800 mb-2">📊 Résultats académiques</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-sm text-gray-600">1ère année</p>
                        <p className="text-emerald-700 font-bold">14,77/20 - 10e/45</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">2ème année</p>
                        <p className="text-emerald-700 font-bold">15,36/20 - 12e/45</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Hydraulique agricole", "Gestion des eaux", "Irrigation", "Développement rural", "SIG", "Modélisation"].map((item, index) => (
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

            {/* Cycle préparatoire */}
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition duration-300 mt-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                  <span className="text-white font-bold text-lg">IAV</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Cycle Préparatoire en Études Agronomiques
                  </h3>
                  <p className="text-blue-600 font-semibold mb-1">Classes Préparatoires</p>
                  <p className="text-gray-500 text-sm mb-3">2021 - 2023 | Rabat, Maroc</p>

                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Formation intensive en sciences fondamentales (mathématiques, physique, chimie, biologie) avec une moyenne de <strong>14,38/20</strong> en 2ème année.
                  </p>

                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm text-blue-800">
                      🏆 <strong>Classement:</strong> 12e/248 (Top 5%)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-center text-white shadow-xl">
            <h2 className="text-3xl font-bold mb-4">Intéressé par une collaboration ?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Je suis toujours ouvert aux opportunités de collaboration sur des projets liés à l'eau,
              l'hydraulique et le développement durable.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Contactez-moi
              </Link>
              <Link
                href="/projects"
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Voir mes projets
              </Link>
            </div>
          </div>

        </div>
      </div>

      <Footer />

      {/* Styles pour les animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from { 
            opacity: 0;
            transform: translateY(-20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.6s ease-out;
        }
      `}</style>
    </main>
  );
}