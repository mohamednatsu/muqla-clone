// Components/SaudiMap.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SaudiMap() {
    const [selectedRegion, setSelectedRegion] = useState(null);

    const regions = [
        {
            id: 'riyadh',
            name: 'الرياض',
            properties: 1250,
            color: 'from-green-500 to-green-600',
            cities: ['الرياض', 'الخرج', 'ضرما', 'المزاحمية']
        },
        {
            id: 'makkah',
            name: 'مكة المكرمة',
            properties: 980,
            color: 'from-blue-500 to-blue-600',
            cities: ['مكة', 'جدة', 'الطائف', 'القنفذة']
        },
        {
            id: 'eastern',
            name: 'المنطقة الشرقية',
            properties: 750,
            color: 'from-purple-500 to-purple-600',
            cities: ['الدمام', 'الخبر', 'الظهران', 'الأحساء']
        },
        {
            id: 'madina',
            name: 'المدينة المنورة',
            properties: 420,
            color: 'from-amber-500 to-amber-600',
            cities: ['المدينة', 'ينبع', 'العلا', 'المهد']
        },
        {
            id: 'qassim',
            name: 'القصيم',
            properties: 380,
            color: 'from-red-500 to-red-600',
            cities: ['بريدة', 'عنيزة', 'الرس', 'المذنب']
        },
        {
            id: 'aseer',
            name: 'عسير',
            properties: 290,
            color: 'from-indigo-500 to-indigo-600',
            cities: ['أبها', 'خميس مشيط', 'بيشة', 'النماص']
        }
    ];

    return (
        <div className="relative">
            {/* Interactive Map */}
            <motion.div
                className="bg-white rounded-3xl shadow-2xl p-8 mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {regions.map((region) => (
                        <motion.button
                            key={region.id}
                            className={`relative p-6 rounded-2xl bg-gradient-to-br ${region.color} text-white text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedRegion(region)}
                        >
                            <h3 className="text-xl font-bold mb-2">{region.name}</h3>
                            <p className="text-white/90">{region.properties} عقار</p>
                            <div className="absolute inset-0 bg-black/20 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="font-semibold">اضغط للتفاصيل</span>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Region Details */}
            <AnimatePresence>
                {selectedRegion && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-white rounded-3xl shadow-2xl p-8"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                                    عقارات في {selectedRegion.name}
                                </h3>
                                <p className="text-xl text-gray-600">
                                    {selectedRegion.properties} عقار متاح
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedRegion(null)}
                                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                            >
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">المدن الرئيسية</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {selectedRegion.cities.map((city, index) => (
                                        <motion.div
                                            key={city}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="bg-gray-50 rounded-xl p-4 text-center hover:bg-gray-100 transition-colors duration-200"
                                        >
                                            <span className="font-semibold text-gray-900">{city}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold text-gray-900 mb-4">إحصائيات المنطقة</h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">متوسط سعر العقار</span>
                                        <span className="font-bold text-gray-900">1,250,000 ريال</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">نسبة الطلب</span>
                                        <span className="font-bold text-green-600">78%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">مشاريع جديدة</span>
                                        <span className="font-bold text-blue-600">45 مشروع</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transform hover:-translate-y-0.5 transition-all duration-300">
                                عرض عقارات {selectedRegion.name}
                            </button>
                            <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:border-gray-400 hover:bg-gray-50 transform hover:-translate-y-0.5 transition-all duration-300">
                                تحميل التقرير
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
