import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
    return (
        <div class="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-6 transition-colors duration-300">
            <div class="w-20 h-20 bg-rose-500/10 border border-rose-500/20 rounded-full flex items-center justify-center text-4xl">
                🚫
            </div>
            
            <div class="space-y-2">
                <h1 class="text-2xl font-black text-slate-900 dark:text-white">
                    Access Denied
                </h1>
                <p class="text-sm font-semibold text-slate-500 dark:text-slate-400 max-w-sm">
                    You do not have the required permissions to view this resource. Contact your site administrator for role upgrades.
                </p>
            </div>

            <Link
                to="/dashboard"
                class="px-6 py-2.5 bg-blue-600 hover:bg-blue-750 text-white font-extrabold rounded-xl shadow-md transition-colors text-sm"
            >
                Return to Dashboard
            </Link>
        </div>
    );
};

export default Unauthorized;
//
