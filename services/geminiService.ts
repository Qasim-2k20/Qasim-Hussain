
import { GoogleGenAI } from "@google/genai";
import { ModelType } from "../types";

export const generateStoryImage = async (
  prompt: string,
  modelType: ModelType = ModelType.FLASH,
  aspectRatio: "1:1" | "4:3" | "16:9" | "9:16" = "1:1",
  imageSize: "1K" | "2K" | "4K" = "1K"
): Promise<string> => {
  // Creating a new instance right before the call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const config: any = {
      imageConfig: {
        aspectRatio,
      }
    };

    if (modelType === ModelType.PRO) {
      config.imageConfig.imageSize = imageSize;
      // For image generation models (gemini-3-pro-image-preview), the tool name is google_search
      config.tools = [{ google_search: {} }];
    }

    const response = await ai.models.generateContent({
      model: modelType,
      contents: {
        parts: [{ text: prompt }]
      },
      config
    });

    // Iterating through the parts of the response to find the generated image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response");
  } catch (error: any) {
    // Reset key selection state if the API key is invalid or not found
    if (error.message?.includes("Requested entity was not found")) {
      throw new Error("API_KEY_ERROR");
    }
    throw error;
  }
};
