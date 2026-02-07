import { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar, Clock, User as UserIcon, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAppointments = async () => {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                navigate('/login');
                return;
            }
            const user = JSON.parse(userStr);

            try {
                const endpoint = user.role === 'DOCTOR'
                    ? `/appointments/doctor/${user.userId || user.id}`
                    : `/appointments/patient/${user.userId || user.id}`;

                const response = await api.get(endpoint);
                setAppointments(response.data);
            } catch (error) {
                console.error("Error fetching appointments", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, [navigate]);

    const handleCancel = async (id) => {
        try {
            await api.post(`/appointments/cancel/${id}`);
            setAppointments(appointments.map(app =>
                app.id === id ? { ...app, status: 'CANCELLED' } : app
            ));
        } catch (error) {
            console.error("Error cancelling", error);
        }
    };

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const isDoctor = user?.role === 'DOCTOR';

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <header className="flex justify-between items-end border-b border-gray-200 pb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">{isDoctor ? 'Doctor Dashboard' : 'My Appointments'}</h1>
                    <p className="text-gray-500 mt-2">{isDoctor ? 'Manage your upcoming schedule.' : 'Manage your upcoming visits and history.'}</p>
                </div>
            </header>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid gap-6"
            >
                {loading ? (
                    <div className="text-center py-20 text-gray-400">Loading your schedule...</div>
                ) : appointments.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <Calendar className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No appointments yet</h3>
                        <p className="text-gray-500 mb-6">{isDoctor ? 'Your schedule is currently clear.' : 'Find a specialist and book your first visit today.'}</p>
                        {!isDoctor && <button onClick={() => navigate('/doctors')} className="btn-primary">Find Doctors</button>}
                    </div>
                ) : (
                    appointments.map(apt => (
                        <div
                            key={apt.id}
                            className={`bg-white p-6 rounded-2xl border transition-all ${apt.status === 'CANCELLED' ? 'border-gray-100 opacity-60' : 'border-gray-200 shadow-sm hover:shadow-md'}`}
                        >
                            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex items-center gap-6 w-full md:w-auto">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${apt.status === 'BOOKED' ? 'bg-blue-50 text-primary' : 'bg-gray-100 text-gray-400'}`}>
                                        <Calendar className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">
                                            {isDoctor ? `Patient: ${apt.patient.fullName}` : `Dr. ${apt.doctor.user.fullName}`}
                                        </h3>
                                        <p className="text-gray-500 text-sm">{isDoctor ? 'General Checkup' : apt.doctor.specialization}</p>
                                        <div className="flex gap-4 mt-2 text-sm font-medium text-slate-600">
                                            <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded"><Clock className="w-4 h-4 text-gray-400" /> {new Date(apt.startTime).toLocaleDateString()}</span>
                                            <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded"><Clock className="w-4 h-4 text-gray-400" /> {new Date(apt.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${apt.status === 'BOOKED' ? 'bg-green-50 text-green-700 border-green-100' :
                                        apt.status === 'CANCELLED' ? 'bg-red-50 text-red-700 border-red-100' :
                                            'bg-gray-50 text-gray-700 border-gray-100'
                                        }`}>
                                        {apt.status}
                                    </span>
                                    {apt.status === 'BOOKED' && !isDoctor && (
                                        <button
                                            onClick={() => handleCancel(apt.id)}
                                            className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-transparent hover:border-red-100"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </motion.div>
        </div>
    );
};

export default Dashboard;
