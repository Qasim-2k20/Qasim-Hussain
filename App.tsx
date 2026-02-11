
import React, { useState, useEffect } from 'react';
import { ModelType, GeneratedImage, StoryPage } from './types';
import { generateStoryImage } from './services/geminiService';
import Header from './components/Header';
import ImageDisplay from './components/ImageDisplay';
import PromptInput from './components/PromptInput';

const App: React.FC = () => {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState<ModelType>(ModelType.FLASH);
  const [hasProKey, setHasProKey] = useState(false);

  // Default prompt for initial state or placeholder
  const initialPrompt = "A cute cartoon-style kitten sitting on a kitchen floor, looking curiously at a bowl of fresh milk placed on the ground, big expressive eyes, soft pastel colors, children’s storybook illustration, bright and cheerful mood, simple background";

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasProKey(hasKey);
      }
    };
    checkKey();
  }, []);

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true);
    setError(null);

    if (model === ModelType.PRO && !hasProKey) {
      try {
        await window.aistudio.openSelectKey();
        setHasProKey(true);
      } catch (err) {
        setError("Please select an API key to use the Pro model.");
        setIsGenerating(false);
        return;
      }
    }

    try {
      const imageUrl = await generateStoryImage(prompt, model);
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt: prompt,
        timestamp: Date.now()
      };
      setImages(prev => [newImage, ...prev]);
    } catch (err: any) {
      if (err.message === "API_KEY_ERROR") {
        setError("The API key is invalid. Please select a valid key.");
        setHasProKey(false);
      } else {
        setError("Oops! Something went wrong while drawing your story. Please try again.");
      }
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 mt-8 space-y-12">
        <section className="bg-white rounded-3xl p-6 md:p-8 custom-shadow border-4 border-dashed border-orange-200">
          <h2 className="text-3xl text-orange-600 mb-6 text-center">What should we draw today?</h2>
          <PromptInput 
            onGenerate={handleGenerate} 
            isGenerating={isGenerating} 
            initialValue={initialPrompt}
            model={model}
            onModelChange={setModel}
            hasProKey={hasProKey}
          />
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i>
              <span>{error}</span>
            </div>
          )}
        </section>

        <section className="space-y-8">
          <h2 className="text-3xl text-blue-600 text-center">Our Gallery of Wonders</h2>
          
          {images.length === 0 && !isGenerating ? (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
              <i className="fas fa-magic text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg italic">Your storybook is empty. Let's start creating!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {isGenerating && (
                <div className="animate-pulse bg-white rounded-3xl p-4 custom-shadow aspect-square flex flex-col items-center justify-center space-y-4 border-4 border-dashed border-blue-200">
                  <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-blue-500 font-medium text-center px-4">Whiskers is painting your story... <br/><span className="text-xs text-gray-400 italic">This usually takes a few seconds</span></p>
                </div>
              )}
              {images.map(image => (
                <ImageDisplay key={image.id} image={image} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-4 z-50">
        <div className="max-w-xl mx-auto flex justify-around items-center">
          <button className="flex flex-col items-center text-orange-500">
            <i className="fas fa-home text-xl"></i>
            <span className="text-xs mt-1">Home</span>
          </button>
          <button className="flex flex-col items-center text-gray-400 hover:text-orange-500 transition-colors">
            <i className="fas fa-book-open text-xl"></i>
            <span className="text-xs mt-1">My Stories</span>
          </button>
          <button className="flex flex-col items-center text-gray-400 hover:text-orange-500 transition-colors">
            <i className="fas fa-cog text-xl"></i>
            <span className="text-xs mt-1">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;
