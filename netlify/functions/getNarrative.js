// netlify/functions/getNarrative.js

// Importamos a SDK do Google GenAI aqui no backend
import { GoogleGenAI } from "@google/genai";

// A chave de API será lida das variáveis de ambiente seguras da Netlify
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Esta é a função que a Netlify executará
export const handler = async (event) => {
  // Apenas aceitamos requisições POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    // Pegamos os dados enviados pelo frontend (o jogo)
    const { round, decision, investedAmount } = JSON.parse(event.body);

    // Recriamos o prompt, da mesma forma que fazíamos no frontend
    const impactDescriptions = decision.impacts.map(impact => {
        let investmentRatio = 1.0;
        if (decision.cost.max > 0) {
            investmentRatio = investedAmount / decision.cost.max;
        }
        const scaledChange = impact.change * investmentRatio;
        const direction = scaledChange > 0 ? 'um aumento' : 'uma diminuição';
        return `${direction} em ${impact.indicator}`;
    }).join(', ');
    
    const prompt = `
      Você é um contador de histórias corporativo para um jogo de texto retrô sobre a Kodak.
      O ano é ${round.year}.
      A situação global é: "${round.event}".
      O contexto interno da empresa é: "${round.context}".
      O jogador, como CEO, tomou a seguinte decisão: "${decision.text}" com um investimento de ${investedAmount.toFixed(1)}MM.
      Esta decisão resultou em: ${impactDescriptions}.
      
      Escreva um único parágrafo envolvente no estilo de um memorando corporativo retrô e conciso, um recorte de jornal da época ou um relatório interno.
      Descreva o resultado da decisão do jogador com base no contexto e no valor investido.
      Não repita o prompt de entrada. Seja criativo e mergulhe o jogador no mundo corporativo da época.
      Sua resposta deve ser em texto puro, em português do Brasil, sem qualquer markdown ou formatação especial.
    `;

    // Chamamos a API do Gemini de forma segura
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { 
            temperature: 0.7,
            topP: 0.9,
            topK: 40,
            thinkingConfig: { thinkingBudget: 0 }
        }
    });

    // Retornamos a resposta do Gemini para o frontend
    return {
      statusCode: 200,
      body: JSON.stringify({ text: response.text }),
    };
  } catch (error) {
    console.error('Error in serverless function:', error);
    // Retornamos uma mensagem de erro genérica
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to get narrative feedback.' }),
    };
  }
};