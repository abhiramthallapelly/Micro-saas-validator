import React from 'react';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/Button';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const Landing: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 inline-block">
                            Scale Your Next SaaS with Confidence
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                            Validate Your AI Startup <br className="hidden md:block" />
                            Idea in Seconds.
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Our AI-powered engine analyzes your Micro-SaaS concept against market trends,
                            competitors, and scalability metrics to give you a definitive validation score.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button size="lg" className="group">
                                Start Validating Free
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button size="lg" variant="outline">
                                View Live Demo
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats/Social Proof */}
            <section className="py-12 border-y border-slate-900 bg-slate-900/50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-8">Trusted by 2,000+ indie hackers</p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale contrast-125">
                        <span className="text-2xl font-bold">ProductHunt</span>
                        <span className="text-2xl font-bold">TechCrunch</span>
                        <span className="text-2xl font-bold">Vercel</span>
                        <span className="text-2xl font-bold">Stripe</span>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Zap className="w-6 h-6 text-yellow-400" />,
                            title: "Instant Analysis",
                            desc: "Get deep insights into your business idea in under 30 seconds with GPT-4 powered analysis."
                        },
                        {
                            icon: <Shield className="w-6 h-6 text-green-400" />,
                            title: "Market Risk Check",
                            desc: "Identify potential legal and market saturation risks before you write a single line of code."
                        },
                        {
                            icon: <Globe className="w-6 h-6 text-blue-400" />,
                            title: "Scalability Forecast",
                            desc: "Predict your growth potential based on current SaaS benchmarks and tech stacks."
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/50 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA section */}
            <section className="py-24 max-w-3xl mx-auto px-4 text-center">
                <div className="p-12 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden shadow-2xl shadow-blue-500/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] -mr-32 -mt-32 rounded-full" />
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to validate your next big idea?</h2>
                    <p className="text-blue-100 mb-10 text-lg">Join 500+ users who have already found their profitable niche.</p>
                    <Button size="lg" className="bg-white text-blue-700 hover:bg-slate-100">
                        Get Started Now
                    </Button>
                </div>
            </section>

            <footer className="py-12 border-t border-slate-900 text-center text-slate-500 text-sm">
                <p>&copy; 2026 IdeaValidator AI. All rights reserved.</p>
            </footer>
        </div>
    );
};
