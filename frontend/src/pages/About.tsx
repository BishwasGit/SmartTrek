import { motion } from 'framer-motion';
import { Mountain, Users, Heart, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const About = () => {
    const stats = [
        { label: 'Happy Trekkers', value: '5000+', icon: Users },
        { label: 'Treks Completed', value: '120+', icon: Mountain },
        { label: 'Satisfaction Rate', value: '99%', icon: Heart },
        { label: 'Years Experience', value: '10+', icon: Award },
    ];

    const team = [
        {
            name: 'Aarav Sharma',
            role: 'Founder & Lead Guide',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop',
            bio: 'With over 15 years of trekking experience in the Himalayas, Aarav founded Smart Trek to share his passion for Nepal\'s hidden gems.'
        },
        {
            name: 'Priya Adhikari',
            role: 'Route Specialist',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop',
            bio: 'Priya expertly crafts our itineraries, ensuring a perfect balance of adventure, culture, and safety for every trekker.'
        },
        {
            name: 'Rohan Gupta',
            role: 'Technology Lead',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop',
            bio: 'Combining his love for code and mountains, Rohan built the Smart Trek platform to make personalized trekking accessible to everyone.'
        }
    ];

    return (
        <div className="bg-white font-sans text-gray-900">
            {/* Hero Section */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2671&auto=format&fit=crop"
                        alt="Himalayas"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
                    >
                        We Are <span className="text-brand-400">Smart Trek Nepal</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-200"
                    >
                        Revolutionizing the way you experience the Himalayas through personalized, data-driven adventures.
                    </motion.p>
                </div>
            </div>

            {/* Mission Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-brand-600 font-bold uppercase tracking-wider text-sm">Our Mission</span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mt-2 mb-6">
                        More Than Just a Trek
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        At Smart Trek Nepal, we believe that every journey should be as unique as the traveler. We combine local expertise with smart technology to curate trekking experiences that match your fitness, interests, and dreams. Our goal is to connect you with the soul of the Himalayas, safely and sustainably.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            key={stat.label}
                            className="bg-surface-50 p-8 rounded-3xl text-center border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <stat.icon size={24} />
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                            <p className="text-gray-500 font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-surface-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900">Meet The Team</h2>
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                            The passionate experts behind your unforgettable adventures.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                key={member.name}
                                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="h-80 overflow-hidden">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                    <p className="text-brand-600 font-medium text-sm mb-4 uppercase tracking-wide">{member.role}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {member.bio}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="bg-brand-900 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                        </svg>
                    </div>
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                            Ready to Start Your Adventure?
                        </h2>
                        <p className="text-brand-100 text-lg mb-10">
                            Join thousands of happy trekkers who have discovered the magic of Nepal with us.
                        </p>
                        <Link to="/treks">
                            <Button size="lg" className="bg-white text-brand-900 hover:bg-brand-50 border-none">
                                Explore Treks <ArrowRight className="ml-2" size={20} />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
