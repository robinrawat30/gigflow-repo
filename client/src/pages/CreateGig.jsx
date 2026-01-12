import { useState } from 'react';
import { apiCall } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const CreateGig = () => {
    const [formData, setFormData] = useState({ title: '', description: '', budget: '' });
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await apiCall('/api/gigs', 'POST', formData);
        setLoading(false);
        if (res.ok) {
            toast.success('Job posted successfully!');
            navigate('/');
        } else {
            toast.error('Failed to post job');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 pt-24 pb-12 bg-gray-50 min-h-screen">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 animate-fade-in">
                <h2 className="text-3xl font-bold mb-8 text-gray-900 font-display">Post a New Job</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Job Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. React Developer needed for E-commerce site"
                        required
                    />

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-3 ml-1">Description</label>
                        <textarea
                            className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-gray-900 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all duration-200 h-48 resize-none placeholder-gray-400"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Describe the project details, requirements, and deliverables..."
                            required
                        />
                    </div>

                    <Input
                        label="Budget ($)"
                        type="number"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="e.g. 500"
                        required
                    />

                    <div className="flex justify-end gap-4 pt-6">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={loading}
                            className="!px-10"
                        >
                            {loading ? 'Posting...' : 'Post Job'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateGig;
