import { motion } from 'framer-motion';
import { Clock, Mountain, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TrekCardProps {
    trek: {
        id: number;
        name: string;
        slug: string;
        region: string;
        description: string;
        difficulty: string;
        duration_days: number;
        max_altitude_meters: number;
        best_season: string;
        image_url: string;
        price_npr?: number;
    };
    index: number;
}

const TrekCard = ({ trek, index }: TrekCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
        >
            <Link to={`/treks/${trek.slug}`} className="flex flex-col h-full">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                    <img
                        src={trek.image_url || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2671&auto=format&fit=crop'}
                        alt={trek.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                        {trek.region}
                    </div>

                    <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-sm font-medium opacity-90">{trek.difficulty} Level</p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                        <h3 className="text-xl font-display font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-brand-600 transition-colors">
                            {trek.name}
                        </h3>
                        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                            {trek.description}
                        </p>

                        <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
                            <div className="flex items-center gap-2">
                                <Clock size={16} className="text-brand-500" />
                                <span>{trek.duration_days} Days</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mountain size={16} className="text-brand-500" />
                                <span>{trek.max_altitude_meters}m</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Trophy size={16} className="text-brand-500" />
                                <span className="capitalize">{trek.difficulty}</span>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Starting From</p>
                            <p className="text-lg font-bold text-brand-700">
                                NPR {(trek.price_npr || 30000).toLocaleString()}
                            </p>
                        </div>
                        <div
                            className="flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-brand-600 transition-colors group/btn"
                        >
                            View Details
                            <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default TrekCard;
