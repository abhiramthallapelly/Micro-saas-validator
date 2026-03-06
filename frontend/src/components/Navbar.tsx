import React from 'react';
import { NavLink } from 'react-router-dom';
import { Rocket, LayoutDashboard, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
    const { token, user, logout } = useAuth();

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center gap-2">
                        <NavLink to="/" className="flex items-center gap-2">
                            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30">
                                <Rocket className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                                IdeaValidator
                            </span>
                        </NavLink>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-blue-500' : 'text-slate-400 hover:text-white'}`}>
                            Home
                        </NavLink>
                        {token && (
                            <NavLink to="/dashboard" className={({ isActive }) => `flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? 'text-blue-500' : 'text-slate-400 hover:text-white'}`}>
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                            </NavLink>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {!token ? (
                            <>
                                <NavLink to="/login">
                                    <button className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors">
                                        <LogIn className="w-4 h-4" />
                                        Login
                                    </button>
                                </NavLink>
                                <NavLink to="/register">
                                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all shadow-lg shadow-blue-500/20">
                                        <UserPlus className="w-4 h-4" />
                                        Get Started
                                    </button>
                                </NavLink>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                {user && (
                                    <div className="hidden sm:flex flex-col items-end mr-2">
                                        <span className="text-xs font-semibold text-white">{user.fullName}</span>
                                        <span className="text-[10px] text-slate-500">{user.email}</span>
                                    </div>
                                )}
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
