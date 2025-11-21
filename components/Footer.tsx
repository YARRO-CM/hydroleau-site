"use client";

import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const navLinks = [
        { name: "Accueil", href: "/" },
        { name: "À propos", href: "/about" },
        { name: "Projets", href: "/projects" },
        { name: "Blog", href: "/blog" },
        { name: "Ressources", href: "/resources" },
        { name: "Contact", href: "/contact" },
        { name: "Publications", href: "/publications" },
    ];

    const resourceLinks = [
        { name: "Documents", href: "/resources#documents" },
        { name: "Guides", href: "/resources#guides" },
        { name: "Études", href: "/resources#etudes" },
        { name: "Publications", href: "/publications" },
    ];

    const socialLinks = [
        {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/lassine-yarro-357050259",
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            )
        },
        {
            name: "Email",
            href: "mailto:lassine.yarro@iav.ac.ma",
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        }
    ];

    return (
        <footer className="bg-gradient-to-br from-blue-900 to-cyan-800 dark:from-blue-950 dark:to-cyan-950 text-white py-12 border-t border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-3xl">💧</span>
                            Hydroleau
                        </h3>
                        <p className="text-blue-200 dark:text-blue-300 mb-4">
                            Plateforme de vulgarisation scientifique dédiée à l'eau, l'hydraulique et le génie rural.
                        </p>

                        <div className="flex gap-4 mt-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-200 dark:text-blue-300 hover:text-white transition duration-300 hover:scale-110 transform"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Navigation</h4>
                        <div className="space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="block text-blue-200 dark:text-blue-300 hover:text-white transition duration-300 hover:translate-x-1 transform"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Ressources</h4>
                        <div className="space-y-2">
                            {resourceLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="block text-blue-200 dark:text-blue-300 hover:text-white transition duration-300 hover:translate-x-1 transform"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Contact</h4>
                        <div className="space-y-3">
                            <a
                                href="mailto:lassine.yarro@iav.ac.ma"
                                className="flex items-center gap-2 text-blue-200 dark:text-blue-300 hover:text-white transition duration-300"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                lassine.yarro@iav.ac.ma
                            </a>
                            <a
                                href="tel:+212618507385"
                                className="flex items-center gap-2 text-blue-200 dark:text-blue-300 hover:text-white transition duration-300"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                +212 618-507385
                            </a>
                            <p className="flex items-center gap-2 text-blue-200 dark:text-blue-300">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Rabat, Maroc
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-blue-700 dark:border-blue-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-blue-300 dark:text-blue-400 text-center md:text-left">
                            © {currentYear} Hydroleau - Lassine Yarro. Tous droits réservés.
                        </p>
                        <div className="flex gap-6 text-sm">
                            <Link href="/mentions-legales" className="text-blue-300 dark:text-blue-400 hover:text-white transition duration-300">
                                Mentions légales
                            </Link>
                            <Link href="/confidentialite" className="text-blue-300 dark:text-blue-400 hover:text-white transition duration-300">
                                Confidentialité
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
