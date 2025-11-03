// Pages/Services.jsx
import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import AppLayout from '../Layouts/AppLayout';

export default function Services() {
    const [activeCategory, setActiveCategory] = useState('all');

    const services = {
        all: [
            {
                id: 1,
                title: 'الاستشارات العقارية',
                description: 'نقدم استشارات متخصصة في المجال العقاري تشمل دراسة الجدوى، تحليل السوق، وتقديم التوصيات الاستثمارية المدروسة',
                icon: '📊',
                category: 'consultation',
                features: ['تحليل السوق العقاري', 'دراسات الجدوى', 'نصائح استثمارية', 'تقييم المخاطر'],
                price: 'يبدأ من 5,000 ريال',
                duration: '1-4 أسابيع'
            },
            {
                id: 2,
                title: 'إدارة الممتلكات',
                description: 'خدمة إدارة شاملة للممتلكات تشمل إيجار العقارات، الصيانة، تحصيل الإيجارات، ومتابعة المستأجرين',
                icon: '🏢',
                category: 'management',
                features: ['إدارة الإيجارات', 'الصيانة الدورية', 'تحصيل المدفوعات', 'متابعة المستأجرين'],
                price: '10% من الإيجار الشهري',
                duration: 'مستمر'
            },
            {
                id: 3,
                title: 'التقييم العقاري',
                description: 'تقييم دقيق للممتلكات بسعر السوق الحالي مع تقديم تقارير مفصلة ومعتمدة من خبراء معتمدين',
                icon: '💰',
                category: 'valuation',
                features: ['تقرير مفصل', 'تحليل مقارن', 'صور وتوثيق', 'ضمان الجودة'],
                price: 'يبدأ من 3,000 ريال',
                duration: '3-7 أيام'
            },
            {
                id: 4,
                title: 'الوساطة العقارية',
                description: 'وساطة مهنية بين البائع والمشتري مع ضمان أفضل الصفقات وأعلى العوائد لكلا الطرفين',
                icon: '🤝',
                category: 'brokerage',
                features: ['تفاوض احترافي', 'توثيق العقود', 'متابعة الإجراءات', 'ضمان الحقوق'],
                price: '2% من قيمة الصفقة',
                duration: '1-3 أشهر'
            },
            {
                id: 5,
                title: 'الاستثمار العقاري',
                description: 'إدارة محافظ استثمارية عقارية مع توفير فرص استثمارية مميزة ومدروسة في السوق العقاري',
                icon: '📈',
                category: 'investment',
                features: ['إدارة المحافظ', 'فرص استثمارية', 'متابعة الأداء', 'تقارير دورية'],
                price: 'حسب الاتفاق',
                duration: 'مستمر'
            },
            {
                id: 6,
                title: 'الخدمات القانونية',
                description: 'دعم قانوني متكامل للتعاملات العقارية يشمل صياغة العقود، التسجيل، والمراجعات القانونية',
                icon: '⚖️',
                category: 'legal',
                features: ['صياغة العقود', 'المراجعة القانونية', 'التسجيل الرسمي', 'الاستشارات'],
                price: 'يبدأ من 2,000 ريال',
                duration: 'حسب الخدمة'
            },
            {
                id: 7,
                title: 'التسويق العقاري',
                description: 'حلول تسويقية متكاملة للعقارات تشمل التصوير الاحترافي، الإعلانات الممولة، وإدارة الحملات',
                icon: '🎯',
                category: 'marketing',
                features: ['تصوير احترافي', 'حملات إعلانية', 'إدارة وسائل التواصل', 'تحليل النتائج'],
                price: 'يبدأ من 4,000 ريال',
                duration: '1-2 أشهر'
            },
            {
                id: 8,
                title: 'الدراسات والتطوير',
                description: 'إعداد دراسات متخصصة لتطوير المشاريع العقارية وتحليل الجدوى الاقتصادية للمشاريع',
                icon: '🔍',
                category: 'development',
                features: ['دراسات الجدوى', 'تخطيط المشاريع', 'تحليل المنافسة', 'توصيات التطوير'],
                price: 'يبدأ من 15,000 ريال',
                duration: '2-6 أسابيع'
            }
        ],
        consultation: [1, 2, 5],
        management: [2],
        valuation: [3],
        brokerage: [4],
        investment: [5],
        legal: [6],
        marketing: [7],
        development: [8]
    };

    const categories = [
        { id: 'all', name: 'جميع الخدمات', icon: '🌟', count: services.all.length },
        { id: 'consultation', name: 'استشارات', icon: '📊', count: services.consultation.length },
        { id: 'management', name: 'إدارة', icon: '🏢', count: services.management.length },
        { id: 'brokerage', name: 'وساطة', icon: '🤝', count: services.brokerage.length },
        { id: 'investment', name: 'استثمار', icon: '📈', count: services.investment.length },
        { id: 'legal', name: 'قانوني', icon: '⚖️', count: services.legal.length },
        { id: 'marketing', name: 'تسويق', icon: '🎯', count: services.marketing.length }
    ];

    const filteredServices = activeCategory === 'all'
        ? services.all
        : services.all.filter(service => services[activeCategory].includes(service.id));

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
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

    return (
        <AppLayout>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-400/20 to-transparent rounded-full blur-3xl"></div>

                <motion.div
                    className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-5xl md:text-7xl font-bold mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        خدماتنا <span className="text-amber-400">المتميزة</span>
                    </motion.h1>
                    <motion.p
                        className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-blue-100 leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        نقدم مجموعة شاملة من الخدمات العقارية المحترفة التي تلبي جميع احتياجاتك
                        بدءاً من الاستشارات وحتى إدارة الممتلكات، كل ذلك بأعلى معايير الجودة والاحترافية
                    </motion.p>
                </motion.div>
            </section>

            {/* Services Categories */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            تصفح <span className="text-blue-600">خدماتنا</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            اختر من بين مجموعة خدماتنا المتخصصة التي صممت خصيصاً لتلبية متطلباتك العقارية
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex flex-wrap justify-center gap-4 mb-12"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {categories.map((category) => (
                            <motion.button
                                key={category.id}
                                variants={itemVariants}
                                className={`flex items-center space-x-2 space-x-reverse px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                                    activeCategory === category.id
                                        ? 'bg-blue-600 text-white shadow-2xl transform -translate-y-1'
                                        : 'bg-white text-gray-700 shadow-lg hover:shadow-xl hover:bg-blue-50 hover:text-blue-600'
                                }`}
                                onClick={() => setActiveCategory(category.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="text-xl">{category.icon}</span>
                                <span>{category.name}</span>
                                <span className={`px-2 py-1 rounded-full text-sm ${
                                    activeCategory === category.id
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-gray-100 text-gray-600'
                                }`}>
                                    {category.count}
                                </span>
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Services Grid */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        key={activeCategory}
                    >
                        {filteredServices.map((service) => (
                            <motion.div
                                key={service.id}
                                variants={itemVariants}
                                className="bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden"
                            >
                                <div className="p-8">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center text-2xl text-white">
                                            {service.icon}
                                        </div>
                                        <div className="text-right">
                                            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                                {service.duration}
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {service.description}
                                    </p>

                                    <div className="mb-6">
                                        <h4 className="font-semibold text-gray-900 mb-3">المميزات:</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            {service.features.map((feature, index) => (
                                                <div key={index} className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                    <span>{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                                        <span className="text-xl font-bold text-blue-600">
                                            {service.price}
                                        </span>
                                        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
                                            اطلب الخدمة
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="text-center mb-20"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            كيف <span className="text-green-600">نعمل</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            نتبع منهجية عمل واضحة تضمن تقديم خدمات عالية الجودة في الوقت المحدد
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: '01', title: 'الاستشارة الأولية', description: 'نناقش متطلباتك ونحدد الاحتياجات', icon: '💬' },
                            { step: '02', title: 'دراسة الجدوى', description: 'نحلل المشروع ونقدم التوصيات', icon: '📋' },
                            { step: '03', title: 'تنفيذ الخدمة', description: 'ننفذ الخدمة بأعلى معايير الجودة', icon: '⚡' },
                            { step: '04', title: 'المتابعة والدعم', description: 'نواصل الدعم بعد انتهاء الخدمة', icon: '🔄' }
                        ].map((process, index) => (
                            <motion.div
                                key={process.step}
                                className="text-center"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="relative mb-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center text-2xl text-white mx-auto shadow-2xl">
                                        {process.icon}
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                        {process.step}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                                <p className="text-gray-600">{process.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            مستعد للبدء مع <span className="text-amber-400">مقلة</span>؟
                        </h2>
                        <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
                            اختر الخدمة التي تناسب احتياجاتك واتصل بنا اليوم لنبدأ رحلة نجاحك العقاري
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-amber-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-amber-600 transform hover:-translate-y-1 transition-all duration-300 shadow-2xl hover:shadow-3xl">
                                احجز استشارة مجانية
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transform hover:-translate-y-1 transition-all duration-300">
                                اتصل بنا الآن
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </AppLayout>
    );
}
