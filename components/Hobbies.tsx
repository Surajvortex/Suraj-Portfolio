import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Tv, Activity, Gamepad2, TrendingUp, Star, Zap, Trophy, ArrowUpRight, BarChart3, PieChart, Activity as ActivityIcon, MonitorPlay, Crosshair, Crown, Sparkles, Utensils, Film, ArrowLeft } from 'lucide-react';
import { HOBBIES } from '../constants';

const HobbyCard: React.FC<{ hobby: typeof HOBBIES[0]; index: number; className?: string }> = ({ hobby, index, className = "" }) => {
    const [isHovered, setIsHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const getIcon = (iconName: string) => {
        const iconClasses = "w-5 h-5 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]";
        switch (iconName) {
            case 'book': return <BookOpen className={iconClasses} />;
            case 'tv': return <Tv className={iconClasses} />;
            case 'activity': return <Activity className={iconClasses} />;
            case 'gamepad': return <Gamepad2 className={iconClasses} />;
            case 'utensils': return <Utensils className={iconClasses} />;
            case 'film': return <Film className={iconClasses} />;
            default: return <Star className={iconClasses} />;
        }
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Spotlight Calculation
        cardRef.current.style.setProperty('--mouse-x', `${x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${y}px`);

        // 3D Tilt Calculation
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg rotation
        const rotateY = ((x - centerX) / centerX) * 5;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        if (cardRef.current) {
            cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        }
    };

    return (
        <div
            ref={cardRef}
            className={`relative group h-80 rounded-2xl bg-dash-card border border-white/10 hover:border-dash-gold/60 transition-all duration-200 ease-out ${className} shadow-[0_0_20px_-10px_rgba(0,0,0,0.5)] overflow-hidden`}
            style={{
                animationDelay: `${index * 100}ms`,
                transformStyle: 'preserve-3d'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
        >
            {/* Full Size Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={hobby.image}
                    alt={hobby.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-10" />
            </div>

            {/* Holographic Spotlight Gradient Overlay */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-soft-light z-20"
                style={{
                    background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.4), rgba(255, 0, 255, 0.2), transparent 40%)'
                }}
            />

            {/* Cyber Corner Lines */}
            <div className="absolute top-0 left-0 w-8 h-8 pointer-events-none z-30">
                <div className="absolute top-4 left-4 w-2 h-0.5 bg-white/50 group-hover:bg-dash-gold group-hover:w-8 transition-all duration-300 shadow-[0_0_10px_#D4AF37]" />
                <div className="absolute top-4 left-4 w-0.5 h-2 bg-white/50 group-hover:bg-dash-gold group-hover:h-8 transition-all duration-300 shadow-[0_0_10px_#D4AF37]" />
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none z-30">
                <div className="absolute bottom-4 right-4 w-2 h-0.5 bg-white/50 group-hover:bg-dash-gold group-hover:w-8 transition-all duration-300 shadow-[0_0_10px_#D4AF37]" />
                <div className="absolute bottom-4 right-4 w-0.5 h-2 bg-white/50 group-hover:bg-dash-gold group-hover:h-8 transition-all duration-300 shadow-[0_0_10px_#D4AF37]" />
            </div>

            {/* Inner Content - Overlay */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end z-20 transform translate-z-10">
                {/* Header/Title Area */}
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">
                        <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-md border border-white/10">
                            {getIcon(hobby.icon)}
                        </div>
                        <span className="text-[10px] uppercase text-dash-gold font-bold tracking-widest">
                            {hobby.stats.label}
                        </span>
                    </div>

                    <h3 className="text-3xl font-black text-white mb-1 drop-shadow-lg tracking-tighter group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-dash-gold group-hover:to-white transition-all duration-300">
                        {hobby.title}
                    </h3>

                    <div className="h-0.5 w-12 bg-dash-gold rounded-full mb-0 opacity-60 group-hover:w-full transition-all duration-500 delay-75" />
                </div>

                {/* Floating Y2K Decors */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 group-hover:border-dash-gold/50 transition-colors">
                    <Sparkles className="w-4 h-4 text-white/70 group-hover:text-dash-gold group-hover:animate-spin-slow" />
                </div>
            </div>
        </div>
    );
};

const Hobbies: React.FC = () => {
    return (
        <section className="min-h-screen bg-[#09090b] text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 font-sans selection:bg-purple-500/30 relative overflow-hidden">
            {/* Back Button */}
            <Link to="/" className="fixed top-6 left-6 z-50 p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-dash-gold/50 transition-all duration-300 group">
                <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </Link>
            {/* Background Marquee */}
            <div className="fixed top-20 left-0 w-full opacity-[0.03] pointer-events-none whitespace-nowrap overflow-hidden select-none z-0">
                <div className="animate-marquee inline-block text-[15rem] font-black italic tracking-tighter text-white">
                    GAMING  CODING  DESIGN  VIBING  CREATING  GAMING  CODING  DESIGN
                </div>
            </div>

            {/* Background Video */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-black/60 z-10" /> {/* Overlay to darken video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
                >
                    <source src="/assets/hobbie/bg-vid.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Ambient Noise (Optional - keeping generic noise for texture if needed, or removing if video is enough) */}
            <div className="fixed inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-dash-gold/10 rounded-full blur-[120px] animate-pulse-slow" />
            </div>

            <div className="max-w-8xl mx-auto relative z-10">

                {/* Intro Video */}
                <div className="w-full max-w-4xl mx-auto h-48 md:h-72 rounded-3xl overflow-hidden relative mb-12 border border-white/10 shadow-2xl group">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    >
                        <source src="/assets/hobbie/introvid.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-20 pointer-events-none" />
                </div>

                {/* Header (Centered) */}
                <div className="flex flex-col items-center justify-center mb-20 gap-4 text-center">
                    <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center gap-2 backdrop-blur-sm mb-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                        </span>
                        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-[0.2em]">Gen-Z Mode</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none">
                        MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-dash-gold via-purple-300 to-dash-gold animate-shimmer bg-[length:200%_auto] drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">ZONE</span>
                    </h1>

                    <p className="text-dash-muted text-xl max-w-xl font-light">
                        Curated chaos and creative pursuits. Welcome to the dashboard.
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {HOBBIES.map((hobby, index) => (
                            <HobbyCard
                                key={hobby.title}
                                hobby={hobby}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section >
    );
};


export default Hobbies;
