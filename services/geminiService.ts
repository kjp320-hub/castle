import { GoogleGenAI } from "@google/genai";
import { Chapter } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY가 환경 변수에 없습니다.");
  }
  return new GoogleGenAI({ apiKey });
};

export const fetchChapterContent = async (chapter: Chapter): Promise<{ content: string; keyPoints: string[] }> => {
  const ai = getClient();
  
  const prompt = `
    당신은 '용접 야금학(Welding Metallurgy)' 분야의 저명한 교수입니다.
    다음 챕터에 대해 상세하고 교육적인 가이드를 한국어로 작성해 주세요: "${chapter.title}".
    문맥 설명: ${chapter.description}.

    응답은 반드시 다음 두 개의 키를 가진 유효한 JSON 객체여야 합니다:
    1. "content": Markdown 형식의 전체 교육 콘텐츠가 담긴 긴 문자열입니다. 제목(##), 굵은 글씨, 목록 등을 사용하세요. 물리적 원리, 개념적 수식 설명, 산업 현장에서의 관련성 등을 포함하여 600-800 단어 분량으로 작성하세요. (반드시 한국어로 작성)
    2. "keyPoints": 이 챕터의 핵심 요약이나 정의를 담은 문자열 배열입니다 (최대 5개 항목). (반드시 한국어로 작성)

    응답 주위에 \`\`\`json 같은 마크다운 포맷팅을 포함하지 마세요. 순수한 원시 JSON 문자열만 반환하세요.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) throw new Error("콘텐츠가 생성되지 않았습니다.");

    const data = JSON.parse(text);
    return {
      content: data.content || "내용을 불러올 수 없습니다.",
      keyPoints: data.keyPoints || []
    };

  } catch (error) {
    console.error("Error fetching chapter content:", error);
    return {
      content: "## 콘텐츠 로딩 오류\n\n현재 이 챕터의 콘텐츠를 생성할 수 없습니다. API 키나 인터넷 연결을 확인해 주세요.",
      keyPoints: ["데이터 로딩 오류"]
    };
  }
};

export const fetchQuizForChapter = async (chapter: Chapter): Promise<string> => {
  const ai = getClient();
  
  const prompt = `
    용접 야금학 챕터: "${chapter.title}"에 대한 짧은 객관식 퀴즈(3문제)를 만들어 주세요.
    출력 형식은 Markdown이어야 합니다. (반드시 한국어로 작성)
    각 문제에 대해 보기를 제시하고, 바로 정답과 해설을 숨김 처리하거나 아래에 배치하여 사용자가 학습할 수 있게 하세요.
    
    예시 포맷:
    ### 문제 1
    질문 내용...
    - A) 보기 1
    - B) 보기 2
    
    **정답:** B) 왜냐하면...
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "퀴즈를 생성할 수 없습니다.";
  } catch (error) {
    return "퀴즈 생성 중 오류가 발생했습니다.";
  }
};