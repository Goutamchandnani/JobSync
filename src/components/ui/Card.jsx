import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Card = ({ className, children, ...props }) => {
    return (
        <div
            className={cn("bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden", className)}
            {...props}
        >
            {children}
        </div>
    );
};

const CardHeader = ({ className, children, ...props }) => {
    return (
        <div className={cn("px-6 py-4 border-b border-slate-100", className)} {...props}>
            {children}
        </div>
    );
};

const CardTitle = ({ className, children, ...props }) => {
    return (
        <h3 className={cn("text-lg font-semibold text-slate-800", className)} {...props}>
            {children}
        </h3>
    );
};

const CardContent = ({ className, children, ...props }) => {
    return (
        <div className={cn("p-6", className)} {...props}>
            {children}
        </div>
    );
};

export { Card, CardHeader, CardTitle, CardContent };
