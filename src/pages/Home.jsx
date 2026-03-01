import { motion } from 'framer-motion';
import { Shield, Zap, Search, ArrowRight, Activity, Users, FileText, Upload, Heart, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { login, isAuthenticated } = useAuth();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="space-y-32 pb-32">
            {/* Hero Section */}
            <section className="relative pt-20 px-4">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div className="space-y-2">
                            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-hospital-100 dark:bg-navy-900 border border-hospital-200 dark:border-hospital-800 text-hospital-600 dark:text-hospital-400 font-bold text-xs uppercase tracking-widest">
                                <span>Minya University Graduation Project</span>
                            </div>
                            <h1 className="text-6xl lg:text-8xl font-black dark:text-white leading-tight">
                                Diagno<span className="text-hospital-500">AI</span>
                            </h1>
                            <h2 className="text-2xl lg:text-3xl font-bold text-slate-700 dark:text-slate-300">
                                Intelligent Blood Test Analysis System
                            </h2>
                        </div>

                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
                            Empowering healthcare professionals and patients with AI-driven analysis of blood test reports. Get quick, accurate, and easy-to-understand interpretations of your laboratory results.
                        </p>

                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                            {!isAuthenticated ? (
                                <button
                                    onClick={() => login('patient')}
                                    className="bg-hospital-500 hover:bg-hospital-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-hospital-500/20 transition-all flex items-center justify-center space-x-2 group"
                                >
                                    <span>Upload Report</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            ) : (
                                <Link
                                    to="/upload"
                                    className="bg-hospital-500 hover:bg-hospital-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-hospital-500/20 transition-all flex items-center justify-center space-x-2 group"
                                >
                                    <span>Analyze Report</span>
                                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            )}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative hidden lg:block"
                    >
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-hospital-400/20 blur-3xl rounded-full animate-pulse" />
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-success-400/20 blur-3xl rounded-full" />
                        <div className="glass-card relative rounded-[40px] p-10 border-white/40 shadow-2xl overflow-hidden group">
                            <div className="flex flex-col items-center justify-center space-y-6 py-12">
                                <div className="w-24 h-24 bg-hospital-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-hospital-500/40 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500">
                                    <Activity size={48} className="text-white" />
                                </div>
                                <div className="text-center space-y-2">
                                    <div className="h-4 w-48 bg-slate-100 dark:bg-navy-800 rounded-full mx-auto" />
                                    <div className="h-3 w-32 bg-slate-50 dark:bg-navy-900 rounded-full mx-auto opacity-50" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Key Features */}
            <section className="px-4 py-20 bg-slate-50/50 dark:bg-navy-950/20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl font-bold dark:text-white">Key Features</h2>
                        <div className="w-20 h-1.5 bg-hospital-500 mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: <Activity className="text-red-500" />,
                                title: "Blood Test Analysis",
                                desc: "Advanced AI algorithms analyze blood test data to extract key health indicators and provide preliminary diagnostic support."
                            },
                            {
                                icon: <Users className="text-hospital-500" />,
                                title: "Physician Support",
                                desc: "Assist healthcare professionals in reviewing laboratory results efficiently with organized data presentation and insights."
                            },
                            {
                                icon: <Heart className="text-pink-500" />,
                                title: "Patient Empowerment",
                                desc: "Help patients understand their medical reports with simplified explanations that reduce confusion and anxiety."
                            },
                            {
                                icon: <Zap className="text-amber-500" />,
                                title: "Fast & Accurate",
                                desc: "Reduce the time required to analyze test results while minimizing human errors through intelligent automation."
                            }
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="glass-card p-8 rounded-[32px] space-y-6 hover:shadow-2xl transition-all border-transparent hover:border-hospital-200 dark:hover:border-hospital-900"
                            >
                                <div className="w-14 h-14 bg-white dark:bg-navy-900 rounded-2xl flex items-center justify-center shadow-lg">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold dark:text-white">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20 space-y-4">
                        <h2 className="text-4xl font-bold dark:text-white">How It Works</h2>
                        <p className="text-slate-500 dark:text-slate-400">Simple 3-step process to analyze your results</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-navy-900 -translate-y-1/2 -z-10" />

                        {[
                            { step: 1, title: "Upload Report", desc: "Enter your blood test values or upload your laboratory report" },
                            { step: 2, title: "AI Analysis", desc: "Our AI processes the data using medical standards and algorithms" },
                            { step: 3, title: "Get Results", desc: "Receive detailed interpretation and health indicators summary" }
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center space-y-6 group">
                                <div className="w-16 h-16 rounded-full bg-white dark:bg-navy-950 border-4 border-hospital-500 flex items-center justify-center text-2xl font-black text-hospital-500 shadow-xl group-hover:bg-hospital-500 group-hover:text-white transition-all cursor-default relative">
                                    {item.step}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold dark:text-white">{item.title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 max-w-[200px]">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About DiagnoAI Section */}
            <section className="px-4">
                <div className="max-w-5xl mx-auto glass-card p-12 lg:p-20 rounded-[48px] border-hospital-100 dark:border-navy-900">
                    <div className="grid lg:grid-cols-1 gap-12">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold dark:text-white">About <span className="text-hospital-500">DiagnoAI</span></h2>
                            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                                <p>
                                    DiagnoAI is an intelligent system designed to support the medical diagnosis process by analyzing blood test reports using artificial intelligence techniques. Our mission is to assist physicians and patients in dealing with complex or unclear laboratory test results, thereby improving the speed and accuracy of medical decision-making.
                                </p>
                                <p>
                                    The system processes blood test data to extract health indicators that support the preliminary detection of potential medical conditions. DiagnoAI aims to reduce manual effort in interpreting medical reports, minimize human errors, and support digital transformation in healthcare.
                                </p>
                            </div>

                            {/* Disclaimer */}
                            <div className="p-8 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-3xl space-y-3">
                                <h4 className="font-bold text-amber-800 dark:text-amber-400 flex items-center space-x-2">
                                    <Shield size={20} />
                                    <span>Important Disclaimer:</span>
                                </h4>
                                <p className="text-amber-700 dark:text-amber-300 text-sm leading-relaxed italic">
                                    DiagnoAI provides preliminary diagnostic support only and does not aim to deliver a final medical diagnosis or replace professional medical decisions. Always consult with qualified healthcare professionals for medical advice.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ready to Analyze CTA */}
            <section className="px-4 text-center py-20 relative overflow-hidden">
                <div className="relative z-10 max-w-2xl mx-auto space-y-10">
                    <div className="space-y-4">
                        <h2 className="text-4xl lg:text-5xl font-bold dark:text-white leading-tight">Ready to Analyze Your Blood Test?</h2>
                        <p className="text-xl text-slate-500 dark:text-slate-400">Get instant insights into your laboratory results with our AI-powered analysis system.</p>
                    </div>
                    <Link
                        to="/upload"
                        className="inline-flex items-center space-x-3 bg-hospital-500 hover:bg-hospital-600 text-white px-12 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-hospital-500/40 transform hover:scale-105 transition-all"
                    >
                        <span>Start Analysis</span>
                        <ArrowRight />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
