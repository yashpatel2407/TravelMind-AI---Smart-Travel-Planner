import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const NotFound = () => {
    return (
        <div class="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-all duration-300">

            <main class="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
                {/* Background glow effects */}
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl z-0 pointer-events-none"></div>
                
                <div class="relative z-10 space-y-6 max-w-md animate-fade-in">
                    {/* Visual compass/globe indicator */}
                    <div class="w-24 h-24 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto text-5xl border-2 border-dashed border-blue-500/30 animate-spin [animation-duration:15s]">
                        🧭
                    </div>

                    <h1 class="text-7xl sm:text-8xl font-black tracking-tighter text-blue-600 dark:text-blue-500">
                        404
                    </h1>
                    
                    <div class="space-y-2">
                        <h2 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Lost in Transit
                        </h2>
                        <p class="text-sm text-slate-500 dark:text-slate-450 leading-relaxed font-semibold">
                            The coordinates you requested do not exist in our flight paths. Let's redirect you back to a planned route.
                        </p>
                    </div>

                    <div class="pt-4">
                        <Link
                            to="/"
                            class="px-6 py-3.5 bg-blue-600 hover:bg-blue-750 text-white font-extrabold rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all text-sm inline-flex items-center gap-2 active:scale-95"
                        >
                            <span>✈️</span> Return to Dashboard
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default NotFound;
//
