import { Link } from 'react-router-dom';

const GigCard = ({ gig }) => {
    return (
        <Link to={`/gigs/${gig._id}`} className="block group h-full">
            <div className="glass-card rounded-3xl p-6 h-full flex flex-col relative overflow-hidden group-hover:-translate-y-2 transition-transform duration-500">

                {/* Glow Effect */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-500/20 rounded-full blur-[50px] group-hover:bg-primary-500/30 transition-colors duration-500"></div>

                <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex-1 pr-4">
                            <h3 className="text-xl font-bold text-gray-100 group-hover:text-primary-300 transition-colors line-clamp-1 mb-2 font-display">
                                {gig.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-xs font-bold text-gray-300 ring-2 ring-gray-700/50">
                                    {gig.ownerId?.name?.[0] || 'U'}
                                </div>
                                <span className="font-medium group-hover:text-gray-300 transition-colors">{gig.ownerId?.name || 'Unknown'}</span>
                            </div>
                        </div>
                        <div className="bg-primary-500/10 border border-primary-500/20 text-primary-300 px-3 py-1.5 rounded-xl text-sm font-bold shadow-sm backdrop-blur-sm whitespace-nowrap">
                            ${gig.budget}
                        </div>
                    </div>

                    <p className="text-gray-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                        {gig.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide border ${gig?.status === 'open'
                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                            : 'bg-gray-700/30 text-gray-400 border-gray-600/30'
                            }`}>
                            {gig.status}
                        </span>
                        <span className="text-sm font-semibold text-primary-400 group-hover:text-primary-300 flex items-center gap-1 group-hover:gap-2 transition-all">
                            View Details
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default GigCard;
