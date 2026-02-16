import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import api from '../lib/api';
import TrekCard from '../components/treks/TrekCard';
import { Button } from '../components/ui/Button';

interface Trek {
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
}

const Treks = () => {
    const [treks, setTreks] = useState<Trek[]>([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    // Filters state
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
    const [durationRange, setDurationRange] = useState<[number, number]>([1, 30]);

    useEffect(() => {
        fetchTreks();
    }, [searchQuery, selectedDifficulty, durationRange]);

    const fetchTreks = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (searchQuery) params.q = searchQuery;
            if (selectedDifficulty) params.difficulty = selectedDifficulty;
            if (durationRange[0] > 1) params.duration_min = durationRange[0];
            if (durationRange[1] < 30) params.duration_max = durationRange[1];

            const response = await api.get('/treks', { params });
            setTreks(response.data);
        } catch (error) {
            console.error('Failed to fetch treks', error);
        } finally {
            setLoading(false);
        }
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedDifficulty(null);
        setDurationRange([1, 30]);
        setShowFilters(false);
    };

    return (
        <div className="min-h-screen bg-surface-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-2xl mx-auto"
                    >
                        <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Explore Nepal's <span className="text-brand-600">Hidden Gems</span>
                        </h1>
                        <p className="text-gray-500 text-lg">
                            Find the perfect trek for your adventure level, from short hikes to epic expeditions.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <div className="mt-8 max-w-xl mx-auto relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search treks, regions, or mountains..."
                            className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all shadow-sm"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 transition-colors ${showFilters ? 'text-brand-600 bg-brand-50' : 'text-gray-400'}`}
                        >
                            <Filter size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar (Desktop) / Modal (Mobile) */}
                <AnimatePresence>
                    {showFilters && (
                        <motion.aside
                            initial={{ opacity: 0, x: -20, width: 0 }}
                            animate={{ opacity: 1, x: 0, width: 'auto' }}
                            exit={{ opacity: 0, x: -20, width: 0 }}
                            className="lg:w-64 flex-shrink-0"
                        >
                            <div className="bg-white p-6 rounded-2xl border border-gray-100 sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-gray-900">Filters</h3>
                                    <button onClick={clearFilters} className="text-xs text-brand-600 hover:underline">Clear All</button>
                                </div>

                                {/* Difficulty Filter */}
                                <div className="mb-8">
                                    <h4 className="text-sm font-medium text-gray-700 mb-3">Difficulty</h4>
                                    <div className="space-y-2">
                                        {['Easy', 'Moderate', 'Hard', 'Expert'].map((level) => (
                                            <label key={level} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="radio"
                                                    name="difficulty"
                                                    className="accent-brand-600"
                                                    checked={selectedDifficulty === level}
                                                    onChange={() => setSelectedDifficulty(level)}
                                                />
                                                <span className="text-sm text-gray-600">{level}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Duration Filter (Mock Range) */}
                                <div>
                                    <h4 className="text-sm font-medium text-gray-700 mb-3">Duration (Days)</h4>
                                    <div className="flex items-center gap-2 mb-2">
                                        <input
                                            type="number"
                                            min="1" max="30"
                                            value={durationRange[0]}
                                            onChange={(e) => setDurationRange([parseInt(e.target.value), durationRange[1]])}
                                            className="w-16 p-1 border rounded text-center text-sm"
                                        />
                                        <span className="text-gray-400">-</span>
                                        <input
                                            type="number"
                                            min="1" max="30"
                                            value={durationRange[1]}
                                            onChange={(e) => setDurationRange([durationRange[0], parseInt(e.target.value)])}
                                            className="w-16 p-1 border rounded text-center text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.aside>
                    )}
                </AnimatePresence>

                {/* Grid */}
                <div className="flex-1">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="bg-white/50 h-96 rounded-3xl animate-pulse" />
                            ))}
                        </div>
                    ) : treks.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {treks.map((trek, index) => (
                                <TrekCard key={trek.id} trek={trek} index={index} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900">No treks found</h3>
                            <p className="text-gray-500 mt-1">Try adjusting your filters or search query.</p>
                            <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear Filters</Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Treks;
