import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Book, PlusCircle } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container flex justify-between items-center">
                <Link to="/" className="text-xl flex items-center gap-2" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
                    <Book size={24} /> Diary
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <span className="text-sm text-secondary">Welcome, {user.username}</span>
                            <Link to="/new" className="btn btn-primary">
                                <PlusCircle size={18} style={{ marginRight: '8px' }} />
                                New Entry
                            </Link>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <Link to="/login" className="btn btn-secondary">Login</Link>
                            <Link to="/register" className="btn btn-primary">Register</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
