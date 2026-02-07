import { useState, useEffect } from 'react';
import { Search, Calendar, ShieldCheck, Star, Activity, Users, Quote } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';

const Home = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [featuredDoctors, setFeaturedDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await api.get('/doctors');
                setFeaturedDoctors(response.data.slice(0, 3));
            } catch (error) {
                console.error("Error fetching featured doctors", error);
            }
        };
        fetchDoctors();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/doctors?search=${searchTerm}`);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative pt-16 pb-24 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-100/40 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/4"></div>
                </div>

                <div className="max-w-5xl mx-auto text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-sm font-medium text-gray-600 mb-8 shadow-sm"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Trusted by 10,000+ patients
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-6xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8 tracking-tight"
                    >
                        Your Health, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Simplified & Secured.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        Book appointments with top-rated specialists in seconds. No waiting rooms, just world-class care at your fingertips.
                    </motion.p>

                    {/* Search Bar */}
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        onSubmit={handleSearch}
                        className="max-w-2xl mx-auto relative mb-12"
                    >
                        <div className="bg-white p-2 rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 flex items-center">
                            <Search className="w-6 h-6 text-gray-400 ml-4" />
                            <input
                                type="text"
                                placeholder="Search doctors, specializations, or symptoms..."
                                className="w-full px-4 py-3 outline-none text-gray-700 placeholder-gray-400"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
                                Search
                            </button>
                        </div>
                    </motion.form>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="grid grid-cols-3 gap-8 border-t border-gray-200 pt-10 max-w-3xl mx-auto"
                    >
                        {[
                            { label: "Verified Doctors", value: "500+" },
                            { label: "Successful Visits", value: "50k+" },
                            { label: "Patient Rating", value: "4.9/5" },
                        ].map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                                <div className="text-gray-500 text-sm font-medium mt-1 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Featured Doctors */}
            <section className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900">Top Rated Specialists</h2>
                        <p className="text-gray-500 mt-2">Book with the most trusted doctors in your area.</p>
                    </div>
                    <Link to="/doctors" className="text-primary font-semibold hover:underline">View All</Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {featuredDoctors.map((doctor, idx) => (
                        <motion.div
                            key={doctor.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center text-2xl font-bold text-primary">
                                    {doctor.user.fullName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{doctor.user.fullName}</h3>
                                    <p className="text-sm text-gray-500">{doctor.specialization}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-amber-500 font-medium mb-4">
                                <Star className="w-4 h-4 fill-current" />
                                <span>4.9 (120 reviews)</span>
                            </div>
                            <Link to={`/doctors/${doctor.id}`} className="block w-full py-2 rounded-lg border border-gray-200 text-center font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all">
                                View Profile
                            </Link>
                        </motion.div>
                    ))}
                    {featuredDoctors.length === 0 && (
                        [1, 2, 3].map((_, idx) => (
                            <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 h-48 animate-pulse"></div>
                        ))
                    )}
                </div>
            </section>

            {/* Features */}
            <section className="bg-slate-50 py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose HealthBook?</h2>
                        <p className="text-gray-600">We replace the hassle of traditional appointment booking with a seamless, digital experience.</p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: Calendar, title: "Instant Booking", desc: "Real-time calendar sync ensures you get the slot you want, instantly." },
                            { icon: ShieldCheck, title: "Secure & Private", desc: "HIPAA-compliant data protection keeps your medical records safe." },
                            { icon: Activity, title: "24/7 Support", desc: "Our care team is always available to assist with your appointments." },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="p-8 rounded-3xl bg-white shadow-sm hover:shadow-md transition-all duration-300"
                            >
                                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-primary mb-6">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="container mx-auto px-6 pb-12">
                <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">What Our Patients Say</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {[
                        { text: "I found a cardiologist in minutes. The booking process was so smooth!", author: "Sarah Johnson" },
                        { text: "Finally, a healthcare app that actually works. The design is beautiful.", author: "Michael Chen" }
                    ].map((t, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
                            <Quote className="w-8 h-8 text-blue-100 absolute top-6 right-6" />
                            <p className="text-lg text-slate-700 italic mb-6">"{t.text}"</p>
                            <div className="font-bold text-slate-900">- {t.author}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6">
                <div className="bg-primary rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-900/20">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-4xl font-bold text-white mb-6">Ready to prioritize your health?</h2>
                        <p className="text-blue-100 text-lg mb-8">Join thousands of users who have simplified their healthcare experience.</p>
                        <Link to="/signup" className="inline-block bg-white text-primary font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                            Get Started Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
