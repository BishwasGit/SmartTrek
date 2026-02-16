import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Trash2, ArrowRight } from 'lucide-react';
import api from '../lib/api';

interface SavedTrek {
    id: number;
    user_id: number;
    trek_id: number;
    selected_package_name: string;
    created_at: string;
    trek: {
        id: number;
        name: string;
        slug: string;
        region: string;
        image_url: string;
        duration_days: number;
        price_npr: number;
    }
}

const MyTreks = () => {
    const [savedTreks, setSavedTreks] = useState<SavedTrek[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSavedTreks = async () => {
            try {
                const response = await api.get('/mytreks/');
                console.log("MyTreks Response:", response.data);
                setSavedTreks(response.data);
            } catch (error) {
                console.error("Failed to fetch saved treks", error);
                // toast.error("Could not load your saved treks.");
            } finally {
                setLoading(false);
            }
        };
        fetchSavedTreks();
    }, []);

    const handleRemove = async (trekId: number, packageName: string) => {
        try {
            await api.delete(`/mytreks/${trekId}`, { params: { package_name: packageName } });
            setSavedTreks(prev => prev.filter(item => !(item.trek_id === trekId && item.selected_package_name === packageName)));
        } catch (error) {
            console.error("Failed to remove saved trek", error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-8">My Saved Adventures</h1>

                {savedTreks.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <div className="bg-brand-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <MapPin className="text-brand-600" size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">No Saved Treks Yet</h2>
                        <p className="text-gray-500 mb-6">Start exploring and save your dream treks here.</p>
                        <Link to="/treks" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-colors">
                            Explore Treks <ArrowRight size={18} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {savedTreks.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                            >
                                <Link to={`/treks/${item.trek.slug}`} className="block relative h-48 overflow-hidden">
                                    <img
                                        src={item.trek.image_url}
                                        alt={item.trek.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-4 left-4 text-white">
                                        <h3 className="font-bold text-lg leading-tight mb-1">{item.trek.name}</h3>
                                        <p className="text-xs uppercase tracking-wider opacity-90 flex items-center gap-1">
                                            <MapPin size={12} /> {item.trek.region}
                                        </p>
                                    </div>
                                </Link>

                                <div className="p-5">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">Package</p>
                                            <p className="text-brand-700 font-bold bg-brand-50 px-2 py-1 rounded-lg text-sm inline-block">
                                                {item.selected_package_name || "Standard"}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => handleRemove(item.trek_id, item.selected_package_name)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full"
                                            title="Remove from saved"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                        <div className="flex items-center gap-1">
                                            <Calendar size={16} className="text-brand-500" />
                                            <span>{item.trek.duration_days} Days</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span className="font-bold text-gray-900">
                                                NPR {item.trek.price_npr?.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>

                                    <Link to={`/treks/${item.trek.slug}`} className="block w-full text-center py-2.5 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors">
                                        View Details
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyTreks;
