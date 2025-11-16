
// Fix: Import Type for defining a response schema.
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Answer } from '../types';

// Fix: Removed API_KEY constant and warning. API key should be used directly from process.env.
// We create a new instance for each call to ensure the latest API key is used,
// especially in environments where it might be updated dynamically.
// Fix: Initialize GoogleGenAI with process.env.API_KEY directly as per guidelines.
const getAi = () => new GoogleGenAI({ apiKey: process.env.API_KEY });


export const generateEsgRecommendations = async (questions: Question[], answers: Answer[]): Promise<{ recommendations: string[], attention_points: string[] }> => {
    try {
        const ai = getAi();
        const answeredQuestionsText = answers.map(answer => {
            const question = questions.find(q => q.id === answer.questionId);
            const scoreText = ['Não implementado', 'Planejado', 'Parcialmente implementado', 'Totalmente implementado', 'Supera as expectativas'][answer.value - 1];
            return `- ${question?.text}: ${scoreText}`;
        }).join('\n');

        const prompt = `
            Analisando as seguintes respostas de um questionário de avaliação ESG de um fornecedor, onde 1 é a pior nota e 5 é a melhor:

            ${answeredQuestionsText}

            Com base nessas respostas:
            1. Identifique os 3 principais pontos de atenção (riscos ou fraquezas) em termos de ESG.
            2. Forneça 3 recomendações claras e acionáveis para que o fornecedor melhore seu desempenho ESG.

            Formate a resposta como um objeto JSON com duas chaves: "attention_points" e "recommendations". Cada chave deve conter um array de strings.
            Exemplo de formato:
            {
              "attention_points": [
                "Ponto de atenção 1.",
                "Ponto de atenção 2.",
                "Ponto de atenção 3."
              ],
              "recommendations": [
                "Recomendação 1.",
                "Recomendação 2.",
                "Recomendação 3."
              ]
            }
        `;

        // Fix: Added a response schema to ensure the model returns a valid JSON object.
        const responseSchema = {
            type: Type.OBJECT,
            properties: {
                attention_points: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                },
                recommendations: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                },
            },
        };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                // Fix: Added responseSchema to the config for reliable JSON output.
                responseSchema,
            }
        });
        
        const text = response.text;
        const parsedJson = JSON.parse(text);

        return {
            recommendations: parsedJson.recommendations || [],
            attention_points: parsedJson.attention_points || [],
        };

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return {
            recommendations: ["Erro ao gerar recomendações. Tente novamente.", "Verifique a chave da API e a conexão.", "Contate o suporte se o problema persistir."],
            attention_points: ["Não foi possível analisar os pontos de atenção.", "Ocorreu um erro na análise de IA."]
        };
    }
};