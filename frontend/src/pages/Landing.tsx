import { useState, useEffect } from 'react';
import { Map, Star, Mountain, Landmark, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import HeroCarousel from '../components/landing/HeroCarousel';
import Footer from '../components/layout/Footer';
import api from '../lib/api';
import RecommendationWizard from '../components/treks/RecommendationWizard';
import { AnimatePresence, motion } from 'framer-motion';

interface Trek {
    id: number;
    name: string;
    slug: string;
    region: string;
    description: string;
    difficulty: string;
    duration_days: number;
    image_url: string;
}

const Landing = () => {
    const [treks, setTreks] = useState<Trek[]>([]);
    const [loading, setLoading] = useState(true);
    const [showWizard, setShowWizard] = useState(false);

    useEffect(() => {
        const fetchTreks = async () => {
            try {
                const response = await api.get('/treks');
                setTreks(response.data);
            } catch (error) {
                console.error("Failed to fetch treks", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTreks();
    }, []);

    // Helper to format NPR
    const formatNPR = (days: number, difficulty: string) => {
        // Mock pricing calc for demo
        let multiplier = 1;
        if (difficulty === 'Hard') multiplier = 1.6;
        if (difficulty === 'Extreme') multiplier = 2.2;

        const price = Math.round((5000 + (days * 3500)) * multiplier);
        return new Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 }).format(price);
    };

    // Derived content
    const trendingTreks = treks.slice(0, 4);
    const weekendDeals = treks.filter(t => t.duration_days <= 5).slice(0, 4);

    // Unique regions for "Trending Destinations"
    const uniqueRegions = Array.from(new Set(treks.map(t => t.region)));

    const categories = [
        { name: 'Short Treks', icon: <Mountain /> },
        { name: 'High Altitude', icon: <Mountain /> }, // Using Mountain for now
        { name: 'Cultural', icon: <Landmark /> },
        { name: 'Everest Region', icon: <Mountain /> },
        { name: 'Annapurna', icon: <Mountain /> },
        { name: 'Langtang', icon: <Mountain /> },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    // Static region images map
    const regionImages: Record<string, string> = {
        'Everest': '/everest/b160822010-banner-size.jpg',
        'Annapurna': '/annapurna/Trekking-around-the-Annapurna-region.-Himalayas-Nepal.jpg',
        'Langtang': '/langtang/langtang-valley-trek-5-days.jpg',
        'Kushma': '/jomsom/jomsom-banner.webp', // Kushma falling back to generic or close region if needed, but likely removed
        'Mustang': '/jomsom/muktinath-jomsom-trek.jpg',
        'Manaslu': '/manaslu/Sunrise,_Manaslu.jpg'
    };

    const getRegionImage = (region: string) => {
        return regionImages[region] || '/pokhara/pokhara-valley-nepal.jpg';
    };

    return (
        <div className="bg-white min-h-screen flex flex-col">
            <HeroCarousel />

            {/* AI Recommendation CTA */}
            <div className="bg-brand-50 py-4 border-b border-brand-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-brand-100 p-2 rounded-full">
                            <Sparkles className="text-brand-600 w-5 h-5" />
                        </div>
                        <div>
                            <p className="font-bold text-brand-900">Not sure where to go?</p>
                            <p className="text-sm text-brand-700">Let our AI recommend the perfect trek for you.</p>
                        </div>
                    </div>
                    <Button
                        onClick={() => setShowWizard(true)}
                        className="w-full md:w-auto shadow-md hover:shadow-lg transition-all"
                    >
                        Get Recommendations
                    </Button>
                </div>
            </div>

            {/* Quick Categories */}
            <section className="py-8 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between md:justify-center md:gap-12 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
                        {categories.map((item, idx) => (
                            <div key={idx} className="group cursor-pointer flex flex-col items-center min-w-[80px]">
                                <div className="h-12 w-12 text-gray-500 group-hover:text-brand-600 transition-colors mb-2">
                                    {item.icon}
                                </div>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-brand-800 whitespace-nowrap">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <main className="flex-grow space-y-16 py-12 relative">
                {/* Wizard Modal */}
                <AnimatePresence>
                    {showWizard && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setShowWizard(false)}
                                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="relative w-full max-w-4xl z-10"
                            >
                                <RecommendationWizard onClose={() => setShowWizard(false)} />
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

                {/* Explore Nepal (Regions) - Glassmorphism & Horizontal Scroll */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Explore Nepal</h2>
                    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
                        {uniqueRegions.map((region, idx) => (
                            <Link to={`/treks?q=${region}`} key={idx} className="relative h-64 min-w-[200px] md:min-w-[240px] rounded-2xl overflow-hidden cursor-pointer group snap-start shadow-sm hover:shadow-xl transition-all duration-300 block">
                                <img
                                    src={getRegionImage(region)}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    alt={region}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                {/* Glassmorphism Label */}
                                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl text-white">
                                    <h3 className="font-bold text-lg leading-none mb-1">{region}</h3>
                                    <span className="text-xs text-white/80">Nepal</span>
                                </div>
                            </Link>
                        ))}
                        {uniqueRegions.length === 0 && <p className="text-gray-500">No destinations found.</p>}
                    </div>
                </section>

                {/* Deals for Weekend (Short Treks) */}
                {weekendDeals.length > 0 && (
                    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-brand-900 rounded-3xl p-8 relative overflow-hidden text-white">
                            {/* Decorative background elements */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                            <div className="relative z-10 mb-8 flex justify-between items-end">
                                <div>
                                    <h2 className="text-3xl font-display font-bold text-white">Weekend Deals</h2>
                                    <p className="text-brand-100 mt-2">Short getaways perfect for your schedule.</p>
                                </div>
                                <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 hidden md:block">View All Deals</Button>
                            </div>

                            <div className="grid md:grid-cols-4 gap-6 relative z-10">
                                {weekendDeals.map((trek) => (
                                    <Link to={`/treks/${trek.slug}`} key={trek.id} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:bg-white/20 transition-all duration-300 group cursor-pointer block">
                                        <div className="h-40 relative">
                                            <img src={trek.image_url} alt={trek.name} className="w-full h-full object-cover" />
                                            <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                                                Hot Deal
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-white text-lg leading-snug line-clamp-1 mb-2 group-hover:text-brand-200">{trek.name}</h3>
                                            <div className="flex justify-between items-end">
                                                <div className="text-brand-100 text-xs flex items-center gap-2">
                                                    <span className="bg-white/10 px-1.5 py-0.5 rounded">{trek.duration_days} Days</span>
                                                    <span>{trek.difficulty}</span>
                                                </div>
                                                <p className="font-bold text-white">{formatNPR(trek.duration_days, trek.difficulty)}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Popular Properties / Treks */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Popular Adventures</h2>
                        <Link to="/treks" className="text-brand-600 font-medium hover:text-brand-700 text-sm">See all</Link>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {trendingTreks.map((trek) => (
                            <ProductCard
                                key={trek.id}
                                trek={trek}
                                price={formatNPR(trek.duration_days, trek.difficulty)}
                            />
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

const ProductCard = ({ trek, price, isDeal }: { trek: Trek, price: string, isDeal?: boolean }) => (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer h-full">
        <Link to={`/treks/${trek.slug}`} className="flex flex-col h-full">
            <div className="h-48 relative overflow-hidden bg-gray-100">
                <img src={trek.image_url} alt={trek.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-white/95 backdrop-blur px-1.5 py-0.5 rounded text-xs font-bold flex items-center shadow-sm">
                    4.8 <Star size={10} className="fill-brand-500 text-brand-500 ml-0.5" />
                </div>
                {isDeal && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                        Weekend Deal
                    </div>
                )}
            </div>
            <div className="p-3 flex-1 flex flex-col">
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900 text-base leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">{trek.name}</h3>
                    </div>
                    <p className="text-gray-500 text-xs mb-3 flex items-center">
                        <Map size={12} className="mr-1" /> {trek.region}
                    </p>

                    <div className="mt-auto">
                        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                            <span className="bg-gray-50 px-2 py-1 rounded text-gray-600">{trek.duration_days} Days</span>
                            <span className="bg-gray-50 px-2 py-1 rounded text-gray-600">{trek.difficulty}</span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs text-gray-400 block">Starting from</span>
                            <span className="text-lg font-bold text-gray-900">{price}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    </div>
);

export default Landing;
