// Layouts/AppLayout.jsx
import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AppLayout({ children }) {
    const { url } = usePage();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 font-cairo" dir="rtl">
            {/* Navigation */}
            <nav className="bg-white shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-white/95">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link href="/" className="text-3xl font-bold bg-gradient-to-l from-gray-900 to-gray-600 bg-clip-text text-transparent">
                                مقلة
                            </Link>
                        </div>

                        {/* Desktop Navigation Links */}
                        <div className="hidden md:block">
                            <div className="flex items-center space-x-8 space-x-reverse">
                                <Link
                                    href="/"
                                    className={`nav-link relative ${url === '/' ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}
                                >
                                    الرئيسية
                                    {url === '/' && <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-gray-900 to-gray-600"></div>}
                                </Link>
                                <Link
                                    href="/services"
                                    className={`nav-link relative ${url === '/services' ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}
                                >
                                    خدماتنا
                                    {url === '/services' && <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-gray-900 to-gray-600"></div>}
                                </Link>
                                <Link
                                    href="/properties"
                                    className={`nav-link relative ${url === '/properties' ? 'text-gray-900 font-semibold' : 'text-gray-600 hover:text-gray-900'} transition-colors duration-200`}
                                >
                                    العقارات
                                    {url === '/properties' && <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-gray-900 to-gray-600"></div>}
                                </Link>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500 transition-colors"
                            >
                                <span className="sr-only">فتح القائمة</span>
                                {!isMobileMenuOpen ? (
                                    <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                ) : (
                                    <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                    <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200">
                        <Link
                            href="/"
                            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${url === '/' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            الرئيسية
                        </Link>
                        <Link
                            href="/services"
                            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${url === '/services' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            خدماتنا
                        </Link>
                        <Link
                            href="/properties"
                            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${url === '/properties' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            العقارات
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gradient-to-t from-gray-900 to-gray-800 text-white py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-3xl font-bold bg-gradient-to-l from-white to-gray-300 bg-clip-text text-transparent mb-4">مقلة</h3>
                            <p className="text-gray-300 max-w-md text-lg leading-relaxed">
                                شريكك الموثوق للعقارات والخدمات المتميزة. نقدم جودة استثنائية وموثوقية في كل تعامل مع أحدث التقنيات وأفضل الممارسات.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-xl font-semibold mb-6 text-white">روابط سريعة</h4>
                            <ul className="space-y-3">
                                <li><Link href="/" className="footer-link text-gray-300 hover:text-white transition-colors duration-200">الرئيسية</Link></li>
                                <li><Link href="/services" className="footer-link text-gray-300 hover:text-white transition-colors duration-200">خدماتنا</Link></li>
                                <li><Link href="/properties" className="footer-link text-gray-300 hover:text-white transition-colors duration-200">العقارات</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-xl font-semibold mb-6 text-white">اتصل بنا</h4>
                            <ul className="space-y-3 text-gray-300">
                                <li className="flex items-center space-x-2 space-x-reverse">
                                    <span>📧</span>
                                    <span>info@muqla.com</span>
                                </li>
                                <li className="flex items-center space-x-2 space-x-reverse">
                                    <span>📞</span>
                                    <span>+966 123 456 789</span>
                                </li>
                                <li className="flex items-center space-x-2 space-x-reverse">
                                    <span>📍</span>
                                    <span>الرياض، المملكة العربية السعودية</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
                        <p className="text-lg">© 2024 مقلة. جميع الحقوق محفوظة.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
