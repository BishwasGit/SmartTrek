import { Mountain, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                            <div className="bg-brand-500 p-1.5 rounded-lg text-white">
                                <Mountain size={20} />
                            </div>
                            <span className="font-display font-bold text-xl text-gray-900 tracking-tight">Smart Trek</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Your trusted companion for exploring Nepal's Himalayas. Verified treks, transparent pricing, and unforgettable experiences.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/about" className="hover:text-brand-600">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-brand-600">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-brand-600">Travel Blog</Link></li>
                            <li><Link to="/contact" className="hover:text-brand-600">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/faq" className="hover:text-brand-600">FAQs</Link></li>
                            <li><Link to="/terms" className="hover:text-brand-600">Terms of Service</Link></li>
                            <li><Link to="/privacy" className="hover:text-brand-600">Privacy Policy</Link></li>
                            <li><Link to="/cancellation" className="hover:text-brand-600">Cancellation Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-200 transition-colors">
                                <Facebook size={16} />
                            </a>
                            <a href="#" className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-200 transition-colors">
                                <Twitter size={16} />
                            </a>
                            <a href="#" className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-200 transition-colors">
                                <Instagram size={16} />
                            </a>
                            <a href="#" className="h-8 w-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-600 hover:border-brand-200 transition-colors">
                                <Youtube size={16} />
                            </a>
                        </div>
                        <p className="text-xs text-gray-400">
                            &copy; {new Date().getFullYear()} Smart Trek Nepal. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
