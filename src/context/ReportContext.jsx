import React, { createContext, useContext, useState, useCallback } from 'react';

const ReportContext = createContext();

export const ReportProvider = ({ children }) => {
    const [reports, setReports] = useState([]);
    const [currentReport, setCurrentReport] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [loadingStep, setLoadingStep] = useState(''); // 'uploading', 'ocr', 'ai', ''

    const addReport = useCallback((report) => {
        setReports(prev => [report, ...prev]);
    }, []);

    const simulateProcessing = async (file) => {
        setIsProcessing(true);

        setLoadingStep('Uploading file...');
        await new Promise(r => setTimeout(r, 1000));

        setLoadingStep('Running OCR Engine...');
        await new Promise(r => setTimeout(r, 1500));

        setLoadingStep('Connecting to AI Analysis Engine...');
        await new Promise(r => setTimeout(r, 1000));

        // For actual OCR integration, one would call the backend here with the file
        // For now, we return a mock with a note.
        const mockResult = {
            id: Date.now().toString(),
            fileName: file.name,
            date: new Date().toLocaleDateString(),
            results: [
                { parameter: 'Hemoglobin', value: 14.2, unit: 'g/dL', range: '13.5-17.5', status: 'normal' },
                { parameter: 'WBC Count', value: 11.5, unit: '10^3/uL', range: '4.5-11.0', status: 'high' }
            ],
            aiInsight: "OCR simulation completed. For full AI diagnosis, please use the Manual Entry form to provide precise parameters to the AI model."
        };

        addReport(mockResult);
        setCurrentReport(mockResult);
        setIsProcessing(false);
        setLoadingStep('');
        return mockResult;
    };

    return (
        <ReportContext.Provider value={{
            reports,
            addReport,
            currentReport,
            setCurrentReport,
            isProcessing,
            loadingStep,
            simulateProcessing
        }}>
            {children}
        </ReportContext.Provider>
    );
};

export const useReports = () => {
    const context = useContext(ReportContext);
    if (!context) throw new Error('useReports must be used within a ReportProvider');
    return context;
};
