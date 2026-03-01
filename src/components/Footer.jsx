import { Link } from 'react-router-dom';
import { Activity, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 dark:bg-navy-950 border-t border-slate-200 dark:border-navy-900 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="bg-hospital-500 p-2 rounded-xl">
                                <Activity className="text-white" size={24} />
                            </div>
                            <span className="text-xl font-bold dark:text-white">DiagnoAI</span>
                        </Link>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                            Empowering healthcare through AI-driven blood test analysis. Making complex medical data understandable for everyone.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm">
                                <Github size={18} />
                            </a>
                            <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-hospital-500 transition-colors">Home</Link></li>
                            <li><Link to="/upload" className="text-slate-600 dark:text-slate-400 hover:text-hospital-500 transition-colors">Upload Report</Link></li>
                            <li><Link to="/upload" className="text-slate-600 dark:text-slate-400 hover:text-hospital-500 transition-colors">Analyze Report</Link></li>
                            <li><Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-hospital-500 transition-colors">About Project</Link></li>
                        </ul>
                    </div>

                    {/* Academic Info */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Academic Info</h3>
                        <ul className="space-y-4">
                            <li className="text-slate-600 dark:text-slate-400 font-bold">Minya University</li>
                            <li className="text-slate-600 dark:text-slate-400">Faculty of Science</li>
                            <li className="text-slate-600 dark:text-slate-400">Computer Science Department</li>
                            <li className="text-slate-600 dark:text-slate-400 font-bold text-hospital-500">Graduation Project 2025</li>
                        </ul>
                    </div>

                    {/* Supervisor */}
                    <div>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Connect</h3>
                        <ul className="space-y-4">
                            <li className="space-y-1">
                                <p className="text-xs text-slate-500 uppercase font-bold">Supervised by</p>
                                <p className="text-slate-900 dark:text-white font-bold text-lg leading-tight">Dr. Ahmed Badawy</p>
                            </li>
                            <li className="flex space-x-4 pt-2">
                                <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm"><Twitter size={18} /></a>
                                <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm"><Linkedin size={18} /></a>
                                <a href="#" className="p-2 bg-white dark:bg-navy-900 rounded-lg text-slate-400 hover:text-hospital-500 transition-colors shadow-sm"><Mail size={18} /></a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 dark:border-navy-900 text-center">
                    <p className="text-slate-500 dark:text-slate-500 text-sm">
                        © 2025 DiagnoAI - Graduation Project Team
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
