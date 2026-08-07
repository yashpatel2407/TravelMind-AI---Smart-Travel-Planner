import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("[ErrorBoundary] React component crashed:", error, errorInfo);
        this.setState({ errorInfo });
    }

    handleReload = () => {
        window.location.reload();
    };

    handleReset = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
                    <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl animate-fade-in">
                        <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/30 text-rose-400 mx-auto flex items-center justify-center text-3xl font-black shadow-inner">
                            ⚠️
                        </div>
                        
                        <div className="space-y-2">
                            <h2 className="text-xl font-black text-white">Something Went Wrong</h2>
                            <p className="text-xs text-slate-400 leading-relaxed font-medium">
                                The application encountered an unexpected runtime error. We've logged this details to prevent a complete blank screen.
                            </p>
                        </div>

                        {this.state.error && (
                            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left overflow-x-auto space-y-1">
                                <span className="text-[10px] font-black text-rose-400 uppercase tracking-wider block">Error Trace</span>
                                <code className="text-[11px] text-slate-300 font-mono block whitespace-pre-wrap">
                                    {this.state.error?.toString()}
                                </code>
                            </div>
                        )}

                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={this.handleReset}
                                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition-colors"
                            >
                                Try Again
                            </button>
                            <button
                                onClick={this.handleReload}
                                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs shadow-md shadow-blue-500/20 transition-all"
                            >
                                Reload App 🔄
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
