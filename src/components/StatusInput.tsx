import React from 'react';
import { Eye, Lock } from 'lucide-react';

interface StatusInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  isActive: boolean; // isPrivate state ko control karega
  onStatusChange: (status: boolean) => void;
}

const StatusInput = ({ 
  label, 
  isActive, 
  onStatusChange, 
  placeholder, 
  ...props 
}: StatusInputProps) => {
  return (
    <div className="w-full space-y-2">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400/80 transition-colors">
        {label}
      </label>
      
      <div className="relative flex items-center rounded-xl transition-all duration-200">
       
        <label className="w-full text-sm text-left transition-all duration-200 py-3.5 pl-4 pr-10 flex items-center justify-between cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 rounded-xl backdrop-blur-md border
          bg-white/70 dark:bg-gray-900/40 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-700"
        >
          <span className="text-sm truncate">{placeholder}</span>
        </label>
        {/* Right side modern glass toggle container */}
        <div className="absolute right-2 flex items-center space-x-1 p-1 rounded-lg backdrop-blur-sm border
          bg-gray-100/80 dark:bg-slate-900/80 
          border-gray-200/60 dark:border-slate-800/60"
        >
          
          {/* Public Option */}
          <button
            type="button"
            onClick={() => onStatusChange(false)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
              !isActive 
                ? 'bg-blue-600/10 dark:bg-blue-600/20 border border-blue-500/20 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 shadow-sm shadow-blue-500/5' 
                : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 hover:bg-black/[0.03] dark:hover:bg-white/5'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Public</span>
          </button>
          
          {/* Private Option */}
          <button
            type="button"
            onClick={() => onStatusChange(true)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
              isActive 
                ? 'bg-amber-600/10 dark:bg-amber-600/20 border border-amber-500/20 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 shadow-sm shadow-amber-500/5' 
                : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 hover:bg-black/[0.03] dark:hover:bg-white/5'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Private</span>
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default StatusInput;