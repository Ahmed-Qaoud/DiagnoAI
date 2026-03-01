import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Github, Linkedin, Mail, Award, BookOpen, Heart, Shield, Zap, Target, Quote } from 'lucide-react';

const About = () => {
    const team = [
        { name: "Taha Ragab Ahmed", role: "Team Member", image: "https://ui-avatars.com/api/?name=Taha+Ragab&background=0f4c81&color=fff" },
        { name: "Ahmed Kaoud Khairy", role: "Team Member", image: "https://ui-avatars.com/api/?name=Ahmed+Kaoud&background=0f4c81&color=fff" },
        { name: "Mariam Walaa Gamal", role: "Team Member", image: "https://ui-avatars.com/api/?name=Mariam+Walaa&background=0f4c81&color=fff" },
        { name: "Huda Mohamed Abdullah", role: "Team Member", image: "https://ui-avatars.com/api/?name=Huda+Mohamed&background=0f4c81&color=fff" },
        { name: "Fatma Said Fahmy", role: "Team Member", image: "https://ui-avatars.com/api/?name=Fatma+Said&background=0f4c81&color=fff" }
    ];

    return (
        <div className="py-20 px-4 space-y-32">
            {/* Header / Intro */}
            <section className="max-w-5xl mx-auto space-y-8">
                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-hospital-100 dark:bg-navy-900 border border-hospital-200 dark:border-hospital-800 text-hospital-700 dark:text-hospital-400 font-bold text-sm"
                    >
                        <Activity size={18} />
                        <span>About DiagnoAI</span>
                    </motion.div>
                    <h1 className="text-4xl lg:text-7xl font-black dark:text-white leading-tight">
                        Intelligent Blood Test <span className="text-hospital-500">Analysis System</span>
                    </h1>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                        Empowering healthcare professionals and patients with AI-driven analysis of blood test reports. Get quick, accurate, and easy-to-understand interpretations of your laboratory results.
                    </p>
                    <div className="p-8 glass-card rounded-[32px] border-hospital-100 dark:border-navy-900 bg-hospital-50/30 dark:bg-navy-900/10">
                        <p className="text-slate-700 dark:text-slate-300 font-medium italic">
                            "DiagnoAI is a graduation project from the Computer Science Department at Minya University, focusing on digital transformation in healthcare."
                        </p>
                    </div>
                </div>
            </section>

            {/* Key Features (Re-mapped to match Home/Request) */}
            <section className="max-w-7xl mx-auto space-y-16">
                <div className="flex items-center space-x-4">
                    <div className="h-px bg-slate-200 dark:bg-navy-800 flex-grow" />
                    <h2 className="text-2xl font-bold dark:text-white uppercase tracking-widest text-slate-400">Key Features</h2>
                    <div className="h-px bg-slate-200 dark:bg-navy-800 flex-grow" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: "🩸", title: "Blood Test Analysis", desc: "Advanced AI algorithms analyze blood test data to extract key health indicators." },
                        { icon: "👨‍⚕️", title: "Physician Support", desc: "Assist healthcare professionals in reviewing results efficiently with organized insights." },
                        { icon: "👤", title: "Patient Empowerment", desc: "Help patients understand medical reports with simplified explanations." },
                        { icon: "⚡", title: "Fast & Accurate", desc: "Reduce time to analyze results while minimizing human errors through automation." }
                    ].map((f, i) => (
                        <div key={i} className="glass-card p-10 rounded-[40px] space-y-6 hover:translate-y-[-8px] transition-transform">
                            <div className="text-5xl">{f.icon}</div>
                            <h3 className="text-xl font-bold dark:text-white">{f.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Objective Section */}
            <section className="max-w-4xl mx-auto glass-card p-12 lg:p-20 rounded-[48px] border-hospital-100 dark:border-navy-900 text-center space-y-8">
                <Target size={48} className="mx-auto text-hospital-500" />
                <h2 className="text-4xl font-bold dark:text-white">Our Objective</h2>
                <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                    To assist medical professionals and patients in dealing with complex laboratory test results, improving the speed and accuracy of medical decision-making through AI-supported analysis.
                </p>
            </section>

            {/* Team Section */}
            <section className="max-w-6xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-black dark:text-white">The Team</h2>
                    <p className="text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold text-sm">Graduation Project Residents</p>
                </div>

                <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {team.map((member, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="glass-card p-6 rounded-[32px] text-center space-y-4 border-slate-100 dark:border-navy-900"
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-20 h-20 rounded-2xl mx-auto shadow-lg"
                            />
                            <div className="space-y-1">
                                <h3 className="font-bold text-sm dark:text-white leading-tight">{member.name}</h3>
                                <p className="text-[10px] text-hospital-500 font-black uppercase tracking-widest">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Academic Supervision and Quote */}
            <section className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <div className="bg-hospital-500 rounded-[48px] p-12 text-white space-y-6 relative overflow-hidden h-full flex flex-col justify-center">
                    <Award className="absolute -top-10 -right-10 opacity-10 w-64 h-64" />
                    <div className="relative z-10 space-y-4">
                        <h2 className="text-sm font-black uppercase tracking-[0.4em] opacity-80">Academic Supervision</h2>
                        <div className="flex items-center space-x-6">
                            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-black">
                                AB
                            </div>
                            <div>
                                <h3 className="text-3xl font-bold text-white">Dr. Ahmed Badawy</h3>
                                <p className="text-hospital-100 font-medium">Supervisor & Faculty Mentor</p>
                            </div>
                        </div>
                        <p className="text-lg text-hospital-50 leading-relaxed pt-4">
                            Faculty of Science, Computer Science Department, Minya University.
                            Leading the initiative for smart medical automation.
                        </p>
                    </div>
                </div>

                <div className="glass-card p-12 lg:p-16 rounded-[48px] border-slate-100 dark:border-navy-900 h-full flex flex-col justify-center space-y-8">
                    <Quote size={48} className="text-hospital-500 opacity-20" />
                    <p className="text-2xl lg:text-3xl font-medium dark:text-white leading-snug italic">
                        "The system is designed to assist the diagnostic process without replacing the role of medical professionals."
                    </p>
                    <div className="flex items-center space-x-3">
                        <div className="h-px bg-hospital-500 w-12" />
                        <span className="text-sm font-bold uppercase tracking-widest text-hospital-500">Dr. Ahmed Badawy</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
