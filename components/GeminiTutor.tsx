import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Sparkles, X, Loader2, BookOpen } from 'lucide-react';

interface GeminiTutorProps {
  topic: string;
  context: string;
  isOpen: boolean;
  onClose: () => void;
}

const GeminiTutor: React.FC<GeminiTutorProps> = ({ topic, context, isOpen, onClose }) => {
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchExplanation = async () => {
    if (!process.env.API_KEY) {
      setError("No API Key found. Please configure the environment.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Using gemini-3-flash-preview as it's a basic text task suitable for tutoring
      const model = "gemini-3-flash-preview"; 
      
      const prompt = `
        Explain the concept of "${topic}" in the context of "${context}" for a software engineer.
        Keep it concise (under 150 words). 
        Provide one practical example or analogy.
        Format with Markdown.
      `;

      const result = await ai.models.generateContent({
        model: model,
        contents: prompt,
      });

      setResponse(result.text || "No explanation returned.");
    } catch (err) {
      setError("Failed to fetch explanation. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch immediately when opened if no response yet
  React.useEffect(() => {
    if (isOpen && !response && !loading) {
      fetchExplanation();
    }
  }, [isOpen, topic]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-lg shadow-xl max-w-lg w-full border border-slate-200 dark:border-slate-700 flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-slate-100">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            AI Tutor: {topic}
          </h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
              <p className="text-sm text-slate-500">Generating explanation...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-red-600 bg-red-50 dark:bg-red-900/20 rounded-md">
              {error}
            </div>
          ) : (
            <div className="prose dark:prose-invert prose-sm max-w-none">
             {/* Simple markdown rendering by splitting newlines for basic formatting */}
             {response?.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
             ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 rounded-b-lg flex justify-end">
             <button 
                onClick={fetchExplanation}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700"
             >
                <BookOpen className="w-4 h-4" />
                Regenerate
             </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiTutor;
