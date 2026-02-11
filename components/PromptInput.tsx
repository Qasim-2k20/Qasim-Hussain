
import React, { useState } from 'react';
import { ModelType } from '../types';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  initialValue: string;
  model: ModelType;
  onModelChange: (model: ModelType) => void;
  hasProKey: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ 
  onGenerate, 
  isGenerating, 
  initialValue, 
  model, 
  onModelChange,
  hasProKey
}) => {
  const [prompt, setPrompt] = useState(initialValue);

  return (
    <div className="space-y-6">
      <div className="relative">
        <textarea
          className="w-full h-32 p-4 bg-orange-50/50 rounded-2xl border-2 border-orange-100 focus:border-orange-300 focus:outline-none text-gray-700 resize-none text-lg leading-relaxed transition-all"
          placeholder="Imagine something magical..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <div className="absolute bottom-3 right-3 text-xs text-orange-300 pointer-events-none">
          {prompt.length} characters
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto">
          <button
            onClick={() => onModelChange(ModelType.FLASH)}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all ${
              model === ModelType.FLASH 
              ? 'bg-white text-orange-600 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <i className="fas fa-bolt mr-2"></i>
            Fast
          </button>
          <button
            onClick={() => onModelChange(ModelType.PRO)}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center ${
              model === ModelType.PRO 
              ? 'bg-white text-purple-600 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <i className="fas fa-star mr-2 text-yellow-500"></i>
            Pro (HQ)
            {!hasProKey && <i className="fas fa-key ml-2 text-xs opacity-50"></i>}
          </button>
        </div>

        <button
          onClick={() => onGenerate(prompt)}
          disabled={isGenerating || !prompt.trim()}
          className={`w-full md:w-auto px-10 py-4 rounded-2xl font-bold text-white text-lg transition-all flex items-center justify-center gap-3 custom-shadow ${
            isGenerating || !prompt.trim()
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isGenerating ? (
            <>
              <i className="fas fa-circle-notch animate-spin"></i>
              Drawing...
            </>
          ) : (
            <>
              <i className="fas fa-palette"></i>
              Create Magic
            </>
          )}
        </button>
      </div>

      {model === ModelType.PRO && (
        <p className="text-xs text-purple-500 bg-purple-50 p-2 rounded-lg border border-purple-100 flex items-start gap-2">
          <i className="fas fa-info-circle mt-0.5"></i>
          <span>The Pro model generates high-quality 1K images and requires a selected API key. You will be prompted if one isn't active.</span>
        </p>
      )}
    </div>
  );
};

export default PromptInput;
