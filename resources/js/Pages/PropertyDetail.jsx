// Pages/PropertyDetail.jsx
import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../Layouts/AppLayout';

export default function PropertyDetail() {
    const { property } = usePage().props;
    const [selectedImage, setSelectedImage] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [imageLoading, setImageLoading] = useState(true);

    // Use actual property data from database
    const propertyData = property;

    // Handle case where property might not be loaded
    if (!propertyData) {
        return (
            <AppLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-600 mx-auto mb-4"></div>
                        <p className="text-xl text-gray-600">جاري تحميل بيانات العقار...</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    // Prepare images array - handle both single image and multiple images
    const getPropertyImages = () => {
        if (!propertyData.image) return ['/images/default-property.jpg'];

        if (Array.isArray(propertyData.image)) {
            return propertyData.image;
        }

        // If it's a single image string
        return [propertyData.image];
    };

    const propertyImages = getPropertyImages();

    // Prepare features array - handle different formats from database
    const getPropertyFeatures = () => {
        if (!propertyData.features) return [];

        if (Array.isArray(propertyData.features)) {
            return propertyData.features;
        }

        // If features is a string, split by comma or newline
        if (typeof propertyData.features === 'string') {
            return propertyData.features.split(/[,،\n]/).map(feature => feature.trim()).filter(Boolean);
        }

        return [];
    };

    const propertyFeatures = getPropertyFeatures();

    // Format price with Arabic formatting
    const formatPrice = (price) => {
        if (!price) return 'السعر غير متوفر';

        // Convert to number if it's a string
        const priceNumber = typeof price === 'string' ? parseInt(price.replace(/[^0-9]/g, '')) : price;

        return new Intl.NumberFormat('ar-SA').format(priceNumber) + ' ريال';
    };

    // Get high quality image URL
    const getHighQualityImage = (imagePath) => {
        if (!imagePath) return '/images/default-property.jpg';

        // Remove any query parameters and add quality parameters
        const cleanPath = imagePath.split('?')[0];
        return `/storage/${cleanPath}?quality=90&width=1200`;
    };

    // Get thumbnail image URL
    const getThumbnailImage = (imagePath) => {
        if (!imagePath) return '/images/default-property.jpg';

        const cleanPath = imagePath.split('?')[0];
        return `/storage/${cleanPath}?quality=80&width=300`;
    };

    // Property type mapping
    const propertyTypeMap = {
        'villa': 'فيلا',
        'apartment': 'شقة',
        'land': 'أرض',
        'commercial': 'تجاري',
        'office': 'مكتب',
        'duplex': 'دوبلكس',
        'townhouse': 'تاون هاوس',
        'farm': 'مزرعة',
        'palace': 'قصر'
    };

    // Property status mapping
    const propertyStatusMap = {
        'available': 'متاح',
        'sold': 'تم البيع',
        'rented': 'تم التأجير',
        'reserved': 'محجوز',
        'under_construction': 'قيد الإنشاء'
    };

    // Get detailed property information
    const getDetailedInfo = () => {
        const details = [];

        // Basic Information
        if (propertyData.area) details.push({ label: 'المساحة', value: `${propertyData.area} م²`, icon: '📐', category: 'basic' });
        if (propertyData.bedrooms) details.push({ label: 'عدد الغرف', value: propertyData.bedrooms, icon: '🛏️', category: 'basic' });
        if (propertyData.bathrooms) details.push({ label: 'عدد الحمامات', value: propertyData.bathrooms, icon: '🚿', category: 'basic' });
        if (propertyData.year_built || propertyData.yearBuilt) details.push({ label: 'سنة البناء', value: propertyData.year_built || propertyData.yearBuilt, icon: '🏗️', category: 'basic' });
        if (propertyData.parking) details.push({ label: 'مواقف السيارات', value: propertyData.parking, icon: '🚗', category: 'basic' });

        // Additional Details
        if (propertyData.floors) details.push({ label: 'عدد الطوابق', value: propertyData.floors, icon: '🏢', category: 'additional' });
        if (propertyData.furnished) details.push({ label: 'الأثاث', value: propertyData.furnished === 'furnished' ? 'مؤثث' : 'غير مؤثث', icon: '🛋️', category: 'additional' });
        if (propertyData.garden_area) details.push({ label: 'مساحة الحديقة', value: `${propertyData.garden_area} م²`, icon: '🌳', category: 'additional' });
        if (propertyData.pool) details.push({ label: 'المسبح', value: propertyData.pool ? 'متوفر' : 'غير متوفر', icon: '🏊', category: 'additional' });
        if (propertyData.kitchens) details.push({ label: 'عدد المطابخ', value: propertyData.kitchens, icon: '👨‍🍳', category: 'additional' });
        if (propertyData.living_rooms) details.push({ label: 'غرف المعيشة', value: propertyData.living_rooms, icon: '🛋️', category: 'additional' });

        // Location Details
        if (propertyData.district) details.push({ label: 'الحي', value: propertyData.district, icon: '🏘️', category: 'location' });
        if (propertyData.city) details.push({ label: 'المدينة', value: propertyData.city, icon: '🏙️', category: 'location' });
        if (propertyData.street) details.push({ label: 'الشارع', value: propertyData.street, icon: '🛣️', category: 'location' });

        return details;
    };

    const detailedInfo = getDetailedInfo();

    return (

        <>
        <Head title={propertyData.title} />
        <AppLayout>
            <div className="bg-white">
                {/* Breadcrumb */}
                <motion.div
                    className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-gray-200"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <nav className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                        <Link href="/" className="hover:text-gray-900 transition-colors duration-200">الرئيسية</Link>
                        <span className="text-gray-400">/</span>
                        <Link href="/properties" className="hover:text-gray-900 transition-colors duration-200">العقارات</Link>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-900 font-semibold">{propertyData.title}</span>
                    </nav>
                </motion.div>

                {/* Property Images Gallery */}
                <motion.div
                    className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Image */}
                        <div className="lg:col-span-2">
                            <motion.div
                                className="relative h-96 lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer bg-gray-100"
                                whileHover={{ scale: 1.01 }}
                                transition={{ duration: 0.3 }}
                                onClick={() => setIsModalOpen(true)}
                            >
                                {imageLoading && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
                                    </div>
                                )}
                                <img
                                    src={getHighQualityImage(propertyImages[selectedImage])}
                                    alt={propertyData.title}
                                    className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                                    onLoad={() => setImageLoading(false)}
                                    onError={(e) => {
                                        e.target.src = '/images/default-property.jpg';
                                        setImageLoading(false);
                                    }}
                                    loading="eager"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                    <span className="text-white font-semibold text-lg bg-black/50 px-4 py-2 rounded-lg">انقر لتكبير الصورة</span>
                                </div>
                                <div className="absolute top-4 left-4 bg-amber-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
                                    {propertyImages.length} صورة
                                </div>
                            </motion.div>
                        </div>

                        {/* Thumbnails */}
                        <div className="grid grid-cols-2 gap-4">
                            {propertyImages.map((image, index) => (
                                <motion.div
                                    key={index}
                                    className={`relative h-44 rounded-xl overflow-hidden shadow-lg cursor-pointer border-2 ${selectedImage === index ? 'border-amber-500' : 'border-gray-200'
                                        }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        setSelectedImage(index);
                                        setImageLoading(true);
                                    }}
                                >
                                    <img
                                        src={getThumbnailImage(image)}
                                        alt={`${propertyData.title} ${index + 1}`}
                                        className="w-full h-full object-cover bg-gray-100"
                                        loading="lazy"
                                    />
                                    <div className={`absolute inset-0 ${selectedImage === index ? 'bg-amber-500/20' : 'bg-black/0 hover:bg-black/20'
                                        } transition-all duration-300`}></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Property Details */}
                <motion.div
                    className="container mx-auto px-4 sm:px-6 lg:px-8 py-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Title and Price */}
                            <div className="bg-linear-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg">
                                <motion.h1
                                    className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: 0.6 }}
                                >
                                    {propertyData.title}
                                </motion.h1>
                                <motion.p
                                    className="text-3xl font-bold text-amber-600 mb-4"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: 0.7 }}
                                >
                                    {formatPrice(propertyData.price)}
                                </motion.p>
                                <motion.p
                                    className="text-xl text-gray-600 mb-6 flex items-center"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: 0.8 }}
                                >
                                    <svg className="w-6 h-6 ml-3 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    {propertyData.location}
                                </motion.p>
                                {propertyData.description && (
                                    <motion.div
                                        className="mt-6"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: 0.9 }}
                                    >
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4">وصف العقار</h3>
                                        <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                                            {propertyData.description}
                                        </p>
                                    </motion.div>
                                )}
                            </div>

                            {/* Detailed Property Information */}
                            {detailedInfo.length > 0 && (
                                <motion.div
                                    className="bg-linear-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 1 }}
                                >
                                    <h2 className="text-3xl font-bold text-gray-900 mb-6">تفاصيل العقار</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {detailedInfo.map((detail, index) => (
                                            <motion.div
                                                key={index}
                                                className="flex items-center space-x-4 space-x-reverse p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                                                whileHover={{ scale: 1.02 }}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4, delay: 1.1 + index * 0.05 }}
                                            >
                                                <div className="text-2xl">{detail.icon}</div>
                                                <div className="flex-1">
                                                    <div className="text-sm text-gray-500">{detail.label}</div>
                                                    <div className="text-lg font-semibold text-gray-900">{detail.value}</div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Property Features */}
                            {propertyFeatures.length > 0 && (
                                <motion.div
                                    className="bg-linear-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 1.2 }}
                                >
                                    <h2 className="text-3xl font-bold text-gray-900 mb-6">مميزات العقار</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {propertyFeatures.map((feature, index) => (
                                            <motion.div
                                                key={index}
                                                className="flex items-center space-x-3 space-x-reverse p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
                                                whileHover={{ x: 5 }}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ duration: 0.4, delay: 1.3 + index * 0.05 }}
                                            >
                                                <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                                                <span className="text-gray-700 text-lg font-medium">{feature}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Sidebar - Property Info & Contact */}
                        <div className="space-y-6">
                            {/* Quick Summary Card */}
                            <motion.div
                                className="bg-linear-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-2xl"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 1.1 }}
                            >
                                <h3 className="text-2xl font-bold mb-4 text-white">ملخص العقار</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                                        <span className="text-gray-300">نوع العقار:</span>
                                        <span className="font-semibold text-white">
                                            {propertyTypeMap[propertyData.type] || propertyData.type || 'غير محدد'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                                        <span className="text-gray-300">الحالة:</span>
                                        <span className={`font-semibold ${propertyData.status === 'available' ? 'text-green-400' :
                                                propertyData.status === 'sold' ? 'text-red-400' : 'text-amber-400'
                                            }`}>
                                            {propertyStatusMap[propertyData.status] || propertyData.status || 'متاح'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-700">
                                        <span className="text-gray-300">السعر:</span>
                                        <span className="font-semibold text-amber-400">{formatPrice(propertyData.price)}</span>
                                    </div>
                                    {propertyData.created_at && (
                                        <div className="flex justify-between items-center py-2">
                                            <span className="text-gray-300">تاريخ الإضافة:</span>
                                            <span className="font-semibold text-white">
                                                {new Date(propertyData.created_at).toLocaleDateString('ar-SA')}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Contact Card */}
                            <motion.div
                                className="bg-linear-to-br from-amber-500 to-amber-600 text-white p-6 rounded-2xl shadow-2xl"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 1.3 }}
                            >
                                <h3 className="text-2xl font-bold mb-6 text-white">اتصل بنا</h3>
                                <div className="space-y-4">
                                    <motion.button
                                        className="w-full bg-white text-amber-600 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => window.open(`tel:${propertyData.phone || '+966123456789'}`)}
                                    >
                                        <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        📞 اتصل الآن
                                    </motion.button>
                                    <motion.button
                                        className="w-full bg-amber-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-amber-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-white flex items-center justify-center"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => window.open(`https://wa.me/${propertyData.whatsapp || '966123456789'}?text=مرحباً، أنا مهتم بالعقار: ${propertyData.title}`)}
                                    >
                                        <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                        💬 محادثة واتساب
                                    </motion.button>
                                </div>
                            </motion.div>

                            {/* Share Property */}
                            <motion.div
                                className="bg-linear-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-2xl"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 1.4 }}
                            >
                                <h3 className="text-xl font-bold mb-4 text-white">شارك العقار</h3>
                                <div className="flex space-x-3 space-x-reverse">
                                    <motion.button
                                        className="flex-1 bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300 text-sm"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        📱 واتساب
                                    </motion.button>
                                    <motion.button
                                        className="flex-1 bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transform hover:-translate-y-1 transition-all duration-300 text-sm"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        📧 بريد
                                    </motion.button>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* High Quality Image Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-7xl max-h-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute -top-16 left-1/2 transform -translate-x-1/2 text-white text-lg font-semibold bg-black/70 px-6 py-3 rounded-xl hover:bg-black/90 transition-colors flex items-center space-x-2 space-x-reverse"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                <span>إغلاق</span>
                            </button>

                            <div className="relative">
                                <img
                                    src={getHighQualityImage(propertyImages[selectedImage])}
                                    alt={propertyData.title}
                                    className="max-w-full max-h-[85vh] object-contain rounded-lg"
                                />

                                {/* Navigation Arrows */}
                                {propertyImages.length > 1 && (
                                    <>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedImage((prev) => (prev === 0 ? propertyImages.length - 1 : prev - 1));
                                            }}
                                            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedImage((prev) => (prev === propertyImages.length - 1 ? 0 : prev + 1));
                                            }}
                                            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                                        >
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </>
                                )}

                                {/* Image Counter */}
                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
                                    {selectedImage + 1} / {propertyImages.length}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AppLayout>
    </>
    );
}
