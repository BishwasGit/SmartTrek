import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api';
import { Button } from '../components/ui/Button';
import { Check, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

interface Interest {
    id: number;
    name: string;
    category: string;
    icon: string;
}

const Onboarding = () => {
    const navigate = useNavigate();
    const [interests, setInterests] = useState<Interest[]>([]);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchInterests = async () => {
            try {
                const response = await api.get('/interests');
                setInterests(response.data);
            } catch (error) {
                console.error('Failed to fetch interests', error);
            } finally {
                setLoading(false);
            }
        };
        fetchInterests();
    }, []);

    const toggleInterest = (id: number) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(i => i !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            await api.post('/interests/me', { interest_ids: selectedIds });
            navigate('/profile');
        } catch (error) {
            console.error('Failed to save interests', error);
        } finally {
            setSubmitting(false);
        }
    };

    // Group interests by category
    const groupedInterests = interests.reduce((acc, interest) => {
        if (!acc[interest.category]) {
            acc[interest.category] = [];
        }
        acc[interest.category].push(interest);
        return acc;
    }, {} as Record<string, Interest[]>);

    // Lucide Icon Helper
    const Icon = ({ name, className }: { name: string; className?: string }) => {
        // @ts-ignore
        const LucideIcon = Icons[name];
        return LucideIcon ? <LucideIcon className={className} size={20} /> : null;
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-surface-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
                            Let's Personalize Your Adventure
                        </h1>
                        <p className="text-xl text-gray-500">
                            Select what you love, and we'll find the perfect treks for you.
                        </p>
                    </motion.div>
                </div>

                <div className="space-y-10">
                    {Object.entries(groupedInterests).map(([category, items], catIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm ml-1">
                                {category}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {items.map((interest) => {
                                    const isSelected = selectedIds.includes(interest.id);
                                    return (
                                        <div
                                            key={interest.id}
                                            onClick={() => toggleInterest(interest.id)}
                                            className={`
                                                cursor-pointer rounded-2xl p-4 border transition-all duration-200 flex flex-col items-center justify-center gap-3 text-center h-32 relative
                                                ${isSelected
                                                    ? 'bg-brand-50 border-brand-500 shadow-md transform scale-105'
                                                    : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'
                                                }
                                            `}
                                        >
                                            {isSelected && (
                                                <div className="absolute top-2 right-2 bg-brand-500 text-white rounded-full p-0.5">
                                                    <Check size={12} />
                                                </div>
                                            )}
                                            <div className={`p-2 rounded-full ${isSelected ? 'bg-brand-100 text-brand-600' : 'bg-gray-50 text-gray-400'}`}>
                                                <Icon name={interest.icon} />
                                            </div>
                                            <span className={`font-medium ${isSelected ? 'text-brand-900' : 'text-gray-600'}`}>
                                                {interest.name}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 flex justify-end sticky bottom-8">
                    <Button
                        size="lg"
                        onClick={handleSubmit}
                        disabled={selectedIds.length === 0 || submitting}
                        className="shadow-xl"
                    >
                        {submitting ? 'Saving...' : 'Continue to Profile'} <ArrowRight className="ml-2" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
