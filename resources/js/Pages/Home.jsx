// Pages/Home.jsx
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import AppLayout from '../Layouts/AppLayout';
import Properties from '../Pages/Properties';
import SaudiMap from '../Components/SaudiMap';

export default function Home({ featuredProperties, properties }) {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const features = [
        {
            icon: (
                <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: "موثوق وآمن",
            description: "سنوات من الخبرة مع آلاف العملاء الراضين في جميع أنحاء المملكة"
        },
        {
            icon: (
                <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: "سريع وفعال",
            description: "تقديم خدمة سريعة بأقل وقت انتظار وأقصى كفاءة"
        },
        {
            icon: (
                <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: "مركز على العميل",
            description: "فريق دعم مخصص متاح 24/7 لمساعدتك في جميع احتياجاتك"
        }
    ];

    const services = [
        { name: 'الاستشارات العقارية', description: 'نصائح الخبراء لنمو وتطور أعمالك العقارية' },
        { name: 'إدارة الممتلكات', description: 'حلول إدارة عقارية كاملة مع عمليات شفافة' },
        { name: 'التقييم العقاري', description: 'تقييم دقيق للممتلكات بسوق العقارات الحالي' },
        { name: 'الوساطة العقارية', description: 'وساطة مهنية بين البائع والمشتري' },
        { name: 'الاستثمار العقاري', description: 'فرص استثمارية مدروسة في السوق العقاري' },
        { name: 'الخدمات القانونية', description: 'دعم قانوني متكامل للتعاملات العقارية' }
    ];

    return (

        <>
        <Head title="الرئيسية | Muqla Real Estate" />
        <AppLayout>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-blue-600/20 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-600/20 to-transparent rounded-full blur-3xl"></div>

                <motion.div
                    className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    <motion.div className="text-center" variants={itemVariants}>
                        <motion.h1
                            className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            مرحباً بك في{' '}
                            <span className="bg-gradient-to-l from-amber-400 to-amber-600 bg-clip-text text-transparent">
                                مقلة
                            </span>
                        </motion.h1>
                        <motion.p
                            className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed text-gray-200"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            شريكك الموثوق للعقارات والخدمات الحصرية في المملكة العربية السعودية.
                            نوفر لك أفضل الخدمات العقارية بأعلى معايير الجودة.
                        </motion.p>
                        <motion.div
                            className="flex flex-col sm:flex-row gap-6 justify-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <Link
                                href="/properties"
                                className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-300 shadow-2xl hover:shadow-3xl"
                            >
                                تصفح العقارات
                            </Link>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transform hover:-translate-y-1 transition-all duration-300">
                                تعرف على خدماتنا
                            </button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            لماذا تختار <span className="text-amber-600">مقلة</span>؟
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            نقدم خدمات استثنائية بأعلى معايير الجودة والموثوقية، مع فريق متخصص
                            يضمن تحقيق أفضل النتائج لعملائنا الكرام.
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-12"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white hover:from-white hover:to-gray-50 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                            >
                                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl mb-6 text-white shadow-lg">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Saudi Map Section */}
            <section className="py-24 bg-linear-to-br from-gray-50 to-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            تواجدنا في <span className="text-green-600">المملكة</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            اكتشف عقاراتنا وخدماتنا في جميع أنحاء المملكة العربية السعودية
                        </p>
                    </motion.div>

                    <SaudiMap />
                </div>
            </section>

            {/* Featured Properties Section */}
            <section className="py-24 bg-gray-900">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            عقارات <span className="text-amber-400">مميزة</span>
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            اكتشف أحدث العقارات والعروض الحصرية في أفضل المواقع بالمملكة
                        </p>
                    </motion.div>

                    <Properties properties={featuredProperties} />

                    <motion.div
                        className="text-center mt-16"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <Link
                            href="/properties"
                            className="inline-flex items-center bg-amber-500 text-white px-10 py-5 rounded-xl font-semibold text-lg hover:bg-amber-600 transform hover:-translate-y-1 transition-all duration-300 shadow-2xl hover:shadow-3xl"
                        >
                            عرض جميع العقارات
                            <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            خدماتنا <span className="text-blue-600">المتميزة</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            حلول شاملة مصممة خصيصاً لاحتياجاتك العقارية بمختلف أنواعها
                        </p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
                            >
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                    {service.name}
                                </h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                    {service.description}
                                </p>
                                <button className="text-blue-600 hover:text-blue-700 font-semibold text-lg transition-colors duration-300 border-b-2 border-blue-600 hover:border-blue-700 pb-1">
                                    تعرف أكثر →
                                </button>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-400/20 to-transparent rounded-full blur-3xl"></div>

                <motion.div
                    className="max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">
                        مستعد للبدء؟
                    </h2>
                    <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-blue-100 leading-relaxed">
                        انضم إلى آلاف العملاء الراضين الذين يثقون بمقلة لاحتياجاتهم العقارية والخدمية.
                        ابدأ رحلتك معنا اليوم.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button className="bg-white text-blue-900 px-10 py-5 rounded-xl font-semibold text-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-300 shadow-2xl hover:shadow-3xl">
                            اتصل بنا
                        </button>
                        <button className="border-2 border-white text-white px-10 py-5 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transform hover:-translate-y-1 transition-all duration-300">
                            تعرف أكثر
                        </button>
                    </div>
                </motion.div>
            </section>
        </AppLayout>
        </>
    );
}
