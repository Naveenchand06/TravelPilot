'use client';

import { useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';

const Dashboard = () => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

            <Navbar />
            <div className="flex items-center justify-center h-screen pt-16 relative z-10">
                <div className="text-center p-12 max-w-2xl mx-4">
                    <h1 className="text-6xl font-bold mb-6 font-sans tracking-tight">
                        <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent bg-300% animate-gradient">
                            Welcome to TravelPilot
                        </span>
                    </h1>
                    <p className="text-xl text-slate-400 leading-relaxed max-w-lg mx-auto">
                        Your intelligent companion for seamless travel experiences. Explore, plan, and discover the world with AI-powered precision.
                    </p>

                    <div className="mt-10 flex gap-4 justify-center">
                        <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-all shadow-lg shadow-blue-500/25">
                            Start Planning
                        </button>
                        <button className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-semibold transition-all backdrop-blur-sm">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
