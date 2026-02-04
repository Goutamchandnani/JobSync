import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

const InputSection = ({
    resume,
    setResume,
    jobDescription,
    setJobDescription,
    apiKey,
    setApiKey,
    provider,
    setProvider,
    onOptimize,
    isLoading
}) => {
    const [showApiKey, setShowApiKey] = useState(false);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Resume Input - Left Side */}
            <div className="space-y-6">
                <Card className="h-full flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                            Current Resume
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <textarea
                            className="flex-1 w-full min-h-[300px] p-4 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm resize-none"
                            placeholder="Paste your current resume here..."
                            value={resume}
                            onChange={(e) => setResume(e.target.value)}
                        />
                        <div className="mt-2 text-right text-xs text-slate-400">
                            {resume.length} characters
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* JD & Controls - Right Side */}
            <div className="space-y-6 flex flex-col">
                <Card className="flex-1 flex flex-col">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                            Job Description
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <textarea
                            className="flex-1 w-full min-h-[200px] p-4 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm resize-none"
                            placeholder="Paste the job description here..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                        />
                        <div className="mt-2 text-right text-xs text-slate-400">
                            {jobDescription.length} characters
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                            AI Configuration
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Provider Selection */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Select AI Provider
                            </label>
                            <select
                                value={provider}
                                onChange={(e) => setProvider(e.target.value)}
                                className="w-full h-10 px-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white"
                            >
                                <option value="google">Google Gemini</option>
                                <option value="openai">OpenAI (GPT-4)</option>
                                <option value="anthropic">Anthropic (Claude)</option>
                            </select>
                        </div>

                        {/* API Key Input */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                {provider === 'google' ? 'Google API Key' : provider === 'openai' ? 'OpenAI API Key' : 'Anthropic API Key'}
                            </label>
                            <div className="relative">
                                <input
                                    type={showApiKey ? "text" : "password"}
                                    className="w-full h-10 pl-3 pr-10 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                    placeholder={`Enter your ${provider === 'google' ? 'Gemini' : provider === 'openai' ? 'OpenAI' : 'Anthropic'} API key`}
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 focus:outline-none"
                                    onClick={() => setShowApiKey(!showApiKey)}
                                >
                                    {showApiKey ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            <p className="mt-1 text-xs text-slate-500 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                                Key stored in browser session only. Never sent to our servers.
                            </p>
                        </div>

                        <Button
                            className="w-full h-12 text-lg shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all mt-2"
                            onClick={onOptimize}
                            disabled={!resume.trim() || !jobDescription.trim() || !apiKey.trim()}
                            isLoading={isLoading}
                        >
                            <Sparkles className="w-5 h-5 mr-2" />
                            Optimize Resume
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default InputSection;
