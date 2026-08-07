import React from "react";

const Loader = () => {
    return (
        <div class="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-4 transition-colors duration-300">
            {/* Spinning Indicator circle */}
            <div class="w-12 h-12 border-4 border-slate-200 dark:border-slate-800 border-t-blue-600 rounded-full animate-spin"></div>
            
            <p class="text-sm font-extrabold text-slate-500 dark:text-slate-400 tracking-wide uppercase animate-pulse">
                Synchronizing data...
            </p>
        </div>
    );
};

export default Loader;
//
