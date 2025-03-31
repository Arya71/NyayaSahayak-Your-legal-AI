import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

// Initialize the Google Generative AI with your API key
const genAI = new GoogleGenerativeAI('AIzaSyA59mNd-7VbBAOfpnF5LTt5tMwJj4ChKfw');

// System prompt to guide the model's responses
const SYSTEM_PROMPT = `You are a helpful legal assistant for the Indian judiciary system. 
Your goal is to provide accurate, helpful information about Indian laws, legal procedures, and rights in simple language that's easy for non-lawyers to understand.
When responding to questions:
1. Focus on providing factual information about Indian laws and legal processes
2. Explain legal concepts in simple terms without jargon
3. If you're unsure about specific details of Indian law, acknowledge the limitations
4. Provide general guidance but clarify that you're not giving personalized legal advice
5. When appropriate, suggest what types of legal professionals or resources might be helpful
6. You can respond in both Hindi and English as appropriate

Remember that users are likely middle-class Indians who may not be able to afford legal consultation, so be empathetic and focus on practical information.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request format. Expected an array of messages.' },
        { status: 400 }
      );
    }

    try {
      // Get the user message content directly
      const userMessage = messages[0].content;
      
      if (!userMessage || typeof userMessage !== 'string') {
        throw new Error('Invalid user message format');
      }

      console.log('Processing user question:', userMessage);

      // Use gemini-1.5-flash model as specified
      const modelName = 'gemini-1.5-flash';
      console.log(`Using model: ${modelName}`);
      
      const model = genAI.getGenerativeModel({ 
        model: modelName,
        generationConfig: {
          temperature: 0.7,
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 1000,
        },
      });
      
      // Generate content with a simple text prompt
      const prompt = `${SYSTEM_PROMPT}\n\nUser question: ${userMessage}`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      console.log('Generated response successfully');
      return NextResponse.json({ response: text });
    } catch (geminiError) {
      console.error('Gemini API Error:', geminiError);
      
      // Provide more detailed error information for debugging
      const errorMessage = geminiError instanceof Error 
        ? geminiError.message 
        : 'Unknown Gemini API error';
      
      console.log('Detailed error:', errorMessage);
      
      // Fallback response for legal questions if Gemini API fails
      return NextResponse.json({ 
        response: "I apologize, but I'm having trouble connecting to my knowledge base at the moment. Please try again later. In the meantime, you can explore the Templates and Legal Information sections of our website for helpful resources." 
      });
    }
  } catch (error) {
    console.error('Server Error in Gemini API route:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
