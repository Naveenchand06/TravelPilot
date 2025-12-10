'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, Compass } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    if (!user) return null;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center transition-all duration-300">
            <Link href="/dashboard" className="flex items-center gap-2 group">
                <Compass className="text-blue-500 group-hover:rotate-45 transition-transform duration-500" size={28} />
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent font-sans tracking-tight">
                    TravelPilot
                </span>
            </Link>
            <div className="flex items-center gap-6">
                <Link href="/profile" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 hover:bg-white/5 px-3 py-2 rounded-lg">
                    <User size={20} />
                    <span className="font-medium">Profile</span>
                </Link>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-400 hover:text-red-300 font-medium transition-colors duration-200 hover:bg-red-500/10 px-3 py-2 rounded-lg"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
