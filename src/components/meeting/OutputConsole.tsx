import { X } from "lucide-react";
import type { CodeExecutionResult } from "../../types/meeting";

type OutputConsoleProps = {
  result: CodeExecutionResult | null;
  isOpen: boolean;
  onClose: () => void;
};

export default function OutputConsole({ result, isOpen, onClose }: OutputConsoleProps) {
  if (!isOpen) return null;

  return (
    <div className="border-t border-gray-700 bg-gray-900">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-gray-300">Output</span>
          {result && (
            <span
              className={`rounded px-2 py-0.5 text-xs font-medium ${
                result.success
                  ? "bg-green-600/20 text-green-400"
                  : "bg-red-600/20 text-red-400"
              }`}
            >
              {result.status}
            </span>
          )}
          {result?.time && (
            <span className="text-xs text-gray-500">Time: {result.time}s</span>
          )}
          {result?.memory && (
            <span className="text-xs text-gray-500">Memory: {result.memory} KB</span>
          )}
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white">
          <X size={16} />
        </button>
      </div>
      <div className="max-h-40 overflow-y-auto p-4 font-mono text-sm">
        {!result && (
          <p className="text-gray-500">Run code to see output...</p>
        )}
        {result?.stdout && (
          <pre className="whitespace-pre-wrap text-green-300">{result.stdout}</pre>
        )}
        {result?.stderr && (
          <pre className="whitespace-pre-wrap text-red-400">{result.stderr}</pre>
        )}
        {result?.compile_output && (
          <pre className="whitespace-pre-wrap text-yellow-400">
            {result.compile_output}
          </pre>
        )}
      </div>
    </div>
  );
}
