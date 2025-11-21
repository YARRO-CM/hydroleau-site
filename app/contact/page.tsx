"use client";

import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'envoi du formulaire
    console.log("Formulaire envoyé:", formData);
    alert("Message envoyé avec succès !");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "contact@hydroleau.com",
      description: "Réponse sous 24h",
      link: "mailto:contact@hydroleau.com"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "@lassine-yarro",
      description: "Connectons-nous",
      link: "https://linkedin.com/in/lassine-yarro"
    },
    {
      icon: "📍",
      title: "Localisation",
      value: "Rabat, Maroc",
      description: "Basé à Rabat",
      link: null
    }
  ];

  const subjects = [
    "Collaboration professionnelle",
    "Partenariat de recherche",
    "Conférence ou présentation",
    "Question technique",
    "Demande d'information",
    "Autre"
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
            <h1 className="text-5xl font-bold text-blue-800 mb-6">Contact</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Collaborations, conférences, partenariats... Contactez-nous pour explorer ensemble les enjeux de l'eau
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Informations de contact */}
            <div>
              <h2 className="text-3xl font-bold text-blue-800 mb-8">Restons en contact</h2>

              {/* Méthodes de contact */}
              <div className="space-y-6 mb-8">
                {contactMethods.map((method, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">{method.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">{method.title}</h3>
                      {method.link ? (
                        <a
                          href={method.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 font-medium block mb-1"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-gray-700 font-medium mb-1">{method.value}</p>
                      )}
                      <p className="text-gray-500 text-sm">{method.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Section supplémentaire */}
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 text-white">
                <h3 className="font-semibold text-lg mb-3">Disponibilités</h3>
                <p className="text-blue-100 mb-2">
                  📅 Réunions en ligne ou présentielles
                </p>
                <p className="text-blue-100 mb-2">
                  🎯 Expertise en hydraulique et génie rural
                </p>
                <p className="text-blue-100">
                  🤝 Ouvert aux collaborations nationales et internationales
                </p>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Envoyez-nous un message
              </h2>
              <p className="text-gray-600 mb-8">
                Nous serions ravis d'échanger avec vous sur vos projets et idées
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom complet */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Votre nom complet"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                    required
                  />
                </div>

                {/* Sujet */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    {subjects.map((subject, index) => (
                      <option key={index} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Décrivez votre projet ou votre demande..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-300 resize-vertical"
                    required
                  />
                </div>

                {/* Bouton d'envoi */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold text-lg flex items-center justify-center gap-2"
                >
                  <span>📨</span>
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>

          {/* Autres moyens de contact */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-blue-800 mb-8">Autres moyens de nous contacter</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="text-3xl mb-4">🌐</div>
                <h3 className="font-semibold text-gray-800 mb-2">Site Web</h3>
                <p className="text-gray-600 text-sm">
                  Explorez nos ressources et publications
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="text-3xl mb-4">📱</div>
                <h3 className="font-semibold text-gray-800 mb-2">Réseaux Sociaux</h3>
                <p className="text-gray-600 text-sm">
                  Suivez notre actualité scientifique
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                <div className="text-3xl mb-4">🎯</div>
                <h3 className="font-semibold text-gray-800 mb-2">Rencontre</h3>
                <p className="text-gray-600 text-sm">
                  Événements et conférences
                </p>
              </div>
            </div>
          </div>

          {/* CTA Collaboration */}
          <div className="mt-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Prêt à collaborer ?</h2>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Que ce soit pour un projet de recherche, une consultation technique ou une présentation,
              discutons de la manière dont nous pouvons travailler ensemble pour relever les défis de l'eau.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition duration-300">
                Télécharger mon CV
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition duration-300">
                Voir mes projets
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
                Expert en hydraulique et génie rural.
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
              <h4 className="font-semibold mb-4">Contact Rapide</h4>
              <div className="space-y-2">
                <a href="mailto:contact@hydroleau.com" className="block text-blue-200 hover:text-white transition duration-300">
                  contact@hydroleau.com
                </a>
                <a href="https://linkedin.com/in/lassine-yarro" className="block text-blue-200 hover:text-white transition duration-300">
                  LinkedIn
                </a>
                <p className="text-blue-200">Rabat, Maroc</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Expertise</h4>
              <div className="space-y-2 text-blue-200">
                <p>Hydraulique Agricole</p>
                <p>Génie Rural</p>
                <p>Vulgarisation Scientifique</p>
              </div>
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