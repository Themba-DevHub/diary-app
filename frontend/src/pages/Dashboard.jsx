import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Trash2, Edit2, Smile, Cloud } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            const response = await fetch(`http://localhost:8001/entries.php?user_id=${user.id}`);
            const data = await response.json();
            if (Array.isArray(data)) {
                setEntries(data);
            }
        } catch (error) {
            console.error('Error fetching entries:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (e, id) => {
        e.preventDefault();
        if (!window.confirm('Are you sure you want to delete this entry?')) return;

        try {
            const response = await fetch(`http://localhost:8001/entries.php?id=${id}&user_id=${user.id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setEntries(entries.filter(entry => entry.id !== id));
            }
        } catch (error) {
            console.error('Error deleting entry:', error);
        }
    };

    const getMoodEmoji = (mood) => {
        const moods = {
            happy: '😊', excited: '😃', sad: '😢', angry: '😠',
            tired: '😴', anxious: '😰', peaceful: '😌', neutral: '😐'
        };
        return moods[mood] || '😐';
    };

    if (loading) return <div className="container" style={{ paddingTop: '2rem' }}>Loading...</div>;

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '2rem' }}>
            <header className="flex justify-between items-center my-8">
                <div>
                    <h1 className="text-2xl">Your Journal</h1>
                    <p className="text-secondary mt-4">Capture your thoughts, feelings, and memories.</p>
                </div>
                <Link to="/new" className="btn btn-primary">Write New Entry</Link>
            </header>

            {entries.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '4rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                    <h3 className="text-xl">No entries yet</h3>
                    <p className="text-secondary mt-4 mb-4">Start writing your first diary entry today!</p>
                    <Link to="/new" className="btn btn-primary">Get Started</Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {entries.map(entry => (
                        <Link to={`/edit/${entry.id}`} key={entry.id} className="card" style={{ display: 'block', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                            <div className="flex justify-between items-start mb-4">
                                <span className="mood-badge flex items-center gap-2">
                                    {getMoodEmoji(entry.mood)} {entry.mood}
                                </span>
                                <span className="text-sm text-secondary flex items-center gap-2">
                                    <Calendar size={14} />
                                    {new Date(entry.entry_date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                            </div>

                            <h3 className="text-xl mb-2" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {entry.title}
                            </h3>

                            <p className="text-secondary" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '4.5em' }}>
                                {entry.content}
                            </p>

                            <div className="flex justify-between items-center mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                                <span className="text-sm text-secondary flex items-center gap-2">
                                    {entry.weather && <><Cloud size={14} /> {entry.weather}</>}
                                </span>
                                <button
                                    onClick={(e) => handleDelete(e, entry.id)}
                                    className="btn btn-danger"
                                    style={{ padding: '0.4rem' }}
                                    title="Delete Entry"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
