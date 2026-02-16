import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import PreferenceModal from '../preferences/PreferenceModal';

const Layout = () => {
    return (
        <div className="min-h-screen bg-surface-50 font-sans text-gray-900 selection:bg-brand-100 selection:text-brand-900">
            <Navbar />
            <PreferenceModal />
            <main className="pt-16">
                <Outlet />
            </main>

            {/* Footer can go here */}
            <footer className="bg-white border-t border-gray-100 py-12 mt-20">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
                    <p>© 2024 Smart Trek Nepal. Built for adventure.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
