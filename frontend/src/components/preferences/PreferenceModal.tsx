import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/api';
import { Button } from '../ui/Button';
import { AlertCircle, Info } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface Interest {
    id: number;
    name: string;
    category: string;
    icon: string;
}

interface PreferenceModalProps {
    isOpen?: boolean;
    onClose?: () => void;
}

const PreferenceModal = ({ isOpen: externalIsOpen, onClose }: PreferenceModalProps = {}) => {
    const { user, login } = useAuth();
    const [internalIsOpen, setInternalIsOpen] = useState(false);

    // Use external control if provided, otherwise use internal state
    const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;

    const [interests, setInterests] = useState<Interest[]>([]);
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        // Only trigger auto-open if external control is NOT used
        if (externalIsOpen === undefined && user && (!user.interests || user.interests.length === 0)) {
            setInternalIsOpen(true);
            fetchInterests();
        } else if (externalIsOpen === undefined) {
            setInternalIsOpen(false);
        }

        // If externally opened, ensure we fetch interests
        if (externalIsOpen) {
            fetchInterests();
            // Pre-select existing interests
            if (user?.interests) {
                setSelectedIds(user.interests.map((i: any) => i.id));
            }
        }
    }, [user, externalIsOpen]);

    const fetchInterests = async () => {
        try {
            const response = await api.get('/interests');
            setInterests(response.data);
        } catch (err) {
            console.error('Failed to fetch interests', err);
        }
    };

    const toggleInterest = (id: number) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const categories = Array.from(new Set(interests.map(i => i.category)));

    // Validation: Check if at least 1 are selected per category
    const validateSelections = () => {
        for (const category of categories) {
            const count = interests.filter(i => i.category === category && selectedIds.includes(i.id)).length;
            if (count < 1) return false;
        }
        return true;
    };

    const getRemainingRequirements = () => {
        const reqs = [];
        for (const category of categories) {
            const count = interests.filter(i => i.category === category && selectedIds.includes(i.id)).length;
            if (count < 1) {
                reqs.push(`1 more in ${category}`);
            }
        }
        return reqs;
    };

    const handleSubmit = async () => {
        if (!validateSelections()) {
            setError('Please select at least 1 option from each category.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            await api.post('/interests/me', { interest_ids: selectedIds });
            // Update local user context (hacky reload or re-fetch)
            const token = localStorage.getItem('token');
            if (token) await login(token); // Refetch user

            if (onClose) onClose();
            setInternalIsOpen(false);
        } catch (err) {
            console.error('Failed to save preferences', err);
            setError('Failed to save preferences. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Icon helper
    const getIcon = (iconName: string) => {
        // @ts-ignore
        const IconComponent = LucideIcons[iconName];
        return IconComponent ? <IconComponent size={20} /> : <Info size={20} />;
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-2xl font-bold text-gray-900">Customize Your Trekking Experience</h2>
                        <p className="text-gray-500 mt-1">Select at least 1 preference from each category to help us curate the perfect adventure for you.</p>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">
                        {categories.map(category => (
                            <div key={category}>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                        {category}
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${interests.filter(i => i.category === category && selectedIds.includes(i.id)).length >= 1
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}>
                                            {interests.filter(i => i.category === category && selectedIds.includes(i.id)).length}/1 Selected
                                        </span>
                                    </h3>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                    {interests.filter(i => i.category === category).map(interest => {
                                        const isSelected = selectedIds.includes(interest.id);
                                        return (
                                            <div
                                                key={interest.id}
                                                onClick={() => toggleInterest(interest.id)}
                                                className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-200 ${isSelected
                                                    ? 'border-brand-600 bg-brand-50 text-brand-700 ring-1 ring-brand-600'
                                                    : 'border-gray-200 hover:border-brand-300 hover:bg-gray-50'
                                                    }`}
                                            >
                                                <div className={`${isSelected ? 'text-brand-600' : 'text-gray-400'}`}>
                                                    {getIcon(interest.icon)}
                                                </div>
                                                <span className="text-sm font-medium">{interest.name}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="text-sm text-gray-600">
                            {error && <p className="text-red-600 mb-2 flex items-center gap-1"><AlertCircle size={16} /> {error}</p>}
                            {!validateSelections() && !error && (
                                <p className="text-gray-500">Still need: {getRemainingRequirements().slice(0, 3).join(', ')}...</p>
                            )}
                        </div>
                        <Button
                            onClick={handleSubmit}
                            disabled={!validateSelections() || loading}
                            className="w-full sm:w-auto"
                        >
                            {loading ? 'Saving Profile...' : 'Complete Profile'}
                        </Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default PreferenceModal;
