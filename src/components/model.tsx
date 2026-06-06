import React from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) => {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-1000 flex items-center justify-center">

      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Box */}
      <div className="relative w-[95%] max-w-2xl rounded-3xl bg-white dark:bg-gray-900 shadow-2xl animate-in fade-in zoom-in duration-300">

        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 px-6 py-4">

          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  );
};

export default Modal;