'use client';

import { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaRobot, FaUser, FaSpinner, FaBalanceScale, FaInfoCircle } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// Welcome message to display in the UI only (not sent to API)
const WELCOME_MESSAGE = {
  role: 'assistant' as const,
  content: 'नमस्ते! मैं आपका कानूनी सहायक हूँ। मुझे भारतीय न्याय प्रणाली के बारे में आपके किसी भी प्रश्न का उत्तर देने में खुशी होगी। आप हिंदी या अंग्रेजी में पूछ सकते हैं।\n\nHello! I am your legal assistant. I would be happy to answer any questions you have about the Indian judiciary system. You can ask in Hindi or English.'
};

// Sample questions to help users get started
const SAMPLE_QUESTIONS = [
  "What are my rights if I'm arrested?",
  "How do I file a consumer complaint?",
  "What is the process for filing an RTI?",
  "What are the grounds for divorce in India?",
  "How can I get a rental agreement made?",
  "What should I do if my employer is not paying my salary?"
];

export default function ChatPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    // Add user message to chat
    const userMessage = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
      // Send the user's question directly as text
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          messages: [{ content: input }] 
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to get response from AI');
      }
      
      const data = await response.json();
      
      // Add AI response to chat
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [
        ...prev,
        { 
          role: 'assistant', 
          content: 'I apologize, but I encountered an error processing your request. Please try again later.' 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSampleQuestion = (question: string) => {
    setSelectedQuestion(question);
    setInput(question);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-gray-50 pt-6">
      <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col px-4 pb-6">
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-lg shadow-lg p-6 mb-6 text-white">
          <div className="flex items-center mb-3">
            <FaBalanceScale className="text-indigo-200 mr-3" size={28} />
            <h1 className="text-2xl font-bold">Legal Assistant</h1>
          </div>
          <p className="text-indigo-100">
            Ask any question about the Indian judiciary system, legal procedures, or your legal concerns.
            Our AI assistant will provide guidance in simple, easy-to-understand language.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="md:col-span-2 bg-white rounded-lg shadow-md flex flex-col h-[600px]">
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg p-4 ${
                        message.role === 'user'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        {message.role === 'user' ? (
                          <>
                            <span className="font-medium">You</span>
                            <FaUser className="ml-2" size={14} />
                          </>
                        ) : (
                          <>
                            <span className="font-medium">Legal Assistant</span>
                            <FaRobot className="ml-2" size={14} />
                          </>
                        )}
                      </div>
                      <div className={`prose ${message.role === 'user' ? 'prose-invert' : ''} max-w-none`}>
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-lg p-4 bg-gray-100">
                      <div className="flex items-center mb-2">
                        <span className="font-medium">Legal Assistant</span>
                        <FaRobot className="ml-2" size={14} />
                      </div>
                      <div className="flex items-center text-gray-500">
                        <FaSpinner className="animate-spin mr-2" />
                        <span>Generating response...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200">
              <form onSubmit={handleSubmit} className="flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your legal question here..."
                  className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-black"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="bg-indigo-600 text-white p-3 rounded-r-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-indigo-400 transition-colors"
                  disabled={isLoading || !input.trim()}
                >
                  <FaPaperPlane />
                </button>
              </form>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4 h-fit">
            <h2 className="text-lg font-semibold mb-3 text-gray-800 flex items-center">
              <FaInfoCircle className="mr-2 text-indigo-600" />
              Sample Questions
            </h2>
            <p className="text-gray-600 mb-4 text-sm">
              Not sure what to ask? Try one of these sample questions:
            </p>
            <div className="space-y-2">
              {SAMPLE_QUESTIONS.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSampleQuestion(question)}
                  className={`w-full text-left p-2 rounded-md text-sm transition-colors ${
                    selectedQuestion === question
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {question}
                </button>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Disclaimer</h3>
              <p className="text-xs text-gray-500">
                This AI provides general legal information, not legal advice. For specific legal issues, consult a qualified attorney.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
