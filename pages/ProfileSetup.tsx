
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { Camera, MapPin, Calendar, Type, Users, ArrowRight, ArrowLeft } from 'lucide-react';

interface ProfileSetupProps {
  user: User;
  onComplete: (user: User) => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ user, onComplete }) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    profilePhoto: '',
    coverImage: '',
    address: '',
    gender: '',
    dob: '',
    bio: ''
  });

  const handleComplete = () => {
    onComplete({
      ...user,
      ...profile,
      isLoggedIn: true
    });
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white pb-10 relative">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="absolute top-6 left-6 z-20 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-700 active:scale-90 transition-all shadow-sm border border-slate-100"
      >
        <ArrowLeft size={24} />
      </button>

      <div className="pt-20 px-8 pb-6 space-y-2">
        <h1 className="text-3xl font-serif font-bold text-slate-800">Complete Profile</h1>
        <p className="text-slate-400 text-sm font-medium">Step 2: Let's personalize your experience.</p>
      </div>

      <div className="relative px-6 animate-in slide-in-from-bottom duration-500">
        {/* Cover Image */}
        <div className="relative aspect-[16/9] w-full bg-slate-50 rounded-[32px] overflow-hidden border border-slate-100 shadow-sm group cursor-pointer">
          {profile.coverImage ? (
             <img src={profile.coverImage} className="w-full h-full object-cover" alt="Cover" />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 space-y-2 bg-slate-50/50">
              <Camera size={32} strokeWidth={1.5} />
              <span className="text-[10px] font-bold tracking-widest uppercase">Upload Cover</span>
            </div>
          )}
          <input 
            type="file" 
            accept="image/*"
            className="absolute inset-0 opacity-0 cursor-pointer" 
            onChange={(e) => {
              if (e.target.files?.[0]) {
                const url = URL.createObjectURL(e.target.files[0]);
                setProfile({ ...profile, coverImage: url });
              }
            }}
          />
        </div>

        {/* Profile Image */}
        <div className="absolute -bottom-10 left-12">
          <div className="w-24 h-24 bg-white rounded-full p-1.5 shadow-xl shadow-slate-100">
            <div className="w-full h-full bg-slate-50 rounded-full overflow-hidden border border-slate-100 relative group cursor-pointer flex items-center justify-center">
              {profile.profilePhoto ? (
                 <img src={profile.profilePhoto} className="w-full h-full object-cover" alt="Profile" />
              ) : (
                <div className="text-slate-300">
                  <Camera size={24} strokeWidth={1.5} />
                </div>
              )}
              <input 
                type="file" 
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    const url = URL.createObjectURL(e.target.files[0]);
                    setProfile({ ...profile, profilePhoto: url });
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 px-6 space-y-5 animate-in slide-in-from-bottom duration-700 delay-100">
        <div className="relative group">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-400 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Address"
              className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-200 transition-all placeholder:text-slate-300"
              value={profile.address}
              onChange={(e) => setProfile({...profile, address: e.target.value})}
            />
        </div>

        <div className="flex space-x-4">
          <div className="relative flex-1 group">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-400 transition-colors" size={18} />
            <select 
              className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-8 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-200 transition-all appearance-none cursor-pointer"
              value={profile.gender}
              onChange={(e) => setProfile({...profile, gender: e.target.value})}
            >
              <option value="" disabled>Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="relative flex-1 group">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-400 transition-colors" size={18} />
            <input 
              type="date" 
              className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-200 transition-all placeholder:text-slate-300"
              value={profile.dob}
              onChange={(e) => setProfile({...profile, dob: e.target.value})}
            />
          </div>
        </div>

        <div className="relative group">
          <Type className="absolute left-4 top-5 text-slate-400 group-focus-within:text-sky-400 transition-colors" size={18} />
          <textarea 
            placeholder="Add Bio (Short & Sweet)"
            rows={3}
            className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-200 transition-all resize-none placeholder:text-slate-300"
            value={profile.bio}
            onChange={(e) => setProfile({...profile, bio: e.target.value})}
          ></textarea>
        </div>

        <button 
          onClick={handleComplete}
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold tracking-[3px] text-xs shadow-xl shadow-slate-200 transition-all active:scale-95 flex items-center justify-center space-x-2 mt-4 hover:bg-black"
        >
          <span>CONTINUE</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProfileSetup;
