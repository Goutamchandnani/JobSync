import React, { useState } from 'react';
import Layout from './layouts/Layout';
import InputSection from './components/InputSection';
import OutputSection from './components/OutputSection';
import TipsPanel from './components/TipsPanel';
import { optimizeResume } from './services/aiService';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

function App() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [provider, setProvider] = useState('google');

  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleOptimize = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!resume.trim() || !jobDescription.trim() || !apiKey.trim()) {
        throw new Error("Please fill in all fields and provide an API Key.");
      }

      const optimizationResult = await optimizeResume(resume, jobDescription, apiKey, provider);
      setResult(optimizationResult);

      // Scroll to result
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);

    } catch (err) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result?.optimized_resume) {
      navigator.clipboard.writeText(result.optimized_resume);
      // Optional: Show toast
    }
  };

  const handleDownload = () => {
    if (result?.optimized_resume) {
      const element = document.createElement("a");
      const file = new Blob([result.optimized_resume], { type: 'text/markdown' });
      element.href = URL.createObjectURL(file);
      element.download = "optimized-resume.md";
      document.body.appendChild(element); // Required for this to work in FireFox
      element.click();
      document.body.removeChild(element);
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear all inputs and results?")) {
      setResume('');
      setJobDescription('');
      setResult(null);
      setError(null);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-6">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Build Your ATS-Ready Resume</h2>
            <p className="text-slate-600">
              Tailor your resume to specific job descriptions using AI. Increase your chances of passing automated screenings with a 95%+ compatibility score.
            </p>
          </div>

          <InputSection
            resume={resume}
            setResume={setResume}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            apiKey={apiKey}
            setApiKey={setApiKey}
            provider={provider}
            setProvider={setProvider}
            onOptimize={handleOptimize}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 text-red-700 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Optimization Failed</h4>
                <p className="text-sm opacity-90">{error}</p>
              </div>
            </div>
          )}

          <div id="result-section">
            <OutputSection
              result={result}
              onCopy={handleCopy}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <TipsPanel />

          <div className="bg-indigo-900 rounded-xl p-6 text-white text-center">
            <h3 className="font-bold mb-2">Safe & Secure</h3>
            <p className="text-sm text-indigo-200">
              Your data is processed locally in your browser session. We store NO resumes, job descriptions, or API keys.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;
