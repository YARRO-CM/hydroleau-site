"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "./lib/utils"; // Chemin corrigé

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  const quickLinks = [
    {
      title: "Expertise Technique",
      description: "Solutions innovantes en hydraulique et génie rural",
      link: "/about",
      color: "blue"
    },
    {
      title: "Projets Réalisés", 
      description: "Découvrez nos réalisations et cas d'études",
      link: "/projects",
      color: "cyan"
    },
    {
      title: "Ressources",
      description: "Documents techniques et guides pratiques", 
      link: "/resources",
      color: "emerald"
    }
  ];

  return (
    <main className="font-sans bg-gradient-to-br from-blue-50 to-cyan-50 min-h-screen">
      {/* Header / Navigation */}
      <header className="bg-white/90 backdrop-blur-md shadow-lg fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-blue-800 transition duration-300">
            Hydroleau
          </Link>

          {/* Desktop Menu */}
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

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu} 
            className="md:hidden text-gray-700 focus:outline-none p-2"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="md:hidden bg-white/95 backdrop-blur-md shadow-lg">
            <div className="flex flex-col p-6 space-y-4">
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
                  className="text-gray-700 hover:text-blue-600 transition duration-300 py-2 font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-800 mb-6 animate-fadeIn leading-tight">
              Bienvenue sur <span className="text-cyan-600">Hydroleau</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 animate-fadeIn delay-100 leading-relaxed">
              Explorez le monde passionnant de l'eau, de l'hydraulique et du génie rural. 
              Découvrez des solutions innovantes pour une gestion durable des ressources en eau.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 animate-fadeIn delay-200">
              <Link 
                href="/blog" 
                className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition duration-300 shadow-lg hover:shadow-xl font-semibold text-center"
              >
                Découvrir le blog
              </Link>
              <Link 
                href="/projects" 
                className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl hover:bg-blue-50 transition duration-300 shadow-lg hover:shadow-xl font-semibold text-center"
              >
                Voir les projets
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center animate-fadeIn delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-200 rounded-3xl blur-lg opacity-30"></div>
              <img 
                src="/hero-water.png" 
                alt="Hydroleau - Gestion de l'eau" 
                className="relative w-80 md:w-full max-w-md rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sections de présentation rapide */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {quickLinks.map((item, index) => (
              <Link key={index} href={item.link}>
                <div className={cn(
                  `bg-gradient-to-br from-${item.color}-50 to-${item.color}-100`,
                  `border-${item.color}-200`,
                  "rounded-2xl p-8 hover:shadow-xl transition duration-300 border group cursor-pointer"
                )}>
                  <h3 className={cn(
                    `text-${item.color}-800`,
                    "text-2xl font-bold mb-4"
                  )}>
                    {item.title}
                  </h3>
                  <p className="text-gray-700 mb-4">{item.description}</p>
                  <span className={cn(
                    `text-${item.color}-600`,
                    "font-semibold group-hover:underline"
                  )}>
                    En savoir plus →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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

      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 1s ease-in forwards;
          opacity: 0;
        }
        .animate-fadeIn.delay-100 {
          animation-delay: 0.1s;
        }
        .animate-fadeIn.delay-200 {
          animation-delay: 0.2s;
        }
        .animate-fadeIn.delay-300 {
          animation-delay: 0.3s;
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}