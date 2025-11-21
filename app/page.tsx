"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "./lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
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
    <main className="font-sans bg-background min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-blue-700 dark:text-blue-400 mb-6 animate-fadeIn leading-tight">
              Bienvenue sur <span className="text-cyan-600 dark:text-cyan-400">Hydroleau</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fadeIn delay-100 leading-relaxed">
              Explorez le monde passionnant de l'eau, de l'hydraulique et du génie rural.
              Découvrez des solutions innovantes pour une gestion durable des ressources en eau.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 animate-fadeIn delay-200">
              <Link
                href="/blog"
                className="bg-blue-600 dark:bg-blue-500 text-white px-8 py-4 rounded-xl hover:bg-blue-700 dark:hover:bg-blue-600 transition duration-300 shadow-lg hover:shadow-xl font-semibold text-center"
              >
                Découvrir le blog
              </Link>
              <Link
                href="/projects"
                className="bg-card-background text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 px-8 py-4 rounded-xl hover:bg-muted transition duration-300 shadow-lg hover:shadow-xl font-semibold text-center"
              >
                Voir les projets
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center animate-fadeIn delay-300">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-200 dark:bg-blue-900 rounded-3xl blur-lg opacity-30"></div>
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
      <section className="py-20 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {quickLinks.map((item, index) => (
              <Link key={index} href={item.link}>
                <div className="bg-card-background rounded-2xl p-8 hover:shadow-xl transition duration-300 border border-border group cursor-pointer">
                  <h3 className={cn(
                    `text-${item.color}-700 dark:text-${item.color}-400`,
                    "text-2xl font-bold mb-4"
                  )}>
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <span className={cn(
                    `text-${item.color}-600 dark:text-${item.color}-400`,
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

      <Footer />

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