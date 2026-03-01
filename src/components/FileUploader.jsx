import { useState, useRef, useCallback } from 'react';
import { Upload, File, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useReports } from '../context/ReportContext';
import { motion, AnimatePresence } from 'framer-motion';

const FileUploader = () => {
    const { isProcessing, loadingStep, simulateProcessing } = useReports();
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState('');
    const [file, setFile] = useState(null);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const validateFile = (file) => {
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            setError('Please upload a PDF or Image (JPEG/PNG)');
            return false;
        }
        if (file.size > 5 * 1024 * 1024) {
            setError('File size must be less than 5MB');
            return false;
        }
        return true;
    };

    const handleFiles = useCallback(async (files) => {
        const uploadedFile = files[0];
        if (uploadedFile && validateFile(uploadedFile)) {
            setError('');
            setFile(uploadedFile);
            await simulateProcessing(uploadedFile);
        }
    }, [simulateProcessing]);

    const onDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const onChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files);
        }
    };

    const onButtonClick = () => {
        inputRef.current.click();
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                className={`relative p-12 transition-all duration-300 border-2 border-dashed rounded-3xl text-center shadow-sm hover:shadow-md ${dragActive
                        ? "border-hospital-500 bg-hospital-50/50 dark:bg-hospital-900/10"
                        : "border-slate-300 dark:border-navy-800 bg-white/50 dark:bg-navy-900/50"
                    } ${isProcessing ? 'pointer-events-none' : 'cursor-pointer'}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={onDrop}
                onClick={!isProcessing ? onButtonClick : undefined}
            >
                <input
                    ref={inputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,image/*"
                    onChange={onChange}
                />

                <AnimatePresence mode="wait">
                    {isProcessing ? (
                        <motion.div
                            key="processing"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6"
                        >
                            <div className="flex justify-center">
                                <div className="relative">
                                    <Loader2 className="animate-spin text-hospital-500" size={64} />
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <Activity size={24} className="text-hospital-400" />
                                    </motion.div>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold dark:text-white mb-2">{loadingStep}</h3>
                                <p className="text-slate-500 dark:text-slate-400">Using AI to analyze your biological markers...</p>

                                {/* Progress bar simulation */}
                                <div className="mt-8 max-w-xs mx-auto h-2 bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-hospital-500"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 5 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-4"
                        >
                            <div className="w-20 h-20 bg-hospital-100 dark:bg-navy-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Upload className="text-hospital-600 dark:text-hospital-400" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold dark:text-white">Upload Blood Test</h3>
                            <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                                Drag and drop your medical report here, or click to browse files.
                            </p>
                            <p className="text-slate-400 dark:text-slate-500 text-sm italic">
                                Supports PDF, JPG, PNG (Max 5MB)
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {error && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-xl flex items-center space-x-3 text-red-600 dark:text-red-400"
                >
                    <AlertCircle size={20} />
                    <span className="font-medium">{error}</span>
                </motion.div>
            )}

            {file && !isProcessing && !error && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-hospital-50 dark:bg-navy-900 border border-hospital-100 dark:border-navy-800 rounded-xl flex items-center justify-between"
                >
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-hospital-100 dark:bg-navy-800 rounded-lg">
                            <File className="text-hospital-600 dark:text-hospital-400" size={18} />
                        </div>
                        <div>
                            <p className="font-medium dark:text-white truncate max-w-[200px]">{file.name}</p>
                            <p className="text-xs text-slate-500">Recently Analyzed</p>
                        </div>
                    </div>
                    <CheckCircle className="text-success-500" size={20} />
                </motion.div>
            )}
        </div>
    );
};

export default FileUploader;
