import { useEffect, useRef } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import type { editor as MonacoEditor } from "monaco-editor";
import type { SupportedLanguage, RemoteCursor } from "../../types/meeting";
import LanguageSelector from "./LanguageSelector";

type CodeEditorProps = {
  code: string;
  language: SupportedLanguage;
  onChange: (code: string) => void;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onSave: () => void;
  onCursorMove?: (line: number, column: number) => void;
  remoteCursors?: RemoteCursor[];
  readOnly?: boolean;
};

export default function CodeEditor({
  code,
  language,
  onChange,
  onLanguageChange,
  onSave,
  onCursorMove,
  remoteCursors = [],
  readOnly = false,
}: CodeEditorProps) {
  const editorRef = useRef<MonacoEditor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof import("monaco-editor") | null>(null);
  const decorationIdsRef = useRef<string[]>([]);
  const onCursorMoveRef = useRef(onCursorMove);
  onCursorMoveRef.current = onCursorMove;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        onSave();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onSave]);

  const handleMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    editor.onDidChangeCursorPosition((e) => {
      onCursorMoveRef.current?.(
        e.position.lineNumber,
        e.position.column
      );
    });
  };

  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    if (!editor || !monaco) return;

    const decorations = remoteCursors.map((c) => ({
      range: new monaco.Range(c.line, c.column, c.line, c.column),
      options: {
        className: "remote-cursor-line",
        before: {
          content: ` ${c.name}`,
          inlineClassName: "remote-cursor-label",
          attachedData: c.color,
        },
        overviewRuler: {
          color: c.color,
          position: monaco.editor.OverviewRulerLane.Right,
        },
      },
    }));

    decorationIdsRef.current = editor.deltaDecorations(
      decorationIdsRef.current,
      decorations
    );
  }, [remoteCursors]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-700">
      <style>{`
        .remote-cursor-line {
          border-left: 2px solid #60a5fa;
        }
        .remote-cursor-label {
          background: #3b82f6;
          color: white;
          font-size: 11px;
          padding: 1px 4px;
          border-radius: 3px;
          margin-right: 4px;
        }
      `}</style>
      <div className="flex items-center justify-between border-b border-gray-700 bg-gray-800 px-4 py-2">
        <LanguageSelector language={language} onChange={onLanguageChange} />
        <span className="text-xs text-gray-500">Ctrl+S to save</span>
      </div>
      <div className="relative flex-1">
        <Editor
          height="100%"
          language={language === "cpp" ? "cpp" : language}
          value={code}
          onChange={(value) => onChange(value ?? "")}
          onMount={handleMount}
          theme="vs-dark"
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            readOnly,
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}
