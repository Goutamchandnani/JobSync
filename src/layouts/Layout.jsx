import React from 'react';
import { FileText, Github, Linkedin } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <FileText className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            JobSync
                        </h1>
                    </div>
                    <nav className="flex items-center gap-4">
                        <a
                            href="https://github.com/Goutamchandnani/JobSync"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-indigo-600 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center space-y-2">
                    <p className="flex items-center gap-2 text-slate-400">
                        Built with love by <span className="text-white font-medium">Goutam Chandnani</span>
                    </p>
                    <a
                        href="https://www.linkedin.com/in/goutamchandnani/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-[#0077b5] transition-colors"
                        aria-label="LinkedIn Profile"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
