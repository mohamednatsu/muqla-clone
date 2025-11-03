// Components/Properties.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Properties({ properties, filters: initialFilters = null }) {
    const { url } = usePage();

    // State for filters and sorting
    const [filters, setFilters] = useState({
        type: 'all',
        priceRange: [0, 10000000],
        bedrooms: 'all',
        area: 'all',
        status: 'all'
    });

    const [sortBy, setSortBy] = useState('newest');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredProperties, setFilteredProperties] = useState(properties);
    const [loading, setLoading] = useState(false);

    // Filter properties based on criteria
    useEffect(() => {
        setLoading(true);

        const filtered = properties.filter(property => {
            // Search filter
            const matchesSearch = searchQuery === '' ||
                property.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                property.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                property.description?.toLowerCase().includes(searchQuery.toLowerCase());

            // Type filter
            const matchesType = filters.type === 'all' || property.type === filters.type;

            // Price filter
            const propertyPrice = parseInt(property.price?.replace(/[^0-9]/g, '') || 0);
            const matchesPrice = propertyPrice >= filters.priceRange[0] && propertyPrice <= filters.priceRange[1];

            // Bedrooms filter
            const matchesBedrooms = filters.bedrooms === 'all' ||
                (filters.bedrooms === '4+' ? property.bedrooms >= 4 : property.bedrooms == filters.bedrooms);

            // Status filter
            const matchesStatus = filters.status === 'all' || property.status === filters.status;

            return matchesSearch && matchesType && matchesPrice && matchesBedrooms && matchesStatus;
        });

        // Sort properties
        const sorted = [...filtered].sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return (parseInt(a.price?.replace(/[^0-9]/g, '') || 0) - (parseInt(b.price?.replace(/[^0-9]/g, '') || 0)))
                case 'price-high':
                    return (parseInt(b.price?.replace(/[^0-9]/g, '') || 0) - (parseInt(a.price?.replace(/[^0-9]/g, '') || 0)))
                case 'newest':
                    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
                case 'oldest':
                    return new Date(a.created_at || 0) - new Date(b.created_at || 0);
                case 'area':
                    return (parseInt(b.area?.replace(/[^0-9]/g, '') || 0) - (parseInt(a.area?.replace(/[^0-9]/g, '') || 0)))
                default:
                    return 0;
            }
        });

        // Simulate loading delay for better UX
        setTimeout(() => {
            setFilteredProperties(sorted);
            setLoading(false);
        }, 300);
    }, [properties, filters, sortBy, searchQuery]);

    const propertyTypes = [
        { value: 'all', label: 'جميع الأنواع', icon: '🏠' },
        { value: 'villa', label: 'فيلا', icon: '🏡' },
        { value: 'apartment', label: 'شقة', icon: '🏢' },
        { value: 'land', label: 'أرض', icon: '📍' },
        { value: 'commercial', label: 'تجاري', icon: '🏪' },
        { value: 'palace', label: 'قصر', icon: '👑' }
    ];

    const bedroomOptions = [
        { value: 'all', label: 'جميع الغرف' },
        { value: '1', label: '1 غرفة' },
        { value: '2', label: '2 غرف' },
        { value: '3', label: '3 غرف' },
        { value: '4+', label: '4+ غرف' }
    ];

    const sortOptions = [
        { value: 'newest', label: 'الأحدث' },
        { value: 'oldest', label: 'الأقدم' },
        { value: 'price-low', label: 'السعر: من الأقل' },
        { value: 'price-high', label: 'السعر: من الأعلى' },
        { value: 'area', label: 'المساحة' }
    ];

    const statusOptions = [
        { value: 'all', label: 'جميع الحالات' },
        { value: 'available', label: 'متاح', color: 'text-green-600' },
        { value: 'sold', label: 'تم البيع', color: 'text-red-600' },
        { value: 'reserved', label: 'محجوز', color: 'text-amber-600' }
    ];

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
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const formatPrice = (price) => {
        if (!price) return '0 ريال';
        const priceNumber = typeof price === 'string' ? parseInt(price.replace(/[^0-9]/g, '')) : price;
        return new Intl.NumberFormat('ar-SA').format(priceNumber) + ' ريال';
    };

    const getPropertyTypeIcon = (type) => {
        const typeMap = {
            villa: '🏡',
            apartment: '🏢',
            land: '📍',
            commercial: '🏪',
            palace: '👑'
        };
        return typeMap[type] || '🏠';
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            available: { text: 'متاح', color: 'bg-green-500' },
            sold: { text: 'تم البيع', color: 'bg-red-500' },
            reserved: { text: 'محجوز', color: 'bg-amber-500' },
            featured: { text: 'مميز', color: 'bg-blue-500' }
        };

        const statusInfo = statusMap[status] || { text: status, color: 'bg-gray-500' };

        return (
            <span className={`${statusInfo.color} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                {statusInfo.text}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="العقارات | مقلة" />

            {/* Filters and Search Section */}
            <motion.section
                className="bg-white shadow-lg sticky top-0 z-40"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    {/* Search Bar */}
                    <div className="mb-6">
                        <div className="relative max-w-2xl mx-auto">
                            <input
                                type="text"
                                placeholder="ابحث عن عقار، موقع، أو وصف..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-6 py-4 pr-12 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 text-lg"
                            />
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Quick Filters */}
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                        {/* Property Type Filters */}
                        <div className="flex flex-wrap gap-2">
                            {propertyTypes.map((type) => (
                                <motion.button
                                    key={type.value}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setFilters(prev => ({ ...prev, type: type.value }))}
                                    className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                                        filters.type === type.value
                                            ? 'bg-amber-500 text-white shadow-lg'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    <span>{type.icon}</span>
                                    <span>{type.label}</span>
                                </motion.button>
                            ))}
                        </div>

                        {/* View Mode and Sort */}
                        <div className="flex items-center gap-4">
                            {/* View Mode Toggle */}
                            <div className="flex bg-gray-100 rounded-xl p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-lg transition-all duration-300 ${
                                        viewMode === 'grid' ? 'bg-white shadow-md text-amber-600' : 'text-gray-500'
                                    }`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-lg transition-all duration-300 ${
                                        viewMode === 'list' ? 'bg-white shadow-md text-amber-600' : 'text-gray-500'
                                    }`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>

                            {/* Sort Dropdown */}
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-gray-100 border-0 rounded-xl px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all duration-300"
                            >
                                {sortOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Advanced Filters */}
                    <motion.div
                        className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Bedrooms Filter */}
                        <select
                            value={filters.bedrooms}
                            onChange={(e) => setFilters(prev => ({ ...prev, bedrooms: e.target.value }))}
                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                        >
                            {bedroomOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        {/* Status Filter */}
                        <select
                            value={filters.status}
                            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                            className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300"
                        >
                            {statusOptions.map(option => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        {/* Price Range */}
                        <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
                            <div className="text-sm text-gray-600 mb-1">نطاق السعر</div>
                            <div className="text-amber-600 font-semibold">
                                {formatPrice(filters.priceRange[0])} - {formatPrice(filters.priceRange[1])}
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-center">
                            <div className="text-sm text-amber-800">عدد النتائج</div>
                            <div className="text-amber-600 font-bold text-lg">{filteredProperties.length} عقار</div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>

            {/* Properties Grid/List */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Loading State */}
                <AnimatePresence>
                    {loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex justify-center items-center py-20"
                        >
                            <div className="text-center">
                                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600 mx-auto mb-4"></div>
                                <p className="text-gray-600">جاري تحميل العقارات...</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* No Results State */}
                <AnimatePresence>
                    {!loading && filteredProperties.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="text-center py-20"
                        >
                            <div className="text-6xl mb-4">🏠</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد عقارات</h3>
                            <p className="text-gray-600 mb-6">لم نعثر على عقارات تطابق معايير البحث الخاصة بك.</p>
                            <button
                                onClick={() => {
                                    setFilters({
                                        type: 'all',
                                        priceRange: [0, 10000000],
                                        bedrooms: 'all',
                                        area: 'all',
                                        status: 'all'
                                    });
                                    setSearchQuery('');
                                }}
                                className="bg-amber-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-amber-600 transition-colors duration-300"
                            >
                                عرض جميع العقارات
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Properties Grid/List View */}
                {!loading && filteredProperties.length > 0 && (
                    <motion.div
                        className={viewMode === 'grid'
                            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                            : "space-y-6"
                        }
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        key={viewMode + filteredProperties.length}
                    >
                        {filteredProperties.map((property) => (
                            <PropertyCard
                                key={property.id}
                                property={property}
                                viewMode={viewMode}
                                formatPrice={formatPrice}
                                getPropertyTypeIcon={getPropertyTypeIcon}
                                getStatusBadge={getStatusBadge}
                            />
                        ))}
                    </motion.div>
                )}

                {/* Load More Button (for pagination) */}
                {filteredProperties.length > 0 && (
                    <motion.div
                        className="text-center mt-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <button className="bg-white text-amber-600 border-2 border-amber-600 px-8 py-4 rounded-xl font-semibold hover:bg-amber-600 hover:text-white transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
                            تحميل المزيد من العقارات
                        </button>
                    </motion.div>
                )}
            </section>
        </div>
    );
}

// Separate Property Card Component for better organization
const PropertyCard = ({ property, viewMode, formatPrice, getPropertyTypeIcon, getStatusBadge }) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    if (viewMode === 'list') {
        return (
            <motion.div
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 group overflow-hidden"
            >
                <div className="flex flex-col lg:flex-row">
                    {/* Image Section */}
                    <div className="lg:w-1/3 relative overflow-hidden">
                        <motion.img
                            src={`/storage/${property.image}`}
                            alt={property.title}
                            className="w-full h-64 lg:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                        />
                        <div className="absolute top-4 right-4 flex flex-col space-y-2">
                            {getStatusBadge(property.status)}
                            {property.featured && (
                                <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                                    مميز
                                </span>
                            )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:w-2/3 p-6">
                        <div className="flex flex-col h-full">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300 mb-2">
                                        {property.title}
                                    </h3>
                                    <p className="text-gray-600 flex items-center">
                                        <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        {property.location}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <div className="text-3xl font-bold text-amber-600 mb-2">
                                        {formatPrice(property.price)}
                                    </div>
                                    <div className="flex items-center space-x-2 space-x-reverse text-gray-500">
                                        <span>{getPropertyTypeIcon(property.type)}</span>
                                        <span className="text-sm">{property.type === 'villa' ? 'فيلا' : property.type === 'apartment' ? 'شقة' : property.type}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            {property.description && (
                                <p className="text-gray-600 mb-6 line-clamp-2 flex-grow">
                                    {property.description}
                                </p>
                            )}

                            {/* Features */}
                            <div className="grid grid-cols-4 gap-4 mb-6 text-center">
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-gray-500 text-sm">المساحة</div>
                                    <div className="font-semibold text-gray-900">{property.area}</div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-gray-500 text-sm">الغرف</div>
                                    <div className="font-semibold text-gray-900">{property.bedrooms}</div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-gray-500 text-sm">الحمامات</div>
                                    <div className="font-semibold text-gray-900">{property.bathrooms}</div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                    <div className="text-gray-500 text-sm">الطوابق</div>
                                    <div className="font-semibold text-gray-900">{property.floors || 1}</div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <Link
                                href={`/properties/${property.id}`}
                                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                            >
                                عرض التفاصيل
                                <svg className="mr-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // Grid View
    return (
        <motion.div
            variants={cardVariants}
            className="bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 group"
        >
            <div className="relative overflow-hidden">
                <motion.img
                    src={`/storage/${property.image}`}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                />
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                    {getStatusBadge(property.status)}
                    {property.featured && (
                        <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                            مميز
                        </span>
                    )}
                </div>
                <div className="absolute top-4 left-4 flex items-center space-x-2 space-x-reverse bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    <span>{getPropertyTypeIcon(property.type)}</span>
                    <span>{property.type === 'villa' ? 'فيلا' : property.type === 'apartment' ? 'شقة' : property.type}</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300 line-clamp-1 flex-1">
                        {property.title}
                    </h3>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-sm whitespace-nowrap">
                        {property.area}
                    </span>
                </div>

                <p className="text-gray-600 mb-4 flex items-center">
                    <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {property.location}
                </p>

                <div className="flex justify-between items-center mb-4">
                    <span className="text-2xl font-bold text-amber-600">{formatPrice(property.price)}</span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                    <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-500 text-xs">الغرف</div>
                        <div className="font-semibold text-gray-900">{property.bedrooms}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-500 text-xs">الحمامات</div>
                        <div className="font-semibold text-gray-900">{property.bathrooms}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-2">
                        <div className="text-gray-500 text-xs">المساحة</div>
                        <div className="font-semibold text-gray-900">{property.area}</div>
                    </div>
                </div>

                <Link
                    href={`/properties/${property.id}`}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-amber-700 transform hover:-translate-y-0.5 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                >
                    عرض التفاصيل
                    <svg className="mr-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                </Link>
            </div>
        </motion.div>
    );
};
