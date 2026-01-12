import { useState, useEffect } from 'react';
import { apiCall } from '../utils/api';
import GigCard from '../components/GigCard';
import Button from '../components/ui/Button';

const Home = () => {
    const [gigs, setGigs] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchGigs = async (searchQuery = '') => {
        setLoading(true);
        const res = await apiCall(`/api/gigs?search=${searchQuery}`);
        if (res.ok) {
            setGigs(res.data);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchGigs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchGigs(search);
    };

    return (
        <div className="min-h-screen pt-24 pb-20 bg-gray-50">
            {/* Hero Section */}
            <div className="relative mb-20 px-4">
                <div className="text-center max-w-4xl mx-auto animate-fade-in">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 font-bold text-sm mb-6 border border-primary-100">
                        ✨ The #1 Marketplace for Top Talent
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight font-display">
                        Work Without <span className="text-primary-500">Boundaries</span>
                    </h1>
                    <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Connect with elite freelancers and forward-thinking clients.
                        Secure payments, verified talent, and zero friction.
                    </p>

                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative group">
                        <div className="relative flex items-center p-2 bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/50 focus-within:ring-4 focus-within:ring-primary-100 transition-all">
                            <div className="pl-6 text-gray-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search for opportunities..."
                                className="w-full px-4 py-4 bg-transparent border-none outline-none text-gray-900 text-lg placeholder-gray-400 font-medium"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <Button type="submit" variant="primary" className="!py-3 !px-8 !rounded-xl">
                                Search
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2 font-display">Latest Opportunities</h2>
                        <p className="text-gray-500">Discover projects that match your skills</p>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-80 bg-gray-100 rounded-2xl animate-pulse"></div>
                        ))}
                    </div>
                ) : gigs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up">
                        {gigs.map((gig) => (
                            <GigCard key={gig._id} gig={gig} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">🔍</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No gigs found</h3>
                        <p className="text-gray-500 mb-6">We couldn't find any opportunities matching "{search}".</p>
                        <button onClick={() => { setSearch(''); fetchGigs('') }} className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 font-semibold transition-all">Clear Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
