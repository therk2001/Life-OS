import { GoogleGenAI } from "@google/genai";

// Fix: Always use process.env.API_KEY directly when initializing GoogleGenAI as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIExplanation = async (question: string, options: string[], correctAnswer: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an AIAPGET Ayurveda expert, explain why "${correctAnswer}" is the correct answer for the following question. Provide references from Samhitas if possible:
      
      Question: ${question}
      Options: ${options.join(', ')}`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    // Fix: Directly access the .text property of GenerateContentResponse
    return response.text;
  } catch (error) {
    console.error("AI Explanation Error:", error);
    return "Could not generate AI explanation at this moment.";
  }
};

export const getRevisionStrategySummary = async (strategyName: string, count: number, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an AIAPGET Ayurveda expert, provide a concise 2-sentence summary explaining the importance of the "${strategyName}" revision strategy for a student who has ${count} items pending in this category. The context is: ${context}. Keep it motivating.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Summary Error:", error);
    return "Regular revision is the key to Ayurveda mastery. Reviewing these topics now will significantly boost your retention.";
  }
};

export const generateStudyNotes = async (subject: string, topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a top-ranking Ayurveda professor creating study notes for the AIAPGET exam. 
      Create concise, high-yield study notes for the chapter: "${topic}" from the subject: "${subject}".
      
      Structure the response using the following format exactly:
      
      **Key Concepts**
      - [Concept 1]
      - [Concept 2]
      
      **Important Shlokas/References**
      - [Reference 1]
      
      **Exam Yield**
      - [Data point 1]
      
      **Mnemonics**
      - [Mnemonic 1] (if applicable)
      
      Keep it structured, easy to read, and focused on entrance exam preparation. Use emojis where relevant to make it engaging. Do not use markdown headers (#), use **Bold** for titles.`,
      config: {
        temperature: 0.5,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Notes Error:", error);
    return "Unable to generate notes at this time. Please check your connection.";
  }
};
