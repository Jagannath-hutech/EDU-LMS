import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { authAPI } from '../api';
import { useAuth } from '../contexts/AuthContext';
import { HiOutlineUser, HiOutlineMail, HiOutlineShieldCheck } from 'react-icons/hi';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await authAPI.me();
            setProfile(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    if (loading) return <div className="flex items-center justify-center h-96"><div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full"></div></div>;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div><h1 className="text-3xl font-bold text-white">Profile</h1><p className="text-indigo-300 mt-1">Your account information</p></div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 border border-white/10">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl text-white font-bold mb-4">
                        {profile?.name?.charAt(0) || 'U'}
                    </div>
                    <h2 className="text-2xl font-bold text-white">{profile?.name}</h2>
                    <span className="px-4 py-1 mt-2 rounded-full bg-indigo-500/20 text-indigo-300 text-sm capitalize">{profile?.role}</span>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                        <HiOutlineUser className="w-6 h-6 text-indigo-400" />
                        <div><p className="text-indigo-300 text-sm">Full Name</p><p className="text-white font-medium">{profile?.name}</p></div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                        <HiOutlineMail className="w-6 h-6 text-indigo-400" />
                        <div><p className="text-indigo-300 text-sm">Email Address</p><p className="text-white font-medium">{profile?.email}</p></div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl">
                        <HiOutlineShieldCheck className="w-6 h-6 text-indigo-400" />
                        <div><p className="text-indigo-300 text-sm">Role</p><p className="text-white font-medium capitalize">{profile?.role}</p></div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Profile;
