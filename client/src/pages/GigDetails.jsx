import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiCall } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';

const GigDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [gig, setGig] = useState(null);
    const [bids, setBids] = useState([]);
    const [bidForm, setBidForm] = useState({ message: '', price: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const gigRes = await apiCall(`/api/gigs/${id}`);
            if (gigRes.ok) {
                setGig(gigRes.data);
                if (user && gigRes.data.ownerId._id === user._id) {
                    const bidsRes = await apiCall(`/api/bids/${id}`);
                    if (bidsRes.ok) setBids(bidsRes.data);
                }
            } else {
                toast.error("Gig not found");
                navigate('/');
            }
            setLoading(false);
        };
        if (user) fetchData();
        else fetchData();
    }, [id, user, navigate]);

    const handleBidSubmit = async (e) => {
        e.preventDefault();
        const res = await apiCall('/api/bids', 'POST', {
            gigId: id,
            ...bidForm,
        });
        if (res.ok) {
            toast.success('Proposal sent successfully!');
            setBidForm({ message: '', price: '' });
            navigate('/dashboard');
        } else {
            toast.error(res.data.message || 'Failed to place bid');
        }
    };

    const handleHire = async (bidId) => {
        if (!window.confirm('Are you sure you want to hire this freelancer? This action cannot be undone.')) return;

        const res = await apiCall(`/api/bids/${bidId}/hire`, 'PATCH');
        if (res.ok) {
            toast.success('Freelancer hired!');
            window.location.reload();
        } else {
            toast.error(res.data.message || 'Hiring failed');
        }
    };

    if (loading) return (
        <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary-500/30 border-t-primary-500 animate-spin"></div>
        </div>
    );

    if (!gig) return <div className="text-center py-40 text-gray-400">Gig not found</div>;

    const isOwner = user && gig.ownerId._id === user._id;

    return (
        <div className="min-h-screen pt-24 pb-20 relative px-4">
            {/* Background elements */}
            <div className="absolute top-40 left-10 w-64 h-64 bg-primary-600/10 rounded-full blur-[80px] -z-10 animate-pulse-slow"></div>
            <div className="absolute top-20 right-10 w-80 h-80 bg-accent-600/10 rounded-full blur-[100px] -z-10 animate-float"></div>

            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <button onClick={() => navigate(-1)} className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                    <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back to Gigs
                </button>

                {/* Gig Info Header */}
                <div className="glass rounded-3xl overflow-hidden mb-10 relative border border-white/5">
                    <div className={`h-1.5 w-full absolute top-0 left-0 ${gig.status === 'open' ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gray-700'}`}></div>
                    <div className="p-8 md:p-12">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                            <div>
                                <h1 className="text-3xl md:text-5xl font-black text-white mb-4 font-display tracking-tight leading-tight">{gig.title}</h1>
                                <div className="flex items-center gap-4 text-gray-400 font-medium">
                                    <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-md">
                                            {gig.ownerId.name[0]}
                                        </div>
                                        <span className="text-gray-200">{gig.ownerId.name}</span>
                                    </span>
                                    <span className="text-gray-600">•</span>
                                    <span className="text-sm">Posted {new Date(gig.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end bg-white/5 px-6 py-4 rounded-2xl border border-white/5 backdrop-blur-sm">
                                <span className="text-3xl font-extrabold text-primary-300 tracking-tight">${gig.budget}</span>
                                <span className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Fixed Price</span>
                            </div>
                        </div>

                        <div className="bg-gray-900/40 rounded-2xl p-8 border border-white/5 mb-8">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                                Project Description
                            </h3>
                            <p className="whitespace-pre-line leading-loose text-gray-300 text-lg font-light">{gig.description}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wide shadow-lg ${gig.status === 'open'
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20 shadow-green-900/20'
                                : 'bg-gray-700/30 text-gray-400 border border-gray-600/30'
                                }`}>
                                <span className={`w-2 h-2 rounded-full ${gig.status === 'open' ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></span>
                                {gig.status}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Owner View: List Bids */}
                {isOwner && (
                    <div className="space-y-8 animate-slide-up">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-3 font-display">
                                Proposals Received
                                <span className="bg-white/10 text-primary-300 text-sm font-bold py-1 px-3 rounded-full border border-white/10">{bids.length}</span>
                            </h2>
                        </div>

                        {bids.length === 0 ? (
                            <div className="glass p-16 rounded-3xl text-center border border-white/5">
                                <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-inner shadow-black/50">📫</div>
                                <p className="text-xl font-bold text-white mb-2">No proposals yet</p>
                                <p className="text-gray-500">Wait for freelancers to discover your gig.</p>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {bids.map((bid) => (
                                    <div key={bid._id} className={`group glass-card rounded-3xl p-8 relative overflow-hidden ${bid.status === 'hired' ? 'border-green-500/50 shadow-green-900/20' : ''}`}>
                                        <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative z-10">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 text-white flex items-center justify-center font-bold shadow-lg ring-2 ring-white/10 text-lg">
                                                        {bid.freelancerId.name[0]}
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-white text-xl block hover:text-primary-300 transition-colors cursor-pointer">{bid.freelancerId.name}</span>
                                                        <span className="text-xs text-primary-400 uppercase tracking-widest font-semibold">Freelancer</span>
                                                    </div>
                                                    {bid.status === 'hired' && <span className="ml-auto md:ml-4 text-xs bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded-full font-bold shadow-sm backdrop-blur-sm">HIRED</span>}
                                                    {bid.status === 'rejected' && <span className="ml-auto md:ml-4 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded-full font-bold">REJECTED</span>}
                                                </div>
                                                <div className="bg-gray-900/50 rounded-2xl p-6 text-gray-300 leading-relaxed mb-4 relative border border-white/5">
                                                    <span className="absolute -top-2 left-8 w-4 h-4 bg-gray-900 transform rotate-45 border-t border-l border-white/10"></span>
                                                    "{bid.message}"
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end min-w-[140px]">
                                                <span className="text-4xl font-black text-white mb-6 tracking-tight">${bid.price}</span>
                                                {gig.status === 'open' && bid.status === 'pending' && (
                                                    <Button
                                                        variant="primary"
                                                        onClick={() => handleHire(bid._id)}
                                                        className="w-full !py-3 !px-6 !bg-gradient-to-r !from-green-600 !to-emerald-600 hover:!from-green-500 hover:!to-emerald-500 !shadow-lg !shadow-green-900/20 !rounded-xl !font-bold"
                                                    >
                                                        HIRE NOW
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Freelancer View: Place Bid */}
                {!isOwner && gig.status === 'open' && (
                    <div className="glass p-1 z-10 relative rounded-[2rem] animate-slide-up">
                        <div className="bg-gray-900/90 rounded-[1.9rem] p-8 md:p-12 backdrop-blur-xl">
                            <h2 className="text-3xl font-black text-white mb-2 font-display">Submit a Proposal</h2>
                            <p className="text-gray-400 mb-8">Explain why you're perfect for this job</p>

                            <form onSubmit={handleBidSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-300 mb-3 ml-1 uppercase tracking-wider">Cover Letter</label>
                                    <textarea
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-700 bg-gray-800/50 focus:bg-gray-800 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all duration-300 h-48 resize-none text-lg text-gray-200 placeholder-gray-600"
                                        value={bidForm.message}
                                        onChange={(e) => setBidForm({ ...bidForm, message: e.target.value })}
                                        placeholder="I have extensive experience with..."
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-300 mb-3 ml-1 uppercase tracking-wider">Your Bid Price ($)</label>
                                    <input
                                        type="number"
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-700 bg-gray-800/50 focus:bg-gray-800 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 outline-none transition-all duration-300 text-xl font-bold text-white placeholder-gray-600"
                                        value={bidForm.price}
                                        onChange={(e) => setBidForm({ ...bidForm, price: e.target.value })}
                                        placeholder="e.g. 500"
                                        required
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full py-5 text-lg font-black tracking-wide shadow-xl shadow-primary-900/20 hover:shadow-primary-600/30 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 border-none mt-4"
                                >
                                    Submit Proposal
                                </Button>
                            </form>
                        </div>
                    </div>
                )}

                {!isOwner && gig.status !== 'open' && (
                    <div className="bg-gray-800/50 rounded-2xl p-8 text-center text-gray-400 font-bold border border-white/5 backdrop-blur-md">
                        ⛔ This job is no longer accepting proposals.
                    </div>
                )}
            </div>
        </div>
    );
};

export default GigDetails;
