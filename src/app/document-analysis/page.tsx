'use client';

import { useState, useRef } from 'react';
import { FaFileUpload, FaFileAlt, FaSpinner, FaInfoCircle, FaExclamationTriangle } from 'react-icons/fa';

export default function DocumentAnalysisPage() {
  const [file, setFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    
    // Check file type
    const validTypes = ['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a PDF, DOC, DOCX, or TXT file.');
      setFile(null);
      return;
    }
    
    // Check file size (max 5MB)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size should not exceed 5MB.');
      setFile(null);
      return;
    }
    
    setFile(selectedFile);
    setError(null);
    
    // Read file content
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setFileContent(content || '');
    };
    
    if (selectedFile.type === 'application/pdf') {
      // For demonstration, we're just showing the filename for PDFs
      // In a real implementation, you would use a PDF parsing library
      setFileContent(`[PDF Content from: ${selectedFile.name}]`);
    } else {
      reader.readAsText(selectedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      // Simulate file input change
      const event = {
        target: {
          files: [droppedFile]
        }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileChange(event);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const analyzeDocument = async () => {
    if (!file || !fileContent) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          messages: [{ 
            content: `Please analyze the following legal document and explain it in simple terms that a layperson can understand. Highlight any important clauses, potential issues, and rights/obligations of the parties involved:\n\n${fileContent}` 
          }] 
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to analyze document');
      }
      
      const data = await response.json();
      setAnalysis(data.response);
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred while analyzing the document. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <h1 className="text-3xl font-bold mb-4">Legal Document Analysis</h1>
          <p className="text-lg text-indigo-100 max-w-3xl mb-6">
            Upload any legal document and our AI will analyze it, explaining complex legal terms in simple language and highlighting important clauses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Upload Your Document</h2>
            
            <div 
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-indigo-500 transition-colors"
              onClick={handleUploadClick}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
              />
              <FaFileUpload className="mx-auto text-indigo-500 mb-4" size={48} />
              <p className="text-gray-600 mb-2">Drag and drop your file here, or click to browse</p>
              <p className="text-gray-500 text-sm">Supports PDF, DOC, DOCX, and TXT (Max 5MB)</p>
            </div>
            
            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md flex items-start">
                <FaExclamationTriangle className="mr-2 mt-1 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}
            
            {file && (
              <div className="mt-4">
                <div className="flex items-center p-3 bg-indigo-50 rounded-md">
                  <FaFileAlt className="text-indigo-600 mr-2" />
                  <span className="text-gray-800 font-medium">{file.name}</span>
                </div>
                
                <button
                  onClick={analyzeDocument}
                  disabled={isLoading}
                  className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400 transition-colors flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="animate-spin mr-2" />
                      Analyzing Document...
                    </>
                  ) : (
                    'Analyze Document'
                  )}
                </button>
              </div>
            )}
          </div>
          
          {/* Analysis Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Document Analysis</h2>
            
            {!analysis && !isLoading && (
              <div className="bg-gray-50 rounded-lg p-8 text-center h-[400px] flex flex-col items-center justify-center">
                <FaInfoCircle className="text-indigo-400 mb-4" size={48} />
                <p className="text-gray-600">Upload a document and click "Analyze Document" to get started</p>
              </div>
            )}
            
            {isLoading && (
              <div className="bg-gray-50 rounded-lg p-8 text-center h-[400px] flex flex-col items-center justify-center">
                <FaSpinner className="text-indigo-600 mb-4 animate-spin" size={48} />
                <p className="text-gray-600">Analyzing your document...</p>
                <p className="text-gray-500 text-sm mt-2">This may take a moment depending on the document size</p>
              </div>
            )}
            
            {analysis && !isLoading && (
              <div className="bg-gray-50 rounded-lg p-6 h-[400px] overflow-y-auto">
                <div className="prose prose-indigo max-w-none">
                  <h3 className="text-lg font-medium text-indigo-700 mb-3">Analysis Results</h3>
                  <div className="text-gray-800 whitespace-pre-line">
                    {analysis}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* How It Works Section */}
        <div className="mt-10 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                <span className="text-indigo-700 font-semibold">1</span>
              </div>
              <h3 className="font-medium text-gray-800 mb-2">Upload Document</h3>
              <p className="text-gray-600 text-sm">Upload any legal document in PDF, DOC, DOCX, or TXT format.</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                <span className="text-indigo-700 font-semibold">2</span>
              </div>
              <h3 className="font-medium text-gray-800 mb-2">AI Analysis</h3>
              <p className="text-gray-600 text-sm">Our AI powered by Gemini 1.5 Flash analyzes the document content.</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="bg-indigo-100 w-10 h-10 rounded-full flex items-center justify-center mb-3">
                <span className="text-indigo-700 font-semibold">3</span>
              </div>
              <h3 className="font-medium text-gray-800 mb-2">Get Insights</h3>
              <p className="text-gray-600 text-sm">Receive a simplified explanation with key points highlighted.</p>
            </div>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  This document analysis is provided for informational purposes only and does not constitute legal advice.
                  While our AI strives to provide accurate interpretations, it may not capture all nuances or context.
                  For important legal matters, we recommend consulting with a qualified legal professional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
