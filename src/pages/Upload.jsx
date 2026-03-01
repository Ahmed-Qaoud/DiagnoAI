import { motion } from 'framer-motion';
import { useReports } from '../context/ReportContext';
import FileUploader from '../components/FileUploader';
import { AlertCircle, Info, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Upload = () => {
    const { currentReport, isProcessing } = useReports();
    const navigate = useNavigate();

    useEffect(() => {
        if (currentReport && !isProcessing) {
            const timer = setTimeout(() => {
                navigate('/results');
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [currentReport, isProcessing, navigate]);

    return (
        <div className="py-20 px-4 max-w-5xl mx-auto space-y-12">
            <section className="text-center space-y-4">
                <h1 className="text-4xl font-bold dark:text-white">Analysis Workspace</h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-lg text-balance">
                    Upload your blood test reports. Our AI will process the data and provide a detailed diagnostic visualization.
                </p>
            </section>

            <section className="space-y-8">
                <FileUploader />

                <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 bg-hospital-50 dark:bg-navy-900/40 rounded-3xl border border-hospital-100 dark:border-navy-800 space-y-4"
                    >
                        <div className="flex items-center space-x-3 text-hospital-600 dark:text-hospital-400">
                            <Info size={20} />
                            <h3 className="font-bold">Privacy & Security</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Your files are processed locally in your browser. We prioritize your privacy and do not share your medical data with third parties.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-6 bg-success-50 dark:bg-navy-900/40 rounded-3xl border border-success-100 dark:border-navy-800 space-y-4"
                    >
                        <div className="flex items-center space-x-3 text-success-600 dark:text-success-400">
                            <ShieldCheck size={20} />
                            <h3 className="font-bold">Supported Formats</h3>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            For best results, ensure your image is clear and well-lit. We support standard lab reports from major clinical diagnostic centers.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Manual Entry Call to Action */}
            <section className="glass-card p-10 rounded-[40px] text-center space-y-6">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold dark:text-white">Prefer to enter values manually?</h2>
                    <p className="text-slate-500 dark:text-slate-400">If you don't have a digital file, you can type your results manually.</p>
                </div>
                <button
                    onClick={() => navigate('/manual-entry')}
                    className="text-hospital-600 dark:text-hospital-400 font-bold hover:underline"
                >
                    Go to Manual Entry Page →
                </button>
            </section>
        </div>
    );
};

export default Upload;
