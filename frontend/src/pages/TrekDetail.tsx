import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Clock,
    Mountain,
    Trophy,
    MapPin,
    Calendar,
    CheckCircle2,
    Info,
    Share2,
    Heart
} from 'lucide-react';
import api from '../lib/api';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import TrekCard from '../components/treks/TrekCard';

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
    options?: {
        name: string;
        price: number;
        duration?: number;
        description?: string;
        features?: string[];
        itinerary?: { day: number; title: string; desc: string; }[];
    }[];
}

const TrekDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const { isAuthenticated } = useAuth();
    const [trek, setTrek] = useState<Trek | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [selectedPackageIndex, setSelectedPackageIndex] = useState(0);

    const defaultPackages: NonNullable<Trek['options']> = [
        {
            name: "Standard Package",
            price: trek?.price_npr || 45000,
            duration: trek?.duration_days,
            description: "Standard trekking package including guide, porter, and accommodation.",
            features: ["Guide & Porter", "All Meals", "Accommodation", "Transport"]
        },
        {
            name: "Premium Package",
            price: (trek?.price_npr || 45000) * 1.5,
            duration: trek?.duration_days,
            description: "Upgrade to premium lodges where available and private transport.",
            features: ["Luxury Lodges", "Private Jeep/Flight", "Extra Porter", "Hot Showers"]
        }
    ];

    // Dynamic Package Recommendation Logic
    const [recommendedPackageIndex, setRecommendedPackageIndex] = useState(1); // Default to Premium/Standard

    useEffect(() => {
        const storedPrefs = localStorage.getItem('user_trek_preferences');
        if (storedPrefs) {
            try {
                const prefs = JSON.parse(storedPrefs);
                const userBudget = prefs.budget || 0;

                // If user has a high budget, recommend the Premium package (index 1)
                // If budget is tight, recommend Standard (index 0)
                const premiumPrice = (trek?.price_npr || 45000) * 1.5;

                if (userBudget >= premiumPrice) {
                    setRecommendedPackageIndex(1); // Recommend Premium
                } else {
                    setRecommendedPackageIndex(0); // Recommend Standard
                }
            } catch (e) {
                console.error("Error parsing preferences", e);
            }
        }
    }, [trek]);

    const packages = trek?.options && trek.options.length > 0 ? trek.options : defaultPackages;
    const selectedPackage = packages[selectedPackageIndex] || packages[0];

    useEffect(() => {
        const fetchTrek = async () => {
            try {
                const response = await api.get(`/treks/${slug}`);
                setTrek(response.data);
            } catch (err) {
                console.error('Failed to fetch trek details', err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchTrek();
        }
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-surface-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
            </div>
        );
    }

    if (error || !trek) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-surface-50">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Trek Not Found</h2>
                <Link to="/treks">
                    <Button>Browse All Treks</Button>
                </Link>
            </div>
        );
    }

    // Use package-specific itinerary if available, otherwise generate mock based on duration
    const currentItinerary = selectedPackage?.itinerary || Array.from({ length: selectedPackage?.duration || trek.duration_days }).map((_, i) => ({
        day: i + 1,
        title: `Adventure Day ${i + 1}`,
        desc: `Explore the beautiful terrain of ${trek.region}.`
    }));

    return (
        <div className="bg-white font-sans text-gray-900">
            {/* Hero Section */}
            <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
                <img
                    src={trek.image_url || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2671&auto=format&fit=crop'}
                    alt={trek.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-20">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-wrap items-center gap-4 mb-4"
                        >
                            <span className="bg-brand-600 text-white px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                                {trek.region}
                            </span>
                            <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                                <Trophy size={14} /> {trek.difficulty} Level
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
                        >
                            {trek.name}
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-8 text-white/90"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider opacity-70">Duration</p>
                                    <p className="font-bold text-lg">{trek.duration_days} Days</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                    <Mountain size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider opacity-70">Max Altitude</p>
                                    <p className="font-bold text-lg">{trek.max_altitude_meters}m</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                    <Calendar size={24} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-wider opacity-70">Best Season</p>
                                    <p className="font-bold text-lg">{trek.best_season}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Column: Details */}
                    <div className="lg:w-2/3 space-y-12">
                        {/* Overview (Global Trek Description) */}
                        <section>
                            <h2 className="text-2xl font-display font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Info className="text-brand-600" /> About the Trek
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">
                                {trek.description}
                            </p>
                        </section>

                        {/* Package Selection - Tabbed Interface */}
                        <section>
                            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <CheckCircle2 className="text-brand-600" /> Choose Your Adventure
                            </h2>

                            {/* Tabs */}
                            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-1">
                                {packages.map((pkg, index) => {
                                    const isRecommended = index === recommendedPackageIndex;
                                    return (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedPackageIndex(index)}
                                            className={`relative px-6 py-3 rounded-t-xl font-bold text-sm transition-all duration-300 ${selectedPackageIndex === index
                                                ? 'text-brand-700 bg-brand-50 border-b-2 border-brand-600'
                                                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            {pkg.name}
                                            {isRecommended && (
                                                <span className="ml-2 text-[10px] bg-amber-500 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">
                                                    Recommended
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Selected Package Content */}
                            <div className="bg-surface-50 p-6 rounded-2xl border border-gray-100 mb-8 animate-fadeIn">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-xl text-gray-900 mb-2">{selectedPackage.name}</h3>
                                        <p className="text-gray-600 leading-relaxed max-w-2xl">
                                            {selectedPackage.description}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">Price per person</p>
                                        <p className="text-2xl font-bold text-brand-700">
                                            NPR {selectedPackage.price.toLocaleString()}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                                    {selectedPackage.features && selectedPackage.features.map((feature: string, i: number) => (
                                        <div key={i} className="flex items-center gap-2 text-sm text-gray-700 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                                            <div className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Itinerary */}
                        <section>
                            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <MapPin className="text-brand-600" /> Itinerary
                            </h2>
                            <div className="border-l-2 border-brand-200 ml-3 space-y-8 pl-8 py-2 relative">
                                {currentItinerary.map((item, index) => (
                                    <div key={index} className="relative">
                                        <div className="absolute -left-[39px] top-0 w-5 h-5 bg-brand-600 rounded-full border-4 border-white shadow-sm" />
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                                            <span className="text-brand-600 mr-2">Day {item.day}</span>
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Booking Sidebar */}
                    <div className="lg:w-1/3">
                        <div className="sticky top-24 space-y-6">
                            {/* Price Card */}
                            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Price Per Person</p>
                                        <p className="text-3xl font-bold text-brand-700">
                                            NPR {(selectedPackage?.price || trek.price_npr || 0).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-brand-50 text-brand-600 rounded-full">
                                        <TagIcon />
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Group Size</span>
                                        <span className="font-medium">2-12 People</span>
                                    </div>
                                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Guide</span>
                                        <span className="font-medium">Included</span>
                                    </div>
                                    <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                                        <span className="text-gray-600">Transport</span>
                                        <span className="font-medium">Flights/Jeep</span>
                                    </div>
                                </div>

                                <button
                                    onClick={async () => {
                                        if (!isAuthenticated) {
                                            toast.error("Please log in to save treks.");
                                            // Optional: Redirect to login
                                            // navigate('/login');
                                            return;
                                        }

                                        try {
                                            await api.post('/mytreks/', {
                                                trek_id: trek.id,
                                                selected_package_name: selectedPackage.name
                                            });
                                            toast.success("Adventure saved! View it in My Treks.");
                                        } catch (err) {
                                            console.error(err);
                                            toast.error("Failed to save trek (or already saved).");
                                        }
                                    }}
                                    className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200 flex items-center justify-center gap-2"
                                >
                                    <Heart className="transition-transform group-hover:scale-110" />
                                    Save This Adventure
                                </button>
                                <p className="text-center text-sm text-gray-500 mt-3">
                                    Save now, decide later. No immediate booking required.
                                </p>
                            </div>

                            {/* Share/Save */}
                            <div className="flex gap-4">
                                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                    <Share2 size={18} /> Share
                                </button>
                                <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                                    <Heart size={18} /> Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Treks Section (ML Powered) */}
                <SimilarTreks
                    currentTrekId={trek.id}
                    region={trek.region}
                    difficulty={trek.difficulty}
                />
            </div>
        </div>
    );
};

const SimilarTreks = ({ currentTrekId, region, difficulty }: { currentTrekId: number, region: string, difficulty: string }) => {
    const [similar, setSimilar] = useState<Trek[]>([]);

    useEffect(() => {
        const fetchSimilar = async () => {
            try {
                // Determine duration range based on generic logic or just filter by region/difficulty
                // For "Similar", we prioritize same difficulty and region.
                const response = await api.post('/recommendations/', {
                    difficulty: difficulty,
                    region: region,
                    max_budget: 1000000 // High budget to get all relevant
                });

                // Filter out current trek and limit to 3
                const filtered = response.data
                    .filter((t: Trek) => t.id !== currentTrekId)
                    .slice(0, 3);

                setSimilar(filtered);
            } catch (err) {
                console.error("Failed to load similar treks", err);
            }
        };

        if (region && difficulty) {
            fetchSimilar();
        }
    }, [region, difficulty, currentTrekId]);

    if (similar.length === 0) return null;

    return (
        <section className="mt-24 border-t border-gray-100 pt-16">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {similar.map((trek, idx) => (
                    <TrekCard key={trek.id} trek={trek} index={idx} />
                ))}
            </div>
        </section>
    );
}

const TagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l5 5c1.26 1.26.367 1.26 1.26 0l7-7A2 2 0 0 0 16 10.172V4h-7.172a2 2 0 0 0-1.414.586l-4.828 4.828" /></svg>
);

export default TrekDetail;
