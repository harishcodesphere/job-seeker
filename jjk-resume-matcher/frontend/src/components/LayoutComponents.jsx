import { useRef, useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';

export const Navbar = () => (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-5 bg-deep-bg/50 backdrop-blur-md border-b border-white/5">
        <div className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-purple-600">
            NEXUS AI
        </div>
        <div className="flex gap-6 text-sm font-semibold text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Platform</a>
            <a href="#" className="hover:text-white transition-colors">Solutions</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
            <div className="w-px h-5 bg-white/10 mx-2"></div>
            <a href="#" className="text-neon-blue hover:text-white transition-colors">Login</a>
        </div>
    </nav>
);

export const HeroSection = ({ onStart }) => {
    useEffect(() => {
        anime({
            targets: '.hero-text',
            translateY: [50, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 1200,
            easing: 'easeOutExpo'
        });
    }, []);

    return (
        <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
            {/* Background Particles (Mock) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]"></div>
            </div>

            <h1 className="hero-text text-7xl font-black text-center mb-6 z-10 leading-tight">
                Career Intelligence <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-purple-500">
                    Reimagined
                </span>.
            </h1>
            <p className="hero-text text-xl text-gray-400 mb-12 max-w-2xl text-center z-10">
                The world's most advanced AI agent for resume optimization, job matching, and career strategy.
            </p>
            <button
                onClick={onStart}
                className="hero-text group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden hover:scale-105 transition-transform"
            >
                <span className="relative z-10">Initialize Agent</span>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
        </section>
    );
};

export const AnalysisCard = ({ file, onFileChange, onAnalyze, loading }) => {
    return (
        <div className="h-screen flex justify-center items-center relative z-20">
            <div className="glass-card p-12 rounded-3xl w-[600px] text-center floating">
                <h2 className="text-3xl font-bold mb-2">Upload Profile</h2>
                <p className="text-gray-400 mb-8">Drag & drop your PDF resume to begin neural scan.</p>

                <div className="border-2 border-dashed border-white/10 rounded-2xl p-10 mb-8 hover:border-neon-blue/50 transition-colors cursor-pointer relative group">
                    <input type="file" onChange={onFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <div className="text-neon-blue text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {file ? '📄' : '☁️'}
                    </div>
                    <p className="font-medium text-gray-300">{file ? file.name : "Drop PDF here"}</p>
                </div>

                <button
                    onClick={onAnalyze}
                    disabled={!file || loading}
                    className="w-full py-4 bg-gradient-to-r from-neon-blue to-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'PROCESSING...' : 'RUN VISUAL ANALYSIS'}
                </button>
            </div>
        </div>
    );
};
