"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NetworkFeedPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/auth/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Chargement...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
            <Header />

            <main className="pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-blue-800 mb-4">
                            Bienvenue sur le Réseau Hydroleau 🎉
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Connectez-vous avec des professionnels de l'eau, partagez vos projets et collaborez.
                        </p>
                    </div>

                    {/* Coming Soon Card */}
                    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-12 text-center">
                        <div className="text-6xl mb-6">🚧</div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                            Prochainement disponible !
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Le fil d'actualités est en cours de développement. Bientôt, vous pourrez :
                        </p>

                        <div className="grid md:grid-cols-2 gap-4 text-left mb-8">
                            <div className="bg-blue-50 p-4 rounded-xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl">📝</span>
                                    <h3 className="font-semibold text-gray-800">Publier des articles</h3>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Partagez vos connaissances et expériences professionnelles
                                </p>
                            </div>

                            <div className="bg-cyan-50 p-4 rounded-xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl">🤝</span>
                                    <h3 className="font-semibold text-gray-800">Se connecter</h3>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Élargissez votre réseau professionnel dans le domaine de l'eau
                                </p>
                            </div>

                            <div className="bg-emerald-50 p-4 rounded-xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl">💬</span>
                                    <h3 className="font-semibold text-gray-800">Échanger</h3>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Commentez et discutez des publications de la communauté
                                </p>
                            </div>

                            <div className="bg-purple-50 p-4 rounded-xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl">🔔</span>
                                    <h3 className="font-semibold text-gray-800">Restez informé</h3>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Recevez des notifications sur l'actualité du réseau
                                </p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-500">
                            ✅ Vous êtes déjà connecté ! Votre profil a été créé automatiquement.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
