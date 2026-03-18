import { GoogleGenAI, Type } from '@google/genai';
import { Claim, FraudAnalysisResult } from '../types';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeClaim(claim: Omit<Claim, 'id' | 'status'>): Promise<FraudAnalysisResult> {
  try {
    const prompt = `
      You are an expert insurance fraud investigator. Analyze the following insurance claim for potential fraud.
      
      Policyholder: ${claim.policyholderName}
      Policy Number: ${claim.policyNumber}
      Incident Date: ${claim.incidentDate}
      Claim Amount: $${claim.claimAmount}
      Incident Description: ${claim.incidentDescription}
      
      Look for inconsistencies, exaggerated language, suspicious patterns, or common fraud indicators.
      If images are provided, analyze them for signs of staging, pre-existing damage, or inconsistencies with the description.
      
      Provide your analysis in the requested JSON format.
    `;

    const parts: any[] = [{ text: prompt }];

    // Add images if available
    if (claim.images && claim.images.length > 0) {
      for (const imgBase64 of claim.images) {
        // Extract mime type and base64 data
        const match = imgBase64.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
        if (match) {
          parts.push({
            inlineData: {
              mimeType: match[1],
              data: match[2],
            },
          });
        }
      }
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fraudProbability: {
              type: Type.NUMBER,
              description: 'Probability of fraud from 0 to 100',
            },
            riskLevel: {
              type: Type.STRING,
              description: 'Risk level: Low, Medium, or High',
              enum: ['Low', 'Medium', 'High'],
            },
            flags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of specific red flags or suspicious elements detected',
            },
            reasoning: {
              type: Type.STRING,
              description: 'Detailed explanation of the analysis and why the risk level was assigned',
            },
            recommendation: {
              type: Type.STRING,
              description: 'Actionable recommendation for the claims adjuster (e.g., Approve, Investigate further, Request more evidence)',
            },
          },
          required: ['fraudProbability', 'riskLevel', 'flags', 'reasoning', 'recommendation'],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('No response from Gemini');
    }

    return JSON.parse(resultText) as FraudAnalysisResult;
  } catch (error) {
    console.error('Error analyzing claim:', error);
    throw error;
  }
}
