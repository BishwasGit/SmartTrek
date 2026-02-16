import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { User, Map, Settings, LogOut, Info, MapPin } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PreferenceModal from '../components/preferences/PreferenceModal';
import api from '../lib/api';
import { toast } from 'sonner';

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

const Profile = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'settings'>('overview');
    const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
    const [savedTreks, setSavedTreks] = useState<SavedTrek[]>([]);
    const [loadingSavedTreks, setLoadingSavedTreks] = useState(false);

    useEffect(() => {
        if (activeTab === 'bookings') {
            const fetchSaved = async () => {
                setLoadingSavedTreks(true);
                try {
                    const res = await api.get('/mytreks/');
                    setSavedTreks(res.data);
                } catch (e) {
                    console.error(e);
                    toast.error("Failed to load saved treks");
                } finally {
                    setLoadingSavedTreks(false);
                }
            };
            fetchSaved();
        }
    }, [activeTab]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Icon helper
    const getIcon = (iconName: string) => {
        // @ts-ignore
        const IconComponent = LucideIcons[iconName];
        return IconComponent ? <IconComponent size={16} /> : <Info size={16} />;
    };

    if (!user) return <div className="p-8 text-center">Loading profile...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <PreferenceModal
                isOpen={isPreferencesOpen}
                onClose={() => setIsPreferencesOpen(false)}
            />

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar / User Info Card */}
                <div className="md:w-1/3 lg:w-1/4">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 text-center">
                        <div className="w-24 h-24 bg-brand-100 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
                            {user.full_name?.charAt(0) || 'U'}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{user.full_name}</h2>
                        <p className="text-gray-500 text-sm mb-6">{user.email}</p>

                        <div className="space-y-2">
                            <Button variant={activeTab === 'overview' ? 'primary' : 'ghost'} className="w-full justify-start" onClick={() => setActiveTab('overview')}>
                                <User size={18} className="mr-2" /> Overview
                            </Button>
                            <Button variant={activeTab === 'bookings' ? 'primary' : 'ghost'} className="w-full justify-start" onClick={() => setActiveTab('bookings')}>
                                <Map size={18} className="mr-2" /> My Treks
                            </Button>
                            <Button variant={activeTab === 'settings' ? 'primary' : 'ghost'} className="w-full justify-start" onClick={() => setActiveTab('settings')}>
                                <Settings size={18} className="mr-2" /> Settings
                            </Button>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <Button variant="outline" className="w-full text-red-500 border-red-100 hover:bg-red-50 hover:text-red-600" onClick={handleLogout}>
                                <LogOut size={18} className="mr-2" /> Log Out
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="md:w-2/3 lg:w-3/4">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[500px]">
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-display font-bold text-gray-900">Profile Overview</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 bg-surface-50 rounded-2xl">
                                        <p className="text-gray-500 text-sm">Account Type</p>
                                        <p className="font-semibold capitalize text-brand-600">{user.role}</p>
                                    </div>
                                    <div className="p-4 bg-surface-50 rounded-2xl">
                                        <p className="text-gray-500 text-sm">Member Since</p>
                                        {/* @ts-ignore */}
                                        <p className="font-semibold">{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <h4 className="font-bold text-gray-800 mb-4 flex items-center justify-between">
                                        Your Preferences
                                        <Button size="sm" variant="outline" onClick={() => setIsPreferencesOpen(true)}>Edit</Button>
                                    </h4>

                                    {user.interests && user.interests.length > 0 ? (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                            {user.interests.map((interest: any) => (
                                                <div key={interest.id} className="border border-gray-100 rounded-xl p-3 flex flex-col items-center justify-center text-center gap-2 bg-gray-50">
                                                    <div className="text-brand-600 bg-brand-50 p-2 rounded-full">
                                                        {getIcon(interest.icon)}
                                                    </div>
                                                    <span className="text-xs font-medium text-gray-700">{interest.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-6 bg-brand-50 rounded-2xl border border-brand-100 text-center">
                                            <p className="text-brand-600 text-sm mb-4">Add your fitness level and preferences to get better recommendations.</p>
                                            <Button size="sm" onClick={() => setIsPreferencesOpen(true)}>Update Preferences</Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'bookings' && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-display font-bold text-gray-900">My Saved Adventures</h3>
                                {loadingSavedTreks ? (
                                    <div className="text-center py-12 text-gray-400">Loading your adventures...</div>
                                ) : savedTreks.length > 0 ? (
                                    <div className="grid gap-4">
                                        {savedTreks.map((item) => (
                                            <div key={item.id} className="flex gap-4 border border-gray-100 rounded-2xl p-4 bg-surface-50 hover:bg-white hover:shadow-md transition-all group">
                                                <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden">
                                                    <img
                                                        src={item.trek.image_url}
                                                        alt={item.trek.name}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h4 className="font-bold text-gray-900 text-lg truncate">{item.trek.name}</h4>
                                                            <p className="text-sm text-brand-600 font-medium">{item.selected_package_name}</p>
                                                        </div>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-red-400 hover:text-red-600 hover:bg-red-50"
                                                            onClick={async (e) => {
                                                                e.preventDefault();
                                                                try {
                                                                    await api.delete(`/mytreks/${item.trek_id}`, { params: { package_name: item.selected_package_name } });
                                                                    setSavedTreks(prev => prev.filter(t => t.id !== item.id));
                                                                    toast.success("Trek removed from saved list");
                                                                } catch (err) {
                                                                    console.error(err);
                                                                    toast.error("Failed to remove trek");
                                                                }
                                                            }}
                                                        >
                                                            <LogOut size={16} className="text-current" />
                                                        </Button>
                                                    </div>

                                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                        <span className="flex items-center gap-1"><MapPin size={14} /> {item.trek.region}</span>
                                                        <span className="flex items-center gap-1"><LucideIcons.Calendar size={14} /> {item.trek.duration_days} Days</span>
                                                    </div>

                                                    <div className="mt-3 flex items-center justify-between">
                                                        <p className="font-bold text-gray-900">NPR {item.trek.price_npr?.toLocaleString()}</p>
                                                        <Button size="sm" onClick={() => navigate(`/treks/${item.trek.slug}`)}>
                                                            View Details
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 border border-dashed border-gray-200 rounded-3xl">
                                        <Map className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900">No treks saved yet</h3>
                                        <p className="text-gray-500 mt-1 mb-6">Start exploring to find your next adventure.</p>
                                        <Button onClick={() => navigate('/treks')}>Explore Treks</Button>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div>
                                <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">Account Settings</h3>
                                <p className="text-gray-500">Settings coming soon...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
