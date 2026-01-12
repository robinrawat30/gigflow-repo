import { useState, useEffect } from 'react';
import { apiCall } from '../utils/api';
import GigCard from '../components/GigCard';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Dashboard = () => {
    const [myGigs, setMyGigs] = useState([]);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyGigs = async () => {
            setLoading(true);
            const res = await apiCall('/api/gigs/mygigs');
            if (res.ok) {
                setMyGigs(res.data);
            }
            setLoading(false);
        };
        fetchMyGigs();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 pt-24 pb-12 bg-gray-50 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="animate-fade-in">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2 font-display">My Dashboard</h1>
                    <p className="text-gray-500 font-medium">Welcome back, <span className="text-primary-600">{user?.name}</span></p>
                </div>
                <Link to="/create-gig">
                    <Button className="flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                        Post New Job
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm mb-8">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 font-display">
                        <span className="w-2 h-8 bg-primary-500 rounded-full"></span>
                        Jobs Posted
                    </h2>
                    <span className="bg-gray-50 border border-gray-100 text-gray-600 px-3 py-1 rounded-lg text-sm font-bold">{myGigs.length} Total</span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => <div key={i} className="h-48 bg-gray-50 rounded-xl animate-pulse border border-gray-100"></div>)}
                    </div>
                ) : myGigs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {myGigs.map((gig) => (
                            <GigCard key={gig._id} gig={gig} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 group hover:border-primary-300 transition-colors">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-3xl shadow-sm border border-gray-100">📝</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 font-display">No jobs posted yet</h3>
                        <p className="text-gray-500 mb-6">Create your first gig to start hiring freelancers.</p>
                        <Link to="/create-gig">
                            <Button variant="secondary">Post a Job</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
