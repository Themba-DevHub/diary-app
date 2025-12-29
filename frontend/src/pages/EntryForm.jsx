import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Save, ArrowLeft } from 'lucide-react';

const EntryForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        mood: 'neutral',
        weather: '',
        entry_date: new Date().toISOString().split('T')[0]
    });

    const isEdit = !!id;

    useEffect(() => {
        if (isEdit) {
            fetchEntry();
        }
    }, [id]);

    const fetchEntry = async () => {
        try {
            const response = await fetch(`http://localhost:8001/entries.php?id=${id}&user_id=${user.id}`);
            const data = await response.json();
            if (data) {
                setFormData(data);
            }
        } catch (error) {
            console.error('Error fetching entry:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const body = { ...formData, id: id ? parseInt(id) : undefined };
            const response = await fetch(`http://localhost:8001/entries.php?user_id=${user.id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (response.ok) {
                navigate('/');
            }
        } catch (error) {
            console.error('Error saving entry:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container animate-fade-in" style={{ paddingBottom: '3rem' }}>
            <div className="flex items-center gap-4 my-8">
                <button onClick={() => navigate('/')} className="btn btn-secondary">
                    <ArrowLeft size={18} />
                </button>
                <h1 className="text-2xl">{isEdit ? 'Edit Entry' : 'New Entry'}</h1>
            </div>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group mb-4">
                        <input
                            type="text"
                            name="title"
                            placeholder="Title of your entry..."
                            className="input"
                            style={{ fontSize: '1.5rem', fontWeight: 'bold' }}
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="flex gap-4 mb-4" style={{ flexWrap: 'wrap' }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label">Date</label>
                            <input
                                type="date"
                                name="entry_date"
                                className="input"
                                value={formData.entry_date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label">Mood</label>
                            <select name="mood" className="input" value={formData.mood} onChange={handleChange}>
                                <option value="neutral">😐 Neutral</option>
                                <option value="happy">😊 Happy</option>
                                <option value="excited">😃 Excited</option>
                                <option value="sad">😢 Sad</option>
                                <option value="angry">😠 Angry</option>
                                <option value="tired">😴 Tired</option>
                                <option value="anxious">😰 Anxious</option>
                                <option value="peaceful">😌 Peaceful</option>
                            </select>
                        </div>

                        <div className="input-group" style={{ flex: 1 }}>
                            <label className="input-label">Weather</label>
                            <input
                                type="text"
                                name="weather"
                                placeholder="Sunny, Rainy..."
                                className="input"
                                value={formData.weather}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group mb-4">
                        <label className="input-label mb-4">What's on your mind?</label>
                        <textarea
                            name="content"
                            className="input textarea"
                            style={{ minHeight: '400px', lineHeight: '1.6' }}
                            value={formData.content}
                            onChange={handleChange}
                            required
                            placeholder="Write your thoughts here..."
                        ></textarea>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                        <button type="button" onClick={() => navigate('/')} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            <Save size={18} style={{ marginRight: '8px' }} />
                            {loading ? 'Saving...' : 'Save Entry'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EntryForm;
