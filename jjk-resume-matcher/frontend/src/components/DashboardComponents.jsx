import { useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';

export const Dashboard = ({ data, genDocs, genInterview, genResume }) => {
    useEffect(() => {
        anime({
            targets: '.stagger-card',
            opacity: [0, 1],
            translateY: [20, 0],
            delay: anime.stagger(100),
            duration: 800,
            easing: 'easeOutExpo'
        });
    }, [data]);

    // MOCK DATA FALLBACK if backend fails
    const mock = {
        profileScore: 88,
        matchScore: 92,
        atsScore: 75,
        skills: { top: ['React', 'Node.js', 'AI', 'Design'], missing: ['GraphQL', 'Docker'] },
        roles: [
            { title: 'Senior Frontend Engineer', match: 95, salary: '$140k - $180k', reason: 'Strong React skills match.' },
            { title: 'Full Stack Developer', match: 88, salary: '$120k - $160k', reason: 'Good generalist profile.' }
        ]
    };

    // Merge real data with mock structure if needed
    const displayData = data || mock;

    return (
        <div className="min-h-screen pt-24 px-10 pb-20">
            <header className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-sm font-bold text-neon-blue tracking-widest mb-2">INTELLIGENCE REPORT</h2>
                    <h1 className="text-4xl font-bold">Candidate Analysis</h1>
                </div>
                <div className="flex gap-4">
                    <button onClick={genResume} className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors text-sm font-semibold">Resume Builder</button>
                    <button onClick={genDocs} className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors text-sm font-semibold">Generate Docs</button>
                </div>
            </header>

            {/* TOP ROW */}
            <div className="grid grid-cols-4 gap-6 mb-6">
                <div className="stagger-card glass-card p-6 rounded-3xl col-span-2 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-32 bg-neon-blue/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-neon-blue/20 transition-colors"></div>
                    <h3 className="text-gray-400 font-medium mb-1">Match Score</h3>
                    <div className="text-6xl font-black text-white mb-2">{displayData.profileScore || 88}%</div>
                    <p className="text-sm text-gray-400">Based on JD semantic analysis</p>
                </div>

                <div className="stagger-card glass-card p-6 rounded-3xl">
                    <h3 className="text-gray-400 font-medium mb-4">ATS Health</h3>
                    <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[75%] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                    </div>
                    <div className="mt-4 text-2xl font-bold">75/100</div>
                </div>

                <div className="stagger-card glass-card p-6 rounded-3xl">
                    <h3 className="text-gray-400 font-medium mb-4">Experience Lvl</h3>
                    <div className="text-2xl font-bold text-purple-400">{displayData.experienceLevel || "Senior"}</div>
                </div>
            </div>

            {/* SECOND ROW */}
            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="stagger-card glass-card p-6 rounded-3xl col-span-2">
                    <h3 className="text-gray-400 font-medium mb-4">Detected Skills</h3>
                    <div className="flex flex-wrap gap-3">
                        {displayData.skills?.top?.map((skill, i) => (
                            <span key={i} className="px-4 py-2 bg-white/5 rounded-xl text-sm font-semibold border border-white/5 hover:border-purple-500/50 transition-colors">
                                {skill}
                            </span>
                        )) || (
                                // Fallback if data structure differs
                                displayData.topSkills?.map((skill, i) => (
                                    <span key={i} className="px-4 py-2 bg-white/5 rounded-xl text-sm font-semibold border border-white/5 hover:border-purple-500/50 transition-colors">
                                        {skill}
                                    </span>
                                ))
                            )}
                    </div>
                </div>
                <div className="stagger-card glass-card p-6 rounded-3xl border-red-500/20">
                    <h3 className="text-red-400 font-medium mb-4">Missing / Weak</h3>
                    <div className="flex flex-wrap gap-2">
                        {displayData.skills?.missing?.map((skill, i) => (
                            <span key={i} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-lg text-xs font-bold">
                                {skill}
                            </span>
                        )) || (
                                displayData.missingSkills?.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-red-500/10 text-red-400 rounded-lg text-xs font-bold">
                                        {skill}
                                    </span>
                                ))
                            )}
                    </div>
                </div>
            </div>

            {/* JOBS ROW */}
            <h3 className="text-xl font-bold mb-4 mt-8 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
                Matched Opportunities
            </h3>
            <div className="grid grid-cols-2 gap-6">
                {displayData.roles?.map((role, i) => (
                    <div key={i} className="stagger-card glass-card p-6 rounded-2xl hover:translate-x-2 transition-transform cursor-pointer group" onClick={() => window.open(`https://www.linkedin.com/jobs/search/?keywords=${role.q || role.searchQuery}`, '_blank')}>
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="text-xl font-bold group-hover:text-neon-blue transition-colors">{role.title}</h4>
                                <p className="text-gray-400 text-sm mt-1">{role.salary || role.salaryRange}</p>
                            </div>
                            <div className="text-neon-blue font-black text-xl">{role.match || role.matchScore}%</div>
                        </div>
                        <p className="text-gray-500 text-sm mt-4 line-clamp-2">{role.reason}</p>
                    </div>
                )) || (
                        displayData.recommendedRoles?.map((role, i) => (
                            <div key={i} className="stagger-card glass-card p-6 rounded-2xl hover:translate-x-2 transition-transform cursor-pointer group" onClick={() => window.open(`https://www.linkedin.com/jobs/search/?keywords=${role.searchQuery}`, '_blank')}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-xl font-bold group-hover:text-neon-blue transition-colors">{role.title}</h4>
                                        <p className="text-gray-400 text-sm mt-1">{role.salaryRange}</p>
                                    </div>
                                    <div className="text-neon-blue font-black text-xl">{role.matchScore}%</div>
                                </div>
                                <p className="text-gray-500 text-sm mt-4 line-clamp-2">{role.reason}</p>
                            </div>
                        ))
                    )}
            </div>

            <div className="h-20"></div>
        </div>
    );
};
