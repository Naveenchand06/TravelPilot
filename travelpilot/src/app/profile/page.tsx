'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { useRouter } from 'next/navigation';
import { Save, User, Wallet, Map, Heart, Utensils } from 'lucide-react';

const UserProfile = () => {
    const { user, loading: authLoading, getPreferences, updatePreferences } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [preferences, setPreferences] = useState({
        travelStyle: 'Relaxed',
        budget: 'Moderate',
        interests: '',
        dietaryRestrictions: '',
        notifications: true
    });

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
            return;
        }

        if (user) {
            const fetchPreferences = async () => {
                const res = await getPreferences();
                if (res.success && res.data) {
                    setPreferences(prev => ({ ...prev, ...res.data }));
                }
                setLoading(false);
            };
            fetchPreferences();
        }
    }, [user, authLoading, router]); // Dependency array implicitly ensures we run this when auth is ready

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        const payload = { preferences };
        const res = await updatePreferences(payload);
        if (res.success) {
            setMessage({ type: 'success', text: 'Preferences updated successfully!' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } else {
            setMessage({ type: 'error', text: res.message });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        // Handle checkbox manually if needed, but standard inputs are simpler here
        const checked = (e.target as HTMLInputElement).checked;

        setPreferences(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    if (authLoading || (!user && loading)) {
        return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-slate-950 relative">
            <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />

            <Navbar />

            <div className="container mx-auto px-4 py-8 pt-28 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">User Preferences</h1>
                        <p className="text-slate-400">Customize your travel experience to get personalized recommendations.</p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl">

                        <div className="p-8">
                            {message.text && (
                                <div className={`mb-6 p-4 rounded-lg flex items-center border ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                                    }`}>
                                    {message.text}
                                </div>
                            )}

                            {loading ? (
                                <div className="flex justify-center py-12">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {/* Travel Style */}
                                        <div className="space-y-4">
                                            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                                                <Map size={18} className="text-blue-400" />
                                                Travel Style
                                            </label>
                                            <div className="relative">
                                                <select
                                                    name="travelStyle"
                                                    value={preferences.travelStyle}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-slate-600"
                                                >
                                                    <option value="Relaxed">Relaxed</option>
                                                    <option value="Adventure">Adventure</option>
                                                    <option value="Cultural">Cultural</option>
                                                    <option value="Luxury">Luxury</option>
                                                    <option value="Budget">Budget Backpacking</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                                    ▼
                                                </div>
                                            </div>
                                        </div>

                                        {/* Budget Range */}
                                        <div className="space-y-4">
                                            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                                                <Wallet size={18} className="text-green-400" />
                                                Budget Range
                                            </label>
                                            <div className="relative">
                                                <select
                                                    name="budget"
                                                    value={preferences.budget}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all appearance-none cursor-pointer hover:border-slate-600"
                                                >
                                                    <option value="Low">Low</option>
                                                    <option value="Moderate">Moderate</option>
                                                    <option value="High">High</option>
                                                    <option value="Unlimited">Unlimited</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                                    ▼
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Interests */}
                                    <div className="space-y-4">
                                        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                                            <Heart size={18} className="text-rose-400" />
                                            Interests <span className="text-slate-500 text-xs">(comma separated)</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="interests"
                                            value={preferences.interests}
                                            onChange={handleChange}
                                            placeholder="History, Food, Hiking, Art..."
                                            className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all placeholder-slate-600"
                                        />
                                    </div>

                                    {/* Dietary Restrictions */}
                                    <div className="space-y-4">
                                        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                                            <Utensils size={18} className="text-amber-400" />
                                            Dietary Restrictions
                                        </label>
                                        <textarea
                                            name="dietaryRestrictions"
                                            value={preferences.dietaryRestrictions || ''}
                                            onChange={handleChange}
                                            rows={3}
                                            placeholder="Vegetarian, Gluten-free, etc."
                                            className="w-full px-4 py-3 rounded-xl bg-slate-950/50 border border-slate-700 text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all placeholder-slate-600 resize-none"
                                        />
                                    </div>

                                    {/* Save Button */}
                                    <div className="pt-6 border-t border-white/5">
                                        <button
                                            type="submit"
                                            className="flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/20"
                                        >
                                            <Save size={20} />
                                            Save Preferences
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
