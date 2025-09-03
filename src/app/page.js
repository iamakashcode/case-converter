"use client"
import { useState, useRef } from "react";

function capitalizeWords(str) {
  return str.replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

function sentenceCase(str) {
  return str
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, function (c) {
      return c.toUpperCase();
    });
}



export default function Home() {
  const [text, setText] = useState("");
  const [showToast, setShowToast] = useState(false);
  const toastTimeout = useRef(null);

  const handleUppercase = () => setText(text.toUpperCase());
  const handleLowercase = () => setText(text.toLowerCase());
  const handleCapitalize = () => setText(capitalizeWords(text));
  const handleSentenceCase = () => setText(sentenceCase(text));
  const handleClear = () => setText("");

  const handleCopy = async () => {
    if (text.trim() === "") return;
    try {
      await navigator.clipboard.writeText(text);
      setShowToast(true);
      if (toastTimeout.current) clearTimeout(toastTimeout.current);
      toastTimeout.current = setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      // fallback or error handling
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 px-2">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center animate-fade-in">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center select-none">
          Case Converter
        </h1>
        <textarea
          className="w-full h-40 md:h-52 resize-none rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition outline-none p-4 text-gray-800 text-base mb-6 bg-gray-50"
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
        />
        <div className="w-full flex flex-wrap gap-3 justify-center mb-4">
          <button
            onClick={handleUppercase}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-all duration-150 active:scale-95"
          >
            UPPERCASE
          </button>
          <button
            onClick={handleLowercase}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-all duration-150 active:scale-95"
          >
            lowercase
          </button>
          <button
            onClick={handleCapitalize}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-all duration-150 active:scale-95"
          >
            Capitalize Case
          </button>
          <button
            onClick={handleSentenceCase}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition-all duration-150 active:scale-95"
          >
            Sentence case
          </button>
        </div>
        <div className="w-full flex gap-3 justify-center">
          <button
            onClick={handleCopy}
            className={`flex-1 bg-gray-100 text-blue-700 px-4 py-2 rounded-lg shadow hover:bg-blue-200 transition-all duration-150 active:scale-95 border border-blue-200 ${text.trim() === "" ? "opacity-50 cursor-not-allowed" : ""
              }`}
            disabled={text.trim() === ""}
          >
            Copy to Clipboard
          </button>
          <button
            onClick={handleClear}
            className={`flex-1 bg-gray-100 text-blue-700 px-4 py-2 rounded-lg shadow hover:bg-blue-200 transition-all duration-150 active:scale-95 border border-blue-200 ${text.trim() === "" ? "opacity-50 cursor-not-allowed" : ""
              }`}
            disabled={text.trim() === ""}
          >
            Clear Text
          </button>
        </div>
      </div>
      {showToast && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in-up z-50">
          Copied to clipboard!
        </div>
      )}
      <style jsx global>{`
            @keyframes fade-in {
              from { opacity: 0; transform: scale(0.98);}
              to { opacity: 1; transform: scale(1);}
            }
            .animate-fade-in {
              animation: fade-in 0.5s;
            }
            @keyframes fade-in-up {
              from { opacity: 0; transform: translateY(20px);}
              to { opacity: 1; transform: translateY(0);}
            }
            .animate-fade-in-up {
              animation: fade-in-up 0.4s;
            }
          `}</style>
    </div>
  );
}
