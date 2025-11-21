"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function EditProfilePage() {
    const router = useRouter();
    const { user, profile: currentProfile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const [formData, setFormData] = useState({
        full_name: '',
        title: '',
        location: '',
        bio: '',
        skills: [] as string[],
        experience: [] as any[],
        education: [] as any[],
    });
    const [newSkill, setNewSkill] = useState('');

    // Experience state
    const [showExpForm, setShowExpForm] = useState(false);
    const [editingExpIndex, setEditingExpIndex] = useState<number | null>(null);
    const [expForm, setExpForm] = useState({
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
    });

    // Education state
    const [showEduForm, setShowEduForm] = useState(false);
    const [editingEduIndex, setEditingEduIndex] = useState<number | null>(null);
    const [eduForm, setEduForm] = useState({
        degree: '',
        school: '',
        field: '',
        startYear: '',
        endYear: '',
        description: '',
    });

    useEffect(() => {
        if (!user) {
            router.push('/auth/login');
            return;
        }

        if (currentProfile) {
            setFormData({
                full_name: currentProfile.full_name || '',
                title: currentProfile.title || '',
                location: currentProfile.location || '',
                bio: currentProfile.bio || '',
                skills: currentProfile.skills || [],
                experience: currentProfile.experience || [],
                education: currentProfile.education || [],
            });
        }
    }, [user, currentProfile, router]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const addSkill = () => {
        if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
            setFormData({
                ...formData,
                skills: [...formData.skills, newSkill.trim()],
            });
            setNewSkill('');
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setFormData({
            ...formData,
            skills: formData.skills.filter(skill => skill !== skillToRemove),
        });
    };

    // Experience functions
    const addOrUpdateExperience = () => {
        if (!expForm.title || !expForm.company) {
            setMessage({ type: 'error', text: 'Titre et entreprise requis' });
            return;
        }

        if (editingExpIndex !== null) {
            const updated = [...formData.experience];
            updated[editingExpIndex] = { ...expForm };
            setFormData({ ...formData, experience: updated });
        } else {
            setFormData({
                ...formData,
                experience: [...formData.experience, { ...expForm }],
            });
        }

        setExpForm({
            title: '',
            company: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
        });
        setEditingExpIndex(null);
        setShowExpForm(false);
    };

    const editExperience = (index: number) => {
        setExpForm(formData.experience[index]);
        setEditingExpIndex(index);
        setShowExpForm(true);
    };

    const deleteExperience = (index: number) => {
        setFormData({
            ...formData,
            experience: formData.experience.filter((_, i) => i !== index),
        });
    };

    // Education functions
    const addOrUpdateEducation = () => {
        if (!eduForm.degree || !eduForm.school) {
            setMessage({ type: 'error', text: 'Diplôme et établissement requis' });
            return;
        }

        if (editingEduIndex !== null) {
            const updated = [...formData.education];
            updated[editingEduIndex] = { ...eduForm };
            setFormData({ ...formData, education: updated });
        } else {
            setFormData({
                ...formData,
                education: [...formData.education, { ...eduForm }],
            });
        }

        setEduForm({
            degree: '',
            school: '',
            field: '',
            startYear: '',
            endYear: '',
            description: '',
        });
        setEditingEduIndex(null);
        setShowEduForm(false);
    };

    const editEducation = (index: number) => {
        setEduForm(formData.education[index]);
        setEditingEduIndex(index);
        setShowEduForm(true);
    };

    const deleteEducation = (index: number) => {
        setFormData({
            ...formData,
            education: formData.education.filter((_, i) => i !== index),
        });
    };

    const uploadImage = async (file: File, bucket: 'avatars' | 'covers') => {
        if (!user) return null;

        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}.${fileExt}`;

            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(fileName, file, { upsert: true });

            if (uploadError) throw uploadError;

            const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
            return data.publicUrl;
        } catch (error: any) {
            console.error('Error uploading image:', error);
            setMessage({ type: 'error', text: `Erreur d'upload: ${error.message}` });
            return null;
        } finally {
            setUploading(false);
        }
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        if (file.size > 2 * 1024 * 1024) {
            setMessage({ type: 'error', text: 'L\'image doit faire moins de 2MB' });
            return;
        }

        const url = await uploadImage(file, 'avatars');
        if (url) {
            await supabase
                .from('profiles')
                .update({ avatar_url: url })
                .eq('id', user!.id);

            setMessage({ type: 'success', text: 'Photo de profil mise à jour !' });
            setTimeout(() => window.location.reload(), 1000);
        }
    };

    const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) return;

        const file = e.target.files[0];
        if (file.size > 5 * 1024 * 1024) {
            setMessage({ type: 'error', text: 'L\'image doit faire moins de 5MB' });
            return;
        }

        const url = await uploadImage(file, 'covers');
        if (url) {
            await supabase
                .from('profiles')
                .update({ cover_image_url: url })
                .eq('id', user!.id);

            setMessage({ type: 'success', text: 'Image de couverture mise à jour !' });
            setTimeout(() => window.location.reload(), 1000);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: formData.full_name,
                    title: formData.title,
                    location: formData.location,
                    bio: formData.bio,
                    skills: formData.skills,
                    experience: formData.experience,
                    education: formData.education,
                    updated_at: new Date().toISOString(),
                })
                .eq('id', user.id);

            if (error) throw error;

            setMessage({ type: 'success', text: 'Profil mis à jour avec succès !' });
            setTimeout(() => {
                router.push(`/network/profile/${user.id}`);
            }, 1500);
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
            <Header />

            <main className="pt-24 pb-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">Modifier mon profil</h1>

                        {message.text && (
                            <div className={`mb-6 p-4 rounded-xl ${message.type === 'success'
                                    ? 'bg-green-50 border border-green-200 text-green-700'
                                    : 'bg-red-50 border border-red-200 text-red-700'
                                }`}>
                                {message.text}
                            </div>
                        )}

                        {/* Upload Images */}
                        <div className="mb-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-200">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">📸 Photos de profil</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Photo de profil (max 2MB)
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleAvatarUpload}
                                        disabled={uploading}
                                        className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 disabled:opacity-50 cursor-pointer"
                                    />
                                    <p className="text-xs text-gray-600 mt-1">JPG, PNG ou GIF</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2">
                                        Image de couverture (max 5MB)
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleCoverUpload}
                                        disabled={uploading}
                                        className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 disabled:opacity-50 cursor-pointer"
                                    />
                                    <p className="text-xs text-gray-600 mt-1">Format paysage recommandé</p>
                                </div>
                            </div>
                            {uploading && (
                                <p className="text-blue-600 text-sm mt-2 font-medium">📤 Upload en cours...</p>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Basic Info */}
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2">Informations de base</h2>

                                <div>
                                    <label htmlFor="full_name" className="block text-sm font-semibold text-gray-800 mb-2">
                                        Nom complet *
                                    </label>
                                    <input
                                        type="text"
                                        id="full_name"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="title" className="block text-sm font-semibold text-gray-800 mb-2">
                                        Titre professionnel
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        placeholder="Ex: Ingénieur en Hydraulique"
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white placeholder:text-gray-400"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="location" className="block text-sm font-semibold text-gray-800 mb-2">
                                        Localisation
                                    </label>
                                    <input
                                        type="text"
                                        id="location"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        placeholder="Ex: Rabat, Maroc"
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white placeholder:text-gray-400"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="bio" className="block text-sm font-semibold text-gray-800 mb-2">
                                        À propos
                                    </label>
                                    <textarea
                                        id="bio"
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        rows={5}
                                        placeholder="Parlez-nous de vous, votre expertise, vos intérêts..."
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            {/* Skills */}
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2 mb-4">Compétences</h2>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        type="text"
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                        placeholder="Ajouter une compétence"
                                        className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 bg-white placeholder:text-gray-400"
                                    />
                                    <button
                                        type="button"
                                        onClick={addSkill}
                                        className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold"
                                    >
                                        Ajouter
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 border border-blue-200"
                                        >
                                            {skill}
                                            <button
                                                type="button"
                                                onClick={() => removeSkill(skill)}
                                                className="text-blue-700 hover:text-blue-900 font-bold text-lg"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Experience */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2">Expérience professionnelle</h2>
                                    <button
                                        type="button"
                                        onClick={() => setShowExpForm(!showExpForm)}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold text-sm"
                                    >
                                        {showExpForm ? 'Annuler' : '+ Ajouter'}
                                    </button>
                                </div>

                                {showExpForm && (
                                    <div className="bg-gray-50 p-4 rounded-xl mb-4 space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Titre du poste *"
                                            value={expForm.title}
                                            onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Entreprise *"
                                            value={expForm.company}
                                            onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Lieu"
                                            value={expForm.location}
                                            onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <div className="grid grid-cols-2 gap-3">
                                            <input
                                                type="text"
                                                placeholder="Date début (ex: Jan 2020)"
                                                value={expForm.startDate}
                                                onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
                                                className="px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Date fin"
                                                value={expForm.endDate}
                                                onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
                                                disabled={expForm.current}
                                                className="px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white disabled:opacity-50"
                                            />
                                        </div>
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={expForm.current}
                                                onChange={(e) => setExpForm({ ...expForm, current: e.target.checked, endDate: e.target.checked ? '' : expForm.endDate })}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-gray-800">Poste actuel</span>
                                        </label>
                                        <textarea
                                            placeholder="Description"
                                            value={expForm.description}
                                            onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                                            rows={3}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <button
                                            type="button"
                                            onClick={addOrUpdateExperience}
                                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold"
                                        >
                                            {editingExpIndex !== null ? 'Mettre à jour' : 'Ajouter'}
                                        </button>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    {formData.experience.map((exp, index) => (
                                        <div key={index} className="border-2 border-gray-200 rounded-xl p-4">
                                            <div className="flex justify-between">
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{exp.title}</h3>
                                                    <p className="text-blue-600 font-medium">{exp.company}</p>
                                                    {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                                                    <p className="text-sm text-gray-500">{exp.startDate} - {exp.current ? 'Présent' : exp.endDate}</p>
                                                    {exp.description && <p className="text-gray-700 mt-2">{exp.description}</p>}
                                                </div>
                                                <div className="flex gap-2">
                                                    <button type="button" onClick={() => editExperience(index)} className="text-blue-600 hover:text-blue-800">✏️</button>
                                                    <button type="button" onClick={() => deleteExperience(index)} className="text-red-600 hover:text-red-800">🗑️</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Education */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-bold text-gray-800 border-b-2 border-gray-200 pb-2">Formation</h2>
                                    <button
                                        type="button"
                                        onClick={() => setShowEduForm(!showEduForm)}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold text-sm"
                                    >
                                        {showEduForm ? 'Annuler' : '+ Ajouter'}
                                    </button>
                                </div>

                                {showEduForm && (
                                    <div className="bg-gray-50 p-4 rounded-xl mb-4 space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Diplôme *"
                                            value={eduForm.degree}
                                            onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Établissement *"
                                            value={eduForm.school}
                                            onChange={(e) => setEduForm({ ...eduForm, school: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Domaine d'études"
                                            value={eduForm.field}
                                            onChange={(e) => setEduForm({ ...eduForm, field: e.target.value })}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <div className="grid grid-cols-2 gap-3">
                                            <input
                                                type="text"
                                                placeholder="Année début"
                                                value={eduForm.startYear}
                                                onChange={(e) => setEduForm({ ...eduForm, startYear: e.target.value })}
                                                className="px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Année fin"
                                                value={eduForm.endYear}
                                                onChange={(e) => setEduForm({ ...eduForm, endYear: e.target.value })}
                                                className="px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                            />
                                        </div>
                                        <textarea
                                            placeholder="Description"
                                            value={eduForm.description}
                                            onChange={(e) => setEduForm({ ...eduForm, description: e.target.value })}
                                            rows={3}
                                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg text-gray-900 bg-white"
                                        />
                                        <button
                                            type="button"
                                            onClick={addOrUpdateEducation}
                                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold"
                                        >
                                            {editingEduIndex !== null ? 'Mettre à jour' : 'Ajouter'}
                                        </button>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    {formData.education.map((edu, index) => (
                                        <div key={index} className="border-2 border-gray-200 rounded-xl p-4">
                                            <div className="flex justify-between">
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                                                    <p className="text-cyan-600 font-medium">{edu.school}</p>
                                                    {edu.field && <p className="text-gray-700">{edu.field}</p>}
                                                    <p className="text-sm text-gray-500">{edu.startYear} - {edu.endYear}</p>
                                                    {edu.description && <p className="text-gray-700 mt-2">{edu.description}</p>}
                                                </div>
                                                <div className="flex gap-2">
                                                    <button type="button" onClick={() => editEducation(index)} className="text-blue-600 hover:text-blue-800">✏️</button>
                                                    <button type="button" onClick={() => deleteEducation(index)} className="text-red-600 hover:text-red-800">🗑️</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="submit"
                                    disabled={loading || uploading}
                                    className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold disabled:opacity-50"
                                >
                                    {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => router.back()}
                                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition duration-300 font-semibold"
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
