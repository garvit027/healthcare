import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Search, MapPin, Star, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorList = () => {
    const [doctors, setDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await api.get('/doctors');
                setDoctors(response.data);
            } catch (error) {
                console.error("Error fetching doctors", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const filteredDoctors = doctors.filter(doc =>
        doc.user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-12">
            {/* Header & Search */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-12 text-center relative overflow-hidden shadow-xl">
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h1 className="text-4xl font-bold tracking-tight">Find Your Specialist</h1>
                    <p className="text-blue-100 text-lg">Browse specific areas of expertise and book instantly.</p>

                    <div className="relative max-w-lg mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                        <input
                            type="text"
                            placeholder="Search doctors, specializations..."
                            className="w-full pl-12 pr-6 py-4 rounded-2xl text-gray-900 shadow-lg focus:ring-4 focus:ring-blue-500/30 outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Decorative Circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-gray-400 animate-pulse">Loading best doctors for you...</div>
            ) : (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {filteredDoctors.map(doctor => (
                        <motion.div
                            key={doctor.id}
                            variants={item}
                            className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-primary text-2xl font-bold shadow-inner">
                                        {doctor.user.fullName.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800 leading-tight">{doctor.user.fullName}</h3>
                                        <p className="text-primary font-medium text-sm flex items-center gap-1 mt-1">
                                            <Activity className="w-3 h-3" /> {doctor.specialization}
                                        </p>
                                    </div>
                                </div>
                                <div className="bg-amber-50 text-amber-600 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-current" /> 4.9
                                </div>
                            </div>

                            <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed h-10">
                                {doctor.bio || "Dedicated specialist committed to providing top-tier medical care."}
                            </p>

                            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                <div className="text-xs font-medium text-gray-400 flex flex-col">
                                    <span>Experience</span>
                                    <span className="text-slate-700 text-sm">{doctor.experienceYears} Years</span>
                                </div>
                                <div className="text-xs font-medium text-gray-400 flex flex-col text-right">
                                    <span>Consultation</span>
                                    <span className="text-slate-700 text-sm">${doctor.consultationFee}</span>
                                </div>
                            </div>

                            <Link
                                to={`/doctors/${doctor.id}`}
                                className="mt-6 block w-full bg-slate-900 text-white text-center py-3 rounded-xl font-semibold hover:bg-primary transition-colors shadow-lg shadow-gray-200"
                            >
                                View Profile
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default DoctorList;
