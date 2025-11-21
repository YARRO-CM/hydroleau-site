"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Projets", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Ressources", href: "/resources" },
    { name: "Contact", href: "/contact" },
    { name: "Publications", href: "/publications" },
  ];

  // Ajouter le lien Réseau si l'utilisateur est connecté
  if (user) {
    navLinks.splice(7, 0, { name: "Réseau", href: "/network/feed" });
  }

  const handleSignOut = async () => {
    await signOut();
    setUserMenuOpen(false);
  };

  return (
    <header className="bg-background/90 backdrop-blur-md shadow-lg fixed w-full z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="text-2xl font-bold text-blue-700 hover:text-blue-800 transition duration-300 flex items-center gap-2"
          >
            <span className="text-3xl">💧</span>
            Hydroleau
          </Link>

          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            {/* User menu ou boutons auth */}
            <ThemeToggle />
            {user && profile ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    {profile.full_name?.charAt(0).toUpperCase()}
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 border border-gray-200">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="font-semibold text-gray-800">{profile.full_name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      href={`/network/profile/${user.id}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition duration-200"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Mon Profil
                    </Link>
                    <Link
                      href="/network/connections"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 transition duration-200"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Mes Connexions
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition duration-200"
                    >
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="text-blue-600 hover:text-blue-700 font-semibold transition duration-300"
                >
                  Connexion
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                >
                  S'inscrire
                </Link>
              </div>
            )}
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition duration-300"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition duration-300 font-medium"
                >
                  {link.name}
                </Link>
              ))}

              {user && profile ? (
                <>
                  <div className="border-t border-gray-200 pt-3 mt-2">
                    <p className="px-4 py-2 font-semibold text-gray-800">{profile.full_name}</p>
                  </div>
                  <Link
                    href={`/network/profile/${user.id}`}
                    className="text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition duration-300"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Mon Profil
                  </Link>
                  <button
                    onClick={async () => {
                      await handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="text-left text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition duration-300"
                  >
                    Déconnexion
                  </button>
                </>
              ) : (
                <div className="border-t border-gray-200 pt-3 mt-2 space-y-2">
                  <Link
                    href="/auth/login"
                    className="block text-center text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition duration-300 font-semibold"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="block text-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    S'inscrire
                  </Link>
                </div>
              )}

              {/* Theme Toggle pour mobile */}
              <div className="border-t border-gray-200 pt-3 mt-2 flex justify-center">
                <ThemeToggle />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
