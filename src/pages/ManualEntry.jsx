import { useState } from 'react';
import { motion } from 'framer-motion';
import { useReports } from '../context/ReportContext';
import { useNavigate } from 'react-router-dom';
import { Save, Activity, Info, RotateCcw, User, ClipboardList, Thermometer, Droplets, Heart, Filter } from 'lucide-react';

// Helper Components (Defined outside to prevent re-renders & focus loss)
const InputField = ({ label, value, onChange, placeholder, unit, type = "number" }) => (
    <div className="space-y-1.5 flex-grow">
        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</label>
        <div className="relative group">
            <input
                type={type}
                step="0.01"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-3 pr-16 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl focus:ring-2 focus:ring-hospital-500 outline-none dark:text-white transition-all text-sm font-medium"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                {unit}
            </span>
        </div>
    </div>
);

const FormSection = ({ icon, title, children }) => (
    <div className="glass-card p-8 rounded-[32px] space-y-6 border-slate-100 dark:border-navy-900 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center space-x-3 pb-2 border-b border-slate-100 dark:border-navy-900">
            <div className="p-2 bg-hospital-100 dark:bg-navy-900 rounded-lg text-hospital-600">
                {icon}
            </div>
            <h3 className="text-lg font-bold dark:text-white uppercase tracking-tight">{title}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children}
        </div>
    </div>
);

const getStatus = (val, min, max) => {
    const num = parseFloat(val);
    if (isNaN(num)) return 'normal';
    if (num < min) return 'low';
    if (num > max) return 'high';
    return 'normal';
};

