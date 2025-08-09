
import { GoogleGenAI, Type } from "@google/genai";
import type { Decision, Round } from "../types";

const FALLBACK_MESSAGE = "Um memorando se perdeu nos tubos pneumáticos... O resultado da sua decisão não é claro, mas a empresa segue em frente, com as consequências se espalhando silenciosamente pela estrutura corporativa.";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const getNarrativeFeedback = async (
    round: Round,
    decision: Decision,
    investedAmount: number,
): Promise<string> => {
    // A system instruction sets the persona and rules for the AI.
    const systemInstruction = `Você é um mestre de jogo em um jogo de simulação de negócios retrô sobre a Kodak.
Sua função é fornecer feedback narrativo curto, impactante e temático para a decisão do jogador. O feedback deve ter o estilo de um "memo corporativo" ou a observação de um analista de mercado.
O tom deve ser sério, um pouco cínico, e consistente com a estética de um terminal de computador dos anos 80/90.
Seja conciso e responda com no máximo 2 ou 3 frases.
NÃO repita a decisão do jogador. Apenas descreva a consequência ou a reação do mercado/empresa.
NÃO mencione os nomes dos indicadores do jogo (como 'Relevância de Mercado'). Descreva o resultado de forma puramente narrativa.
Responda APENAS com o objeto JSON definido no schema. Não inclua markdown (como \`\`\`json).`;

    // The user prompt provides the specific context for this turn.
    const userPrompt = `
Contexto do Jogo:
- Ano: ${round.year}
- Situação Interna: ${round.context}
- Evento Externo: ${round.event}

Decisão do Jogador:
- Ação: "${decision.text}"
- Investimento Realizado: $${investedAmount.toFixed(1)} Milhões (de um custo possível entre $${decision.cost.min}MM e $${decision.cost.max}MM).

Com base em tudo isso, gere o feedback narrativo para a decisão do jogador.
`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: userPrompt,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        feedback: {
                            type: Type.STRING,
                            description: "O feedback narrativo e temático para a decisão do jogador."
                        },
                    },
                    required: ["feedback"],
                },
                temperature: 0.8,
            }
        });
        
        const jsonText = response.text?.trim();

        if (!jsonText) {
            console.error("A API retornou uma resposta vazia.");
            return FALLBACK_MESSAGE;
        }

        const parsed = JSON.parse(jsonText);
        return parsed.feedback || FALLBACK_MESSAGE;

    } catch (error) {
        console.error('Erro ao chamar a API Gemini:', error);
        return FALLBACK_MESSAGE;
    }
};
