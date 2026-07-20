import React from "react";
import { Link } from "react-router-dom";
import { School, Home, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
      <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-8 sm:p-12 rounded-3xl shadow-xl">
        
        {/* Visual Cue Icon */}
        <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-full w-fit mx-auto shadow-md animate-bounce">
          <AlertCircle className="h-12 w-12" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-5xl tracking-tight text-slate-900 dark:text-white">
            404
          </h1>
          <h2 className="font-display font-bold text-lg sm:text-xl text-slate-800 dark:text-slate-200">
            Page Not Found
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
            The page you are seeking does not exist or has been relocated by the administration registrar office. Let's redirect you safely.
          </p>
        </div>

        {/* Action Link button */}
        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-semibold shadow-md transition-all hover:-translate-y-0.5"
          >
            <Home className="h-4 w-4" />
            <span>Go back to Home</span>
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 hover:dark:bg-slate-700 text-xs font-semibold transition-all hover:-translate-y-0.5"
          >
            <School className="h-4 w-4" />
            <span>Go to Admin Login</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
