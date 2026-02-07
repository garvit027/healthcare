import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { Calendar, CheckCircle, Clock, Award, MapPin, User, ArrowLeft, Stethoscope, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [availableSlots, setAvailableSlots] = useState([]);
    const [bookedSlots, setBookedSlots] = useState([]);

    const timeSlots = [
        '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
    ];

    useEffect(() => {
        if (bookingDate) {
            const fetchAvailability = async () => {
                try {
                    const start = `${bookingDate}T00:00:00`;
                    const end = `${bookingDate}T23:59:59`;
                    const response = await api.get(`/appointments/doctor/${id}/availability`, {
                        params: { start, end }
                    });
                    const booked = response.data.map(app => app.startTime.substring(11, 16));
                    setBookedSlots(booked);
                } catch (error) {
                    console.error("Error fetching availability", error);
                }
            };
            fetchAvailability();
        }
    }, [bookingDate, id]);

    const handleBook = async (e) => {
        e.preventDefault();
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            toast.error('Please login to book an appointment');
            navigate('/login');
            return;
        }

        if (!bookingDate || !bookingTime) {
            toast.error('Please select both date and time');
            return;
        }

        const user = JSON.parse(userStr);
        const patientId = user.userId || user.id; // Handle both cases just in case

        const startTime = `${bookingDate}T${bookingTime}:00`;
        const endDate = new Date(new Date(startTime).getTime() + 60 * 60 * 1000).toISOString();

        try {
            await api.post('/appointments/book', {
                doctorId: doctor.id,
                patientId: patientId,
                startTime: startTime,
                endTime: endDate
            });
            toast.success('Appointment booked successfully!');
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Booking failed');
        }
    };

    if (loading) return <div className="text-center py-20 animate-pulse text-gray-500">Loading profile...</div>;
    if (!doctor) return <div className="text-center py-20 text-red-500">Doctor not found</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-primary transition-colors font-medium">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back to list
            </button>

            <div className="grid md:grid-cols-3 gap-8 items-start">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="md:col-span-2 space-y-8"
                >
                    {/* Doctor Info Card */}
                    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-blue-900/5 flex flex-col sm:flex-row gap-8 items-start relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8"></div>

                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-4xl font-bold text-primary shrink-0 shadow-inner">
                            {doctor.user.fullName.charAt(0)}
                        </div>
                        <div className="space-y-4 relative z-10">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900">{doctor.user.fullName}</h1>
                                <p className="text-xl text-primary font-medium flex items-center gap-2">
                                    <Stethoscope className="w-5 h-5" />
                                    {doctor.specialization}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                <div className="badge bg-amber-50 text-amber-700 px-3 py-1 rounded-full flex items-center gap-1 border border-amber-100">
                                    <Award className="w-3.5 h-3.5" />
                                    {doctor.experienceYears} Years Exp.
                                </div>
                                <div className="badge bg-red-50 text-red-700 px-3 py-1 rounded-full flex items-center gap-1 border border-red-100">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {doctor.city || 'New York'}
                                </div>
                                <div className="badge bg-blue-50 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1 border border-blue-100">
                                    <User className="w-3.5 h-3.5" />
                                    Highly Rated
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative">
                        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-primary" />
                            About Doctor
                        </h3>
                        <p className="text-slate-600 leading-relaxed text-lg text-justify">
                            {doctor.bio || `Dr. ${doctor.user.fullName} is a highly skilled ${doctor.specialization} with over ${doctor.experienceYears} years of experience. They are known for their patient-centric approach and expertise in treating complex cases.`}
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="md:col-span-1"
                >
                    <div className="bg-white rounded-3xl p-6 shadow-2xl shadow-blue-900/10 border border-gray-100 sticky top-24">
                        <div className="flex justify-between items-end mb-6 pb-6 border-b border-gray-100">
                            <span className="text-gray-500 font-medium text-sm uppercase tracking-wider">Consultation Fee</span>
                            <span className="text-3xl font-bold text-slate-900 text-primary">${doctor.consultationFee}</span>
                        </div>

                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" />
                            Select Appointment
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Date</label>
                                <input
                                    type="date"
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full bg-gray-50 border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-gray-700"
                                    value={bookingDate}
                                    onChange={(e) => {
                                        setBookingDate(e.target.value);
                                        setBookingTime('');
                                    }}
                                />
                            </div>

                            {bookingDate && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">Available Slots</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {timeSlots.map(time => {
                                            const isBooked = bookedSlots.includes(time);
                                            const isSelected = bookingTime === time;
                                            return (
                                                <button
                                                    key={time}
                                                    disabled={isBooked}
                                                    onClick={() => setBookingTime(time)}
                                                    className={`py-2 px-1 rounded-lg text-sm font-semibold transition-all duration-200 ${isBooked
                                                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed decoration-slice'
                                                        : isSelected
                                                            ? 'bg-primary text-white shadow-lg shadow-blue-500/30 scale-105'
                                                            : 'bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                                                        }`}
                                                >
                                                    {time}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}

                            <button
                                onClick={handleBook}
                                disabled={!bookingDate || !bookingTime}
                                className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg mt-4 ${!bookingDate || !bookingTime
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-primary text-white hover:bg-blue-700 shadow-blue-500/30 hover:shadow-blue-500/50 active:scale-95'
                                    }`}
                            >
                                Book Appointment
                            </button>
                            {bookingTime && (
                                <p className="text-center text-xs text-primary font-medium mt-2 bg-blue-50 py-2 rounded-lg">
                                    Selected: {bookingDate} at {bookingTime}
                                </p>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default DoctorProfile;
