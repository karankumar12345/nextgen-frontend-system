import type { SupportedLanguage } from "../../types/meeting";
import { LANGUAGE_OPTIONS } from "../../types/meeting";

type LanguageSelectorProps = {
  language: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
};

export default function LanguageSelector({
  language,
  onChange,
}: LanguageSelectorProps) {
  return (
    <select
      value={language}
      onChange={(e) => onChange(e.target.value as SupportedLanguage)}
      className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white focus:border-blue-500 focus:outline-none"
    >
      {LANGUAGE_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
