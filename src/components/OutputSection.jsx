import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Download, Copy, RefreshCw, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

const OutputSection = ({ result, onCopy, onDownload, onReset }) => {
    if (!result) return null;

    const { optimized_resume, ats_score, keywords_matched, keywords_total, changes_summary, missing_requirements, score_explanation } = result;

    const matchPercentage = Math.round((keywords_matched.length / keywords_total) * 100) || 0;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Score & Controls Header */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* ATS Score Card */}
                <Card className="md:col-span-1 bg-white border-indigo-100 shadow-md">
                    <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                        <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">ATS Compatibility Score</h3>
                        <div className="relative flex items-center justify-center w-32 h-32">
                            <svg className="transform -rotate-90 w-32 h-32">
                                <circle
                                    className="text-slate-100"
                                    strokeWidth="8"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="58"
                                    cx="64"
                                    cy="64"
                                />
                                <circle
                                    className={clsx(
                                        "transition-all duration-1000 ease-out",
                                        ats_score >= 90 ? "text-green-500" : ats_score >= 70 ? "text-yellow-500" : "text-red-500"
                                    )}
                                    strokeWidth="8"
                                    strokeDasharray={365}
                                    strokeDashoffset={365 - (365 * ats_score) / 100}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="58"
                                    cx="64"
                                    cy="64"
                                />
                            </svg>
                            <span className={clsx(
                                "absolute text-4xl font-bold",
                                ats_score >= 90 ? "text-green-600" : ats_score >= 70 ? "text-yellow-600" : "text-red-600"
                            )}>
                                {ats_score}%
                            </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">{score_explanation}</p>
                    </CardContent>
                </Card>

                {/* Keyword Stats */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base">Keyword Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-slate-600">Keywords Matched</span>
                            <span className="text-sm font-bold text-indigo-600">{keywords_matched.length} / {keywords_total}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2.5 mb-6">
                            <div
                                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-1000"
                                style={{ width: `${matchPercentage}%` }}
                            ></div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Matched Keywords</h4>
                                <div className="flex flex-wrap gap-2">
                                    {keywords_matched.map((kw, i) => (
                                        <span key={i} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                                            <CheckCircle className="w-3 h-3 mr-1" /> {kw}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {missing_requirements && missing_requirements.length > 0 && (
                                <div>
                                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Missing / Gaps</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {missing_requirements.map((req, i) => (
                                            <span key={i} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-red-50 text-red-700 border border-red-100">
                                                <XCircle className="w-3 h-3 mr-1" /> {req}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Optimized Resume Display */}
            <Card className="overflow-hidden border-indigo-200 ring-1 ring-indigo-50">
                <div className="bg-indigo-50/50 px-6 py-4 border-b border-indigo-100 flex items-center justify-between flex-wrap gap-4">
                    <h2 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
                        <SparklesIcon /> Optimized Resume
                    </h2>
                    <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" onClick={onCopy} title="Copy to Clipboard">
                            <Copy className="w-4 h-4 mr-2" /> Copy
                        </Button>
                        <Button variant="secondary" size="sm" onClick={onDownload} title="Download as .txt">
                            <Download className="w-4 h-4 mr-2" /> Download
                        </Button>
                        <Button variant="ghost" size="sm" onClick={onReset} className="text-slate-400 hover:text-red-500">
                            <RefreshCw className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
                <CardContent className="p-8 bg-white min-h-[500px]">
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600 prose-li:text-slate-600">
                        <ReactMarkdown>{optimized_resume}</ReactMarkdown>
                    </div>
                </CardContent>
            </Card>

            {/* Changes Summary */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base text-slate-700">Optimization Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {changes_summary.map((change, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                                {change}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
};

// Helper icon component
const SparklesIcon = () => (
    <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

export default OutputSection;
