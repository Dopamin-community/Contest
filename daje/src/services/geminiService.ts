import { GoogleGenAI, Type } from "@google/genai";
import { Curriculum } from "../types";

// Use the API key from environment variables, or fallback to the one provided by the user
const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyCycImIUQDz5c6aVbC11Sg8T5EnXy3o3mU";

let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    if (!API_KEY || API_KEY === "MY_GEMINI_API_KEY") {
      throw new Error("Gemini API Key is missing. Please set GEMINI_API_KEY in the Secrets panel.");
    }
    aiInstance = new GoogleGenAI({ apiKey: API_KEY });
  }
  return aiInstance;
};

export const geminiService = {
  async generateCurriculum(userASkills: string[], userBSkills: string[], goal: string): Promise<Curriculum> {
    const prompt = `
      두 명의 사용자가 재능 스왑을 하려고 합니다.
      사용자 A의 보유 기술: ${userASkills.join(', ')}
      사용자 B의 보유 기술: ${userBSkills.join(', ')}
      학습 목표: ${goal}

      위 정보를 바탕으로 4주간의 맞춤형 커리큘럼을 JSON 형식으로 생성해주세요.
      각 주차별로 주제, 상세 내용, 그리고 추천하는 학습 환경(예: PC가 있는 곳, 조용한 곳 등)을 포함해주세요.
      한국어로 답변해주세요.
    `;

    try {
      const ai = getAI();

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              weeks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    week: { type: Type.NUMBER },
                    topic: { type: Type.STRING },
                    description: { type: Type.STRING },
                    locationRecommendation: { type: Type.STRING },
                  },
                  required: ["week", "topic", "description"],
                },
              },
            },
            required: ["title", "weeks"],
          },
        },
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Error generating curriculum:", error);
      return {
        title: "기본 커리큘럼",
        weeks: [
          { week: 1, topic: "오리엔테이션", description: "서로의 수준 파악 및 목표 설정" },
          { week: 2, topic: "기초 다지기", description: "핵심 개념 학습" },
          { week: 3, topic: "심화 실습", description: "실제 프로젝트 적용" },
          { week: 4, topic: "마무리 및 피드백", description: "결과물 검토 및 향후 계획" },
        ],
      };
    }
  }
};
