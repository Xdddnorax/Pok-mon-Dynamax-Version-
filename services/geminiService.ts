
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getBattleDialogue(pokemonName: string, isWild: boolean) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é o narrador de um jogo estilo Pokemon Emerald. O jogador encontrou um ${isWild ? 'selvagem' : 'treinador com'} ${pokemonName}. Escreva um texto de introdução bem curto (máximo 15 palavras) EM PORTUGUÊS. Mantenha o estilo clássico como "Um ${pokemonName} selvagem apareceu!", mas com um toque de personalidade.`,
    });
    // Safely access response.text to avoid potential runtime errors if undefined
    return response.text?.trim() || `Um ${pokemonName} selvagem apareceu!`;
  } catch (error) {
    return `Um ${pokemonName} selvagem apareceu!`;
  }
}

export async function getPokedexEntry(pokemonName: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Forneça uma entrada curta da Pokedex de 1 frase para ${pokemonName} no estilo de Pokemon Emerald, EM PORTUGUÊS.`,
    });
    // Safely access response.text to avoid potential runtime errors if undefined
    return response.text?.trim() || "Nenhum dado disponível para este Pokémon.";
  } catch (error) {
    return "Nenhum dado disponível para este Pokémon.";
  }
}

export async function getAttackNarration(attacker: string, move: string, defender: string, isEffective: boolean) {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Narre uma linha curta para uma batalha Pokemon EM PORTUGUÊS: ${attacker} usou ${move} em ${defender}. Foi ${isEffective ? 'super efetivo' : 'não muito efetivo'}. Máximo 12 palavras.`,
        });
        // Safely access response.text to avoid potential runtime errors if undefined
        return response.text?.trim() || `${attacker} usou ${move}!`;
    } catch (e) {
        return `${attacker} usou ${move}!`;
    }
}
