import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Info, Lightbulb, CheckCircle2 } from 'lucide-react';

const TipsPanel = () => {
    return (
        <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-100">
            <CardHeader>
                <CardTitle className="text-indigo-900 flex items-center gap-2 text-base">
                    <Info className="w-5 h-5" /> How to Use
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <span className="bg-indigo-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">1</span>
                        Paste Materials
                    </h4>
                    <p className="text-sm text-slate-600 pl-7">
                        Copy your current resume (text content) and the full job description into the respective text areas.
                    </p>
                </div>

                <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <span className="bg-indigo-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">2</span>
                        Choose AI Provider
                    </h4>
                    <p className="text-sm text-slate-600 pl-7">
                        Select Google Gemini, OpenAI (GPT-4), or Anthropic (Claude). This tool runs entirely in your browser - your API key is safe and never stored permanently.
                    </p>
                </div>

                <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                        <span className="bg-indigo-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">3</span>
                        Optimize
                    </h4>
                    <p className="text-sm text-slate-600 pl-7">
                        Click "Optimize Resume" and wait for the AI to rewrite your content, focusing on ATS keywords, strong action verbs, and better formatting.
                    </p>
                </div>

                <div className="pt-4 border-t border-indigo-100">
                    <h4 className="text-sm font-semibold text-indigo-800 flex items-center gap-2 mb-2">
                        <Lightbulb className="w-4 h-4" /> Pro Tips
                    </h4>
                    <ul className="space-y-2">
                        {[
                            "Review the 'Missing Keywords' section to fill gaps.",
                            "Use 'Side-by-Side' check if you want to compare changes (coming soon).",
                            "Always proofread the AI output before applying."
                        ].map((tip, i) => (
                            <li key={i} className="text-xs text-slate-600 flex items-start gap-1.5">
                                <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                                {tip}
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
};

export default TipsPanel;
