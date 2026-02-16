import { motion } from 'framer-motion';
import { Mountain } from 'lucide-react';

const Preloader = () => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-50">
            <div className="relative flex flex-col items-center">
                {/* Animated Mountain Logo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <div className="bg-sky-500 p-4 rounded-2xl text-white shadow-glow relative z-10">
                        <Mountain size={48} strokeWidth={1.5} />
                    </div>

                    {/* Pulse Effect */}
                    <motion.div
                        className="absolute inset-0 bg-sky-500 rounded-2xl -z-10"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.div>

                {/* Loading Text */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6 space-y-2 text-center"
                >
                    <h2 className="text-xl font-display font-bold text-gray-800 tracking-tight">
                        Smart Trek
                    </h2>
                    <div className="flex space-x-1 justify-center">
                        {[0, 1, 2].map((i) => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 bg-sky-400 rounded-full"
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Preloader;
