import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Mountain, Clock, Wallet, X, ChevronRight } from 'lucide-react';
import api from '../../lib/api';
import TrekCard from './TrekCard';
import { Button } from '../ui/Button';

interface RecommendationWizardProps {
    onClose?: () => void;
}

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

const RecommendationWizard = ({ onClose }: RecommendationWizardProps) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<Trek[]>([]);
    const [preferences, setPreferences] = useState({
        region: '',
        difficulty: '',
        duration: '', // 'short', 'medium', 'long'
        budget: 150000
    });

    const regions = ['Everest', 'Annapurna', 'Langtang', 'Manaslu', 'Mustang'];
    const difficulties = ['Easy', 'Moderate', 'Hard', 'Extreme'];
    const durations = [
        { label: 'Short (< 5 Days)', value: 'short', min: 1, max: 5 },
        { label: 'Medium (5-10 Days)', value: 'medium', min: 5, max: 10 },
        { label: 'Long (10+ Days)', value: 'long', min: 10, max: 30 }
    ];

    const handleNext = () => setStep(prev => prev + 1);
    const handleBack = () => setStep(prev => prev - 1);

    const getRecommendations = async () => {
        setLoading(true);
        setStep(5); // Result step

        try {
            const durationConfig = durations.find(d => d.value === preferences.duration);

            const payload = {
                region: preferences.region === 'Any' ? null : preferences.region,
                difficulty: preferences.difficulty === 'Any' ? null : preferences.difficulty,
                min_days: durationConfig?.min,
                max_days: durationConfig?.max,
                max_budget: preferences.budget
            };

            // Filter out empty/null values
            const cleanPayload = Object.fromEntries(
                Object.entries(payload).filter(([_, v]) => v != null && v !== '')
            );

            // Persist preferences for other components (like TrekDetail) to use
            localStorage.setItem('user_trek_preferences', JSON.stringify(preferences));

            const response = await api.post('/recommendations/', cleanPayload);
            setResults(response.data);
        } catch (error) {
            console.error("Failed to get recommendations", error);
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-6">
                        <div className="text-center">
                            <Map className="w-12 h-12 text-brand-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900">Where do you want to go?</h3>
                            <p className="text-gray-500">Select a preferred region or choose 'Any'</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {['Any', ...regions].map(region => (
                                <button
                                    key={region}
                                    onClick={() => setPreferences({ ...preferences, region })}
                                    className={`p-4 rounded-xl border-2 transition-all ${preferences.region === region
                                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                                        : 'border-gray-100 hover:border-brand-200 text-gray-600'
                                        }`}
                                >
                                    {region}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-6">
                        <div className="text-center">
                            <Mountain className="w-12 h-12 text-brand-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900">How challenging?</h3>
                            <p className="text-gray-500">Select your preferred difficulty level</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {['Any', ...difficulties].map(diff => (
                                <button
                                    key={diff}
                                    onClick={() => setPreferences({ ...preferences, difficulty: diff })}
                                    className={`p-4 rounded-xl border-2 transition-all ${preferences.difficulty === diff
                                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                                        : 'border-gray-100 hover:border-brand-200 text-gray-600'
                                        }`}
                                >
                                    {diff}
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-6">
                        <div className="text-center">
                            <Clock className="w-12 h-12 text-brand-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900">Duration</h3>
                            <p className="text-gray-500">How many days do you have?</p>
                        </div>
                        <div className="space-y-3">
                            {durations.map(dur => (
                                <button
                                    key={dur.value}
                                    onClick={() => setPreferences({ ...preferences, duration: dur.value })}
                                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${preferences.duration === dur.value
                                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                                        : 'border-gray-100 hover:border-brand-200 text-gray-600'
                                        }`}
                                >
                                    <span className="font-bold block">{dur.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-6">
                        <div className="text-center">
                            <Wallet className="w-12 h-12 text-brand-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900">Budget (NPR)</h3>
                            <p className="text-gray-500">Maximum budget per person</p>
                        </div>
                        <div className="px-4">
                            <input
                                type="range"
                                min="20000"
                                max="300000"
                                step="5000"
                                value={preferences.budget}
                                onChange={(e) => setPreferences({ ...preferences, budget: parseInt(e.target.value) })}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                            />
                            <div className="text-center mt-4 font-bold text-2xl text-brand-700">
                                NPR {preferences.budget.toLocaleString()}
                            </div>
                        </div>
                        <Button
                            className="w-full py-4 text-lg"
                            onClick={getRecommendations}
                        >
                            Find My Trek
                        </Button>
                    </div>
                );
            case 5:
                return (
                    <div className="h-full flex flex-col">
                        <div className="text-center mb-6">
                            <h3 className="text-2xl font-bold text-gray-900">Top Picks For You</h3>
                            <p className="text-gray-500">Based on your preferences</p>
                        </div>

                        {loading ? (
                            <div className="flex-1 flex items-center justify-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
                            </div>
                        ) : results.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-2 pb-4" style={{ maxHeight: '60vh' }}>
                                {results.map((trek, idx) => (
                                    <div key={trek.id} className="h-[400px]">
                                        <TrekCard trek={trek} index={idx} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-500 mb-4">No treks found matching your specific criteria.</p>
                                <Button variant="outline" onClick={() => setStep(1)}>
                                    Try Adjusting Filters
                                </Button>
                            </div>
                        )}

                        {!loading && results.length > 0 && (
                            <div className="mt-4 text-center">
                                <Button variant="ghost" onClick={() => setStep(1)}>
                                    Start Over
                                </Button>
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-4xl mx-auto min-h-[500px] flex flex-col shadow-2xl relative">
            {step < 5 && onClose && (
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full z-10"
                >
                    <X size={20} />
                </button>
            )}
            {step === 5 && onClose && (
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 bg-gray-50 rounded-full z-10"
                >
                    <X size={20} />
                </button>
            )}

            <div className="flex-1">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="h-full"
                    >
                        {renderStep()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {step < 4 && (
                <div className="mt-8 flex justify-between items-center pt-6 border-t border-gray-100">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        disabled={step === 1}
                        className={step === 1 ? 'invisible' : ''}
                    >
                        Back
                    </Button>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4].map(s => (
                            <div
                                key={s}
                                className={`h-2 w-2 rounded-full transition-colors ${s === step ? 'bg-brand-600' : 'bg-gray-200'
                                    }`}
                            />
                        ))}
                    </div>
                    <Button
                        onClick={handleNext}
                        disabled={
                            (step === 1 && !preferences.region) ||
                            (step === 2 && !preferences.difficulty) ||
                            (step === 3 && !preferences.duration)
                        }
                    >
                        Next <ChevronRight size={16} className="ml-2" />
                    </Button>
                </div>
            )}
        </div>
    );
};

export default RecommendationWizard;
