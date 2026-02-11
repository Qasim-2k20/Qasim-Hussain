
export enum ModelType {
  FLASH = 'gemini-2.5-flash-image',
  PRO = 'gemini-3-pro-image-preview'
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface StoryPage {
  image: GeneratedImage;
  caption: string;
}

// Fixed declaration for aistudio to match expected AIStudio type and modifiers
export interface AIStudio {
  hasSelectedApiKey: () => Promise<boolean>;
  openSelectKey: () => Promise<void>;
}

declare global {
  interface Window {
    // Using readonly and the named interface AIStudio to match existing global declarations
    readonly aistudio: AIStudio;
  }
}
