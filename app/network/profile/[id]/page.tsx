"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Profile } from '@/types/database';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ProfilePage() {
    const params = useParams();
    const router = useRouter();
    const { user } = useAuth();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const profileId = params.id as string;
    const isOwnProfile = user?.id === profileId;

    useEffect(() => {
        if (profileId) {
            fetchProfile();
        }
    }, [profileId]);

    const fetchProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', profileId)
                .single();

            if (error) throw error;
            setProfile(data);
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Chargement du profil...</p>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
                <Header />
                <main className="pt-24 pb-12">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h1 className="text-3xl font-bold text-gray-800 mb-4">Profil introuvable</h1>
                        <p className="text-gray-600 mb-6">Ce profil n'existe pas ou a été supprimé.</p>
                        <Link href="/network/feed" className="text-blue-600 hover:text-blue-700">
                            ← Retour au réseau
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
            <Header />

            <main className="pt-20 pb-12">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Cover Image */}
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-64 rounded-t-2xl relative">
                        {profile.cover_image_url && (
                            <img
                                src={profile.cover_image_url}
                                alt="Cover"
                                className="w-full h-full object-cover rounded-t-2xl"
                            />
                        )}
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white rounded-b-2xl shadow-xl -mt-20 relative z-10">
                        <div className="px-6 sm:px-8 pt-24 pb-8">
                            {/* Avatar */}
                            <div className="absolute -top-20 left-8">
                                <div className="w-40 h-40 rounded-full border-4 border-white bg-blue-600 text-white flex items-center justify-center text-5xl font-bold shadow-xl overflow-hidden">
                                    {profile.avatar_url ? (
                                        <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover" />
                                    ) : (
                                        profile.full_name?.charAt(0).toUpperCase()
                                    )}
                                </div>
                            </div>

                            {/* Edit Button (si c'est son propre profil) */}
                            {isOwnProfile && (
                                <div className="text-right mb-4">
                                    <Link
                                        href="/network/profile/edit"
                                        className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                                    >
                                        ✏️ Modifier le profil
                                    </Link>
                                </div>
                            )}

                            {/* Profile Info */}
                            <div className="mb-6">
                                <h1 className="text-3xl font-bold text-gray-800 mb-2">{profile.full_name}</h1>
                                {profile.title && (
                                    <p className="text-xl text-gray-600 mb-2">{profile.title}</p>
                                )}
                                {profile.location && (
                                    <p className="text-gray-500 flex items-center gap-2">
                                        <span>📍</span> {profile.location}
                                    </p>
                                )}
                            </div>

                            {/* Bio */}
                            {profile.bio && (
                                <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-3">À propos</h2>
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{profile.bio}</p>
                                </div>
                            )}

                            {/* Skills */}
                            {profile.skills && profile.skills.length > 0 && (
                                <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-3">Compétences</h2>
                                    <div className="flex flex-wrap gap-2">
                                        {profile.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Experience */}
                            {profile.experience && profile.experience.length > 0 && (
                                <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Expérience professionnelle</h2>
                                    <div className="space-y-6">
                                        {profile.experience.map((exp: any, index: number) => (
                                            <div key={index} className="border-l-4 border-blue-600 pl-4">
                                                <h3 className="font-semibold text-gray-800 text-lg">{exp.title}</h3>
                                                <p className="text-blue-600 font-medium">{exp.company}</p>
                                                {exp.location && (
                                                    <p className="text-gray-500 text-sm">{exp.location}</p>
                                                )}
                                                <p className="text-gray-500 text-sm mt-1">
                                                    {exp.startDate} - {exp.current ? 'Présent' : exp.endDate}
                                                </p>
                                                {exp.description && (
                                                    <p className="text-gray-600 mt-2">{exp.description}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Education */}
                            {profile.education && profile.education.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Formation</h2>
                                    <div className="space-y-6">
                                        {profile.education.map((edu: any, index: number) => (
                                            <div key={index} className="border-l-4 border-cyan-600 pl-4">
                                                <h3 className="font-semibold text-gray-800 text-lg">{edu.degree}</h3>
                                                <p className="text-cyan-600 font-medium">{edu.school}</p>
                                                {edu.field && (
                                                    <p className="text-gray-600">{edu.field}</p>
                                                )}
                                                <p className="text-gray-500 text-sm mt-1">
                                                    {edu.startYear} - {edu.endYear}
                                                </p>
                                                {edu.description && (
                                                    <p className="text-gray-600 mt-2">{edu.description}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
