import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        image: '/annapurna/Trekking-around-the-Annapurna-region.-Himalayas-Nepal.jpg',
        title: 'Conquer the Annapurna Circuit',
        subtitle: 'Experience the magic of the Himalayas with our guided premium treks.',
        cta: 'View Details',
        link: '/treks/annapurna-base-camp',
        color: 'from-orange-600/80 to-black/40' // Keeping color for consistency for now
    },
    {
        id: 2,
        image: '/everest/b160822010-banner-size.jpg',
        title: 'Everest Base Camp',
        subtitle: 'Stand at the foot of the world\'s highest peak. A journey of a lifetime.',
        cta: 'Start Adventure',
        link: '/treks/everest-base-camp-short',
        color: 'from-blue-600/80 to-black/40'
    },
    {
        id: 3,
        image: '/manaslu/Sunrise,_Manaslu.jpg',
        title: 'Mystical Manaslu Circuit',
        subtitle: 'Off the beaten path. Discover untouched culture and breathtaking views.',
        cta: 'Explore',
        link: '/treks/manaslu-circuit',
        color: 'from-emerald-600/80 to-black/40'
    }
];

const HeroCarousel = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    return (
        <div className="relative h-[600px] w-full overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[current].image})` }}
                    />
                    {/* Gradient removed as per request */}

                    <div className="absolute inset-0 flex items-center px-4 sm:px-6 lg:px-8 bg-black/20">
                        <div className="max-w-7xl mx-auto w-full">
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="max-w-xl text-white"
                            >
                                <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                                    {slides[current].title}
                                </h1>
                                <p className="text-xl md:text-2xl mb-8 text-white/90 font-light">
                                    {slides[current].subtitle}
                                </p>
                                <Link to={slides[current].link}>
                                    <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 border-none">
                                        {slides[current].cta} <ArrowRight className="ml-2" />
                                    </Button>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute bottom-8 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex space-x-2">
                        {slides.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                                    }`}
                            />
                        ))}
                    </div>
                    <div className="flex space-x-2">
                        <button onClick={prevSlide} className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 text-white transition-colors">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={nextSlide} className="p-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 text-white transition-colors">
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroCarousel;
