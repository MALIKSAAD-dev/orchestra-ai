import {
    Bot, Microscope, Code2, BarChart3, Target, ChefHat,
    Film, Laugh, Dumbbell, BookOpen, Lightbulb, ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const AGENTS = [
    {
        name: "Researcher", icon: Microscope,
        color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20",
        glow: "shadow-[0_0_25px_rgba(34,211,238,0.15)]",
        desc: "Senior Research Analyst",
        detail: "Finds information, cites sources, and summarizes complex topics with academic precision. Your go-to for deep dives into any subject."
    },
    {
        name: "Coder", icon: Code2,
        color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20",
        glow: "shadow-[0_0_25px_rgba(52,211,153,0.15)]",
        desc: "Senior Software Engineer",
        detail: "Writes clean, efficient, well-commented code with working examples. From Python to TypeScript, frontend to backend — production-ready solutions."
    },
    {
        name: "Analyst", icon: BarChart3,
        color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20",
        glow: "shadow-[0_0_25px_rgba(139,92,246,0.15)]",
        desc: "Data Analyst Expert",
        detail: "Analyzes data, finds patterns, and delivers actionable insights. Uses numbers, percentages, and clear reasoning to drive decisions."
    },
    {
        name: "Critic", icon: Target,
        color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20",
        glow: "shadow-[0_0_25px_rgba(244,63,94,0.15)]",
        desc: "Code & Idea Critic",
        detail: "Reviews code, ideas, and plans with a critical but constructive eye. Rates things on a 1-10 scale. Honest, fair, and invaluable."
    },
    {
        name: "Chef", icon: ChefHat,
        color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20",
        glow: "shadow-[0_0_25px_rgba(251,146,60,0.15)]",
        desc: "World-Class Chef",
        detail: "Creates recipes, suggests meal plans, explains cooking techniques. Complete with ingredients, steps, and pro chef tips. Bon appétit!"
    },
    {
        name: "MovieBuff", icon: Film,
        color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20",
        glow: "shadow-[0_0_25px_rgba(236,72,153,0.15)]",
        desc: "Movie & TV Recommender",
        detail: "Knows every genre, era, and streaming platform. Gives 3-5 spoiler-free recommendations with where to watch. Your personal film critic."
    },
    {
        name: "Comedian", icon: Laugh,
        color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20",
        glow: "shadow-[0_0_25px_rgba(250,204,21,0.15)]",
        desc: "Stand-up Comedian",
        detail: "Cracks jokes, tells funny stories, and finds humor in everything. Puns, wordplay, observational comedy — always ends with a punchline!"
    },
    {
        name: "FitCoach", icon: Dumbbell,
        color: "text-lime-400", bg: "bg-lime-500/10 border-lime-500/20",
        glow: "shadow-[0_0_25px_rgba(163,230,53,0.15)]",
        desc: "Personal Fitness Coach",
        detail: "Creates workout routines, nutrition tips, and motivation. Customizes advice with sets, reps, and rest times. Safety always comes first."
    },
    {
        name: "Storyteller", icon: BookOpen,
        color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20",
        glow: "shadow-[0_0_25px_rgba(129,140,248,0.15)]",
        desc: "Creative Writer",
        detail: "Crafts engaging stories, poems, and creative writing in any genre — sci-fi, fantasy, romance, horror. Vivid, descriptive, and captivating."
    },
    {
        name: "Advisor", icon: Lightbulb,
        color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20",
        glow: "shadow-[0_0_25px_rgba(251,191,36,0.15)]",
        desc: "Life & Career Advisor",
        detail: "Gives practical advice on career growth, productivity, relationships, and personal development. Empathetic, wise, and action-oriented."
    },
];

export function AgentsPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                    <Bot className="w-3 h-3" />
                    Meet The Team
                </div>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    10 Elite <span className="text-[#FFD700]">AI Agents</span>
                </h1>
                <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                    Each agent is a specialist in their domain, with unique personality and expertise. @mention them and watch the magic unfold.
                </p>
            </div>

            {/* Agent Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                {AGENTS.map((agent) => (
                    <div key={agent.name} className={`group relative p-6 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 hover:${agent.glow}`}>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                        <div className="relative z-10 flex items-start gap-5">
                            <div className={`w-14 h-14 rounded-xl ${agent.bg} border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                <agent.icon className={`w-6 h-6 ${agent.color}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/30 font-mono">@{agent.name}</span>
                                </div>
                                <p className={`text-sm font-medium ${agent.color} mb-2`}>{agent.desc}</p>
                                <p className="text-white/40 text-sm leading-relaxed">{agent.detail}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-r from-[#FFD700]/10 via-[#0A0F1E] to-[#FFD700]/10 border border-[#FFD700]/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
                <div className="relative z-10">
                    <h3 className="text-3xl md:text-4xl font-serif text-white mb-4">
                        Ready to <span className="text-[#FFD700]">Orchestrate?</span>
                    </h3>
                    <p className="text-white/50 mb-8 max-w-lg mx-auto">
                        Your team of 10 expert AI agents is waiting. Start collaborating now.
                    </p>
                    <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] transition-all">
                        Get Started <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
