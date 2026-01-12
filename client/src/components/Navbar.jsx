import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => location.pathname === path
        ? 'text-primary-600 bg-primary-50 font-semibold'
        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50';

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md transition-transform duration-300 group-hover:scale-105">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <span className="text-2xl font-bold font-display tracking-tight text-gray-900 group-hover:text-primary-600 transition-colors">
                        GigFlow
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-2 bg-white p-1 rounded-full border border-gray-200 shadow-sm">
                    <Link to="/" className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isActive('/')}`}>
                        Find Work
                    </Link>
                    {user && (
                        <>
                            <Link to="/dashboard" className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isActive('/dashboard')}`}>
                                Dashboard
                            </Link>
                            <Link to="/create-gig" className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isActive('/create-gig')}`}>
                                Post Job
                            </Link>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-sm font-bold text-gray-800">{user.name}</span>
                                <span className="text-xs text-primary-600 font-medium">Online</span>
                            </div>
                            <div className="h-10 w-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">
                                {user.name[0]}
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                title="Logout"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="px-4 py-2 text-gray-600 hover:text-primary-600 font-medium transition-colors">
                                Log In
                            </Link>
                            <Link to="/register">
                                <Button variant="primary" className="!px-6 !py-2.5 !rounded-lg !font-bold shadow-md shadow-primary-500/20 hover:shadow-primary-500/30">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