const ManualEntry = () => {
    const { setCurrentReport, addReport } = useReports();
    const navigate = useNavigate();

    const initialFormData = {
        patient: { name: '', age: '', gender: '' },
        cbc: {
            hemoglobin: '', rbc: '', wbc: '', platelets: '', hematocrit: '',
            mcv: '', mch: '', mchc: '', lymp_pct: '', neut_pct: '',
            lymp_abs: '', neut_abs: '', pdw: '', pct: '',
            mono_abs: '', baso_abs: '', eos_abs: ''
        },
        lipid: { cholesterol: '', ldl: '', hdl: '', triglycerides: '' },
        liver: { alt: '', ast: '', bilirubin: '', albumin: '' },
        kidney: { creatinine: '', urea: '', uricAcid: '' },
        diabetes: { fbs: '', hba1c: '' }
    };

    const [formData, setFormData] = useState(initialFormData);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [apiError, setApiError] = useState(null);

    const handleInputChange = (category, field, value) => {
        setFormData(prev => ({
            ...prev,
            [category]: { ...prev[category], [field]: value }
        }));
    };

    const resetForm = () => setFormData(initialFormData);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsAnalyzing(true);
        setApiError(null);

        const cbcPayload = {};
        Object.keys(formData.cbc).forEach(key => {
            const val = parseFloat(formData.cbc[key]);
            const defaults = {
                wbc: 4.5, rbc: 4.7, hemoglobin: 14.0, hematocrit: 42.0,
                mcv: 85.0, mch: 28.0, mchc: 33.0, platelets: 250.0,
                lymp_pct: 30.0, neut_pct: 60.0, lymp_abs: 2.0, neut_abs: 4.5,
                pdw: 12.0, pct: 0.2, mono_abs: 0.5, baso_abs: 0.05, eos_abs: 0.2
            };
            cbcPayload[key] = isNaN(val) ? defaults[key] : val;
        });

        try {
            const response = await fetch('http://127.0.0.1:8000/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cbcPayload)
            });

            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status}`);
            }

            const data = await response.json();

            if (data.status === 'success') {
                const markers = [
                    { parameter: 'Hemoglobin (Hb)', value: formData.cbc.hemoglobin, unit: 'g/dL', range: '13.5-17.5', status: getStatus(formData.cbc.hemoglobin, 13.5, 17.5) },
                    { parameter: 'Red Blood Cells (RBC)', value: formData.cbc.rbc, unit: 'million/mcL', range: '4.7-6.1', status: getStatus(formData.cbc.rbc, 4.7, 6.1) },
                    { parameter: 'White Blood Cells (WBC)', value: formData.cbc.wbc, unit: 'thousand/mcL', range: '4.5-11.0', status: getStatus(formData.cbc.wbc, 4.5, 11.0) },
                    { parameter: 'Platelets', value: formData.cbc.platelets, unit: 'thousand/mcL', range: '150-450', status: getStatus(formData.cbc.platelets, 150, 450) },
                    { parameter: 'Hematocrit', value: formData.cbc.hematocrit, unit: '%', range: '41-50', status: getStatus(formData.cbc.hematocrit, 41, 50) },
                ].filter(m => m.value !== '');

                const finalReport = {
                    id: Date.now().toString(),
                    fileName: `${formData.patient.name || 'Patient'} - AI Analysis`,
                    date: new Date().toLocaleDateString(),
                    patient: formData.patient,
                    results: markers,
                    aiInsight: `Diagnosis: ${data.prediction.replace(/_/g, ' ').toUpperCase()}. ${data.ontology_data?.likely_causes?.[0]?.why || ''}`,
                    prediction: data.prediction,
                    ontology: data.ontology_data
                };

                addReport(finalReport);
                setCurrentReport(finalReport);
                navigate('/results');
            } else {
                setApiError(`${data.stage?.toUpperCase() || 'SERVER'}: ${data.message || 'Analysis failed'}`);
            }
        } catch (err) {
            console.error("Technical Error Details:", err);
            setApiError(`Connection Error: ${err.message}. Check if Backend is running at 127.0.0.1:8000`);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="py-20 px-4 max-w-6xl mx-auto space-y-12">
            <section className="text-center space-y-4">
                <h1 className="text-4xl lg:text-5xl font-black dark:text-white leading-tight">Analyze Blood Test Report</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Enter the blood test values below for <span className="text-hospital-500 font-bold">AI-powered analysis</span> and interpretation.
                </p>
                <div className="w-24 h-1.5 bg-hospital-500 mx-auto rounded-full" />

                {apiError && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl mx-auto p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center space-x-3 text-red-600 dark:text-red-400"
                    >
                        <Info size={20} />
                        <span className="text-sm font-bold">{apiError}</span>
                    </motion.div>
                )}
            </section>

            <form onSubmit={handleSubmit} className="space-y-10">
                {/* Patient Information */}
                <FormSection icon={<User size={18} />} title="Patient Information">
                    <InputField
                        label="Patient Name"
                        value={formData.patient.name}
                        onChange={(val) => handleInputChange('patient', 'name', val)}
                        placeholder="Enter patient name"
                        type="text"
                        unit="Full Name"
                    />
                    <InputField
                        label="Age"
                        value={formData.patient.age}
                        onChange={(val) => handleInputChange('patient', 'age', val)}
                        placeholder="Enter age"
                        unit="Years"
                    />
                    <div className="space-y-1.5 flex-grow">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Gender</label>
                        <select
                            value={formData.patient.gender}
                            onChange={(e) => handleInputChange('patient', 'gender', e.target.value)}
                            className="w-full p-3 bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl focus:ring-2 focus:ring-hospital-500 outline-none dark:text-white transition-all text-sm font-medium"
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </FormSection>

                {/* CBC */}
                <FormSection icon={<ClipboardList size={18} />} title="Complete Blood Count (CBC)">
                    <InputField label="Hemoglobin (Hb)" value={formData.cbc.hemoglobin} onChange={(val) => handleInputChange('cbc', 'hemoglobin', val)} placeholder="e.g., 14.5" unit="g/dL" />
                    <InputField label="Red Blood Cells (RBC)" value={formData.cbc.rbc} onChange={(val) => handleInputChange('cbc', 'rbc', val)} placeholder="e.g., 4.8" unit="million/mcL" />
                    <InputField label="White Blood Cells (WBC)" value={formData.cbc.wbc} onChange={(val) => handleInputChange('cbc', 'wbc', val)} placeholder="e.g., 7.5" unit="thousand/mcL" />
                    <InputField label="Platelets" value={formData.cbc.platelets} onChange={(val) => handleInputChange('cbc', 'platelets', val)} placeholder="e.g., 250" unit="thousand/mcL" />
                    <InputField label="Hematocrit" value={formData.cbc.hematocrit} onChange={(val) => handleInputChange('cbc', 'hematocrit', val)} placeholder="e.g., 42" unit="%" />
                    <InputField label="MCV" value={formData.cbc.mcv} onChange={(val) => handleInputChange('cbc', 'mcv', val)} placeholder="e.g., 85" unit="fL" />
                    <InputField label="MCH" value={formData.cbc.mch} onChange={(val) => handleInputChange('cbc', 'mch', val)} placeholder="e.g., 28" unit="pg" />
                    <InputField label="MCHC" value={formData.cbc.mchc} onChange={(val) => handleInputChange('cbc', 'mchc', val)} placeholder="e.g., 33" unit="g/dL" />
                    <InputField label="Lymphocyte %" value={formData.cbc.lymp_pct} onChange={(val) => handleInputChange('cbc', 'lymp_pct', val)} placeholder="e.g., 30" unit="%" />
                    <InputField label="Neutrophil %" value={formData.cbc.neut_pct} onChange={(val) => handleInputChange('cbc', 'neut_pct', val)} placeholder="e.g., 60" unit="%" />
                    <InputField label="Lymphocyte Abs" value={formData.cbc.lymp_abs} onChange={(val) => handleInputChange('cbc', 'lymp_abs', val)} placeholder="e.g., 2.0" unit="10^3/uL" />
                    <InputField label="Neutrophil Abs" value={formData.cbc.neut_abs} onChange={(val) => handleInputChange('cbc', 'neut_abs', val)} placeholder="e.g., 4.5" unit="10^3/uL" />
                    <InputField label="PDW" value={formData.cbc.pdw} onChange={(val) => handleInputChange('cbc', 'pdw', val)} placeholder="e.g., 12" unit="fL" />
                    <InputField label="PCT" value={formData.cbc.pct} onChange={(val) => handleInputChange('cbc', 'pct', val)} placeholder="e.g., 0.2" unit="%" />
                    <InputField label="Monocyte Abs" value={formData.cbc.mono_abs} onChange={(val) => handleInputChange('cbc', 'mono_abs', val)} placeholder="e.g., 0.5" unit="10^3/uL" />
                    <InputField label="Basophil Abs" value={formData.cbc.baso_abs} onChange={(val) => handleInputChange('cbc', 'baso_abs', val)} placeholder="e.g., 0.05" unit="10^3/uL" />
                    <InputField label="Eosinophil Abs" value={formData.cbc.eos_abs} onChange={(val) => handleInputChange('cbc', 'eos_abs', val)} placeholder="e.g., 0.2" unit="10^3/uL" />
                </FormSection>

                {/* Lipid */}
                <FormSection icon={<Heart size={18} />} title="Lipid Profile">
                    <InputField label="Total Cholesterol" value={formData.lipid.cholesterol} onChange={(val) => handleInputChange('lipid', 'cholesterol', val)} placeholder="e.g., 190" unit="mg/dL" />
                    <InputField label="LDL Cholesterol" value={formData.lipid.ldl} onChange={(val) => handleInputChange('lipid', 'ldl', val)} placeholder="e.g., 110" unit="mg/dL" />
                    <InputField label="HDL Cholesterol" value={formData.lipid.hdl} onChange={(val) => handleInputChange('lipid', 'hdl', val)} placeholder="e.g., 55" unit="mg/dL" />
                    <InputField label="Triglycerides" value={formData.lipid.triglycerides} onChange={(val) => handleInputChange('lipid', 'triglycerides', val)} placeholder="e.g., 130" unit="mg/dL" />
                </FormSection>

                {/* Liver */}
                <FormSection icon={<Thermometer size={18} />} title="Liver Function Tests">
                    <InputField label="ALT" value={formData.liver.alt} onChange={(val) => handleInputChange('liver', 'alt', val)} placeholder="e.g., 25" unit="U/L" />
                    <InputField label="AST" value={formData.liver.ast} onChange={(val) => handleInputChange('liver', 'ast', val)} placeholder="e.g., 22" unit="U/L" />
                    <InputField label="Bilirubin" value={formData.liver.bilirubin} onChange={(val) => handleInputChange('liver', 'bilirubin', val)} placeholder="e.g., 0.8" unit="mg/dL" />
                    <InputField label="Albumin" value={formData.liver.albumin} onChange={(val) => handleInputChange('liver', 'albumin', val)} placeholder="e.g., 4.2" unit="g/dL" />
                </FormSection>

                {/* Kidney */}
                <FormSection icon={<Droplets size={18} />} title="Kidney Function Tests">
                    <InputField label="Creatinine" value={formData.kidney.creatinine} onChange={(val) => handleInputChange('kidney', 'creatinine', val)} placeholder="e.g., 0.9" unit="mg/dL" />
                    <InputField label="Urea" value={formData.kidney.urea} onChange={(val) => handleInputChange('kidney', 'urea', val)} placeholder="e.g., 30" unit="mg/dL" />
                    <InputField label="Uric Acid" value={formData.kidney.uricAcid} onChange={(val) => handleInputChange('kidney', 'uricAcid', val)} placeholder="e.g., 5.5" unit="mg/dL" />
                </FormSection>

                {/* Diabetes */}
                <FormSection icon={<Filter size={18} />} title="Diabetes Screening">
                    <InputField label="Fasting Blood Sugar" value={formData.diabetes.fbs} onChange={(val) => handleInputChange('diabetes', 'fbs', val)} placeholder="e.g., 95" unit="mg/dL" />
                    <InputField label="HbA1c" value={formData.diabetes.hba1c} onChange={(val) => handleInputChange('diabetes', 'hba1c', val)} placeholder="e.g., 5.4" unit="%" />
                </FormSection>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
                    <button
                        type="submit"
                        disabled={isAnalyzing}
                        className={`${isAnalyzing ? 'bg-hospital-400 cursor-not-allowed' : 'bg-hospital-500 hover:bg-hospital-600'} text-white px-16 py-5 rounded-[24px] font-black text-xl shadow-2xl shadow-hospital-500/30 transition-all flex items-center justify-center space-x-3 active:scale-95 flex-grow lg:flex-grow-0`}
                    >
                        {isAnalyzing ? (
                            <Activity size={24} className="animate-spin" />
                        ) : (
                            <Save size={24} />
                        )}
                        <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Report'}</span>
                    </button>
                    <button
                        type="button"
                        onClick={resetForm}
                        className="bg-white dark:bg-navy-900 border-2 border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400 px-12 py-5 rounded-[24px] font-bold text-lg hover:bg-slate-50 dark:hover:bg-navy-800 transition-all flex items-center justify-center space-x-3 active:scale-95"
                    >
                        <RotateCcw size={20} />
                        <span>Reset Form</span>
                    </button>
                </div>
            </form>

            <div className="p-8 bg-hospital-50 dark:bg-navy-900/30 border border-hospital-100 dark:border-navy-800 rounded-[32px] flex items-start space-x-4">
                <Info size={24} className="text-hospital-500 shrink-0" />
                <div className="space-y-1">
                    <h4 className="font-bold dark:text-white">Professional Data Accuracy</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Data entered here is processed against standard clinical reference ranges. If any value exceeds normal thresholds, the AI will prioritize them in the results dashboard.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ManualEntry;
