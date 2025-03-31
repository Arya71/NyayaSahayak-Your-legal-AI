'use client';

import { useState } from 'react';
import { FaBalanceScale, FaChartLine, FaSpinner, FaInfoCircle, FaCheck, FaExclamationTriangle } from 'react-icons/fa';

interface PredictionResult {
  successProbability: number;
  similarCases: string[];
  keyFactors: string[];
  recommendations: string[];
  timeEstimate: string;
  costEstimate: string;
}

const CASE_CATEGORIES = [
  'Consumer Dispute',
  'Property Dispute',
  'Family Law',
  'Employment Issue',
  'Criminal Case',
  'Contract Dispute',
  'Motor Vehicle Accident',
  'Intellectual Property',
  'Landlord-Tenant Dispute',
  'Other'
];

export default function CasePredictorPage() {
  const [caseDetails, setCaseDetails] = useState('');
  const [category, setCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!caseDetails.trim() || !category) {
      setError('Please provide both case details and select a category.');
      return;
    }
    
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
            content: `You are a legal case outcome predictor. Based on the following case details for a ${category} case, predict the likely outcome, similar precedent cases, key factors that might influence the case, recommendations, and estimated time and cost. Format your response as JSON with the following structure: {"successProbability": number between 0-100, "similarCases": [array of 3-5 similar case names with brief descriptions], "keyFactors": [array of 3-5 key factors], "recommendations": [array of 3-5 recommendations], "timeEstimate": "string with time estimate", "costEstimate": "string with cost estimate range in INR"}. Here are the case details: ${caseDetails}` 
          }] 
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to predict case outcome');
      }
      
      const data = await response.json();
      
      // Parse the JSON from the response text
      try {
        // The response might be a string containing JSON or already parsed JSON
        let parsedResult;
        if (typeof data.response === 'string') {
          // Find JSON in the response text (it might be surrounded by other text)
          const jsonMatch = data.response.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            parsedResult = JSON.parse(jsonMatch[0]);
          } else {
            throw new Error('Could not find valid JSON in response');
          }
        } else {
          parsedResult = data.response;
        }
        
        setResult({
          successProbability: parsedResult.successProbability || 0,
          similarCases: parsedResult.similarCases || [],
          keyFactors: parsedResult.keyFactors || [],
          recommendations: parsedResult.recommendations || [],
          timeEstimate: parsedResult.timeEstimate || 'Unknown',
          costEstimate: parsedResult.costEstimate || 'Unknown'
        });
      } catch (parseError) {
        console.error('Error parsing JSON:', parseError);
        setError('Failed to parse prediction results. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred while predicting the case outcome. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <div className="flex items-center mb-3">
            <FaBalanceScale className="text-indigo-200 mr-3" size={28} />
            <h1 className="text-3xl font-bold">Legal Case Predictor</h1>
          </div>
          <p className="text-lg text-indigo-100 max-w-3xl mb-2">
            Get insights into potential outcomes of your legal case based on similar precedents and key factors.
          </p>
          <p className="text-indigo-200 text-sm">
            Powered by AI analysis of thousands of Indian legal cases and judgments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Describe Your Case</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Case Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  required
                >
                  <option value="">Select a category</option>
                  {CASE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="mb-4">
                <label htmlFor="caseDetails" className="block text-sm font-medium text-gray-700 mb-1">
                  Case Details
                </label>
                <textarea
                  id="caseDetails"
                  value={caseDetails}
                  onChange={(e) => setCaseDetails(e.target.value)}
                  placeholder="Describe your legal situation in detail. Include relevant facts, dates, and circumstances..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 h-60"
                  required
                />
                <p className="mt-1 text-sm text-gray-500">
                  The more details you provide, the more accurate our prediction will be.
                </p>
              </div>
              
              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md flex items-start">
                  <FaExclamationTriangle className="mr-2 mt-1 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400 transition-colors flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" />
                    Analyzing Case...
                  </>
                ) : (
                  'Predict Case Outcome'
                )}
              </button>
            </form>
          </div>
          
          {/* Results Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Case Analysis</h2>
            
            {!result && !isLoading && (
              <div className="bg-gray-50 rounded-lg p-8 text-center h-[500px] flex flex-col items-center justify-center">
                <FaInfoCircle className="text-indigo-400 mb-4" size={48} />
                <p className="text-gray-600">Enter your case details and click "Predict Case Outcome" to get started</p>
              </div>
            )}
            
            {isLoading && (
              <div className="bg-gray-50 rounded-lg p-8 text-center h-[500px] flex flex-col items-center justify-center">
                <FaSpinner className="text-indigo-600 mb-4 animate-spin" size={48} />
                <p className="text-gray-600">Analyzing your case...</p>
                <p className="text-gray-500 text-sm mt-2">Our AI is comparing your case with thousands of precedents</p>
              </div>
            )}
            
            {result && !isLoading && (
              <div className="bg-gray-50 rounded-lg p-6 h-[500px] overflow-y-auto">
                {/* Success Probability */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Success Probability</h3>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                          {result.successProbability}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                      <div 
                        style={{ width: `${result.successProbability}%` }} 
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600"
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600">
                      {result.successProbability < 30 
                        ? 'This case may face significant challenges.' 
                        : result.successProbability < 70 
                        ? 'This case has moderate chances of success with proper legal strategy.' 
                        : 'This case has a good probability of a favorable outcome.'}
                    </p>
                  </div>
                </div>
                
                {/* Similar Cases */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Similar Precedent Cases</h3>
                  <ul className="space-y-2">
                    {result.similarCases.map((caseText, index) => (
                      <li key={index} className="text-sm text-gray-700 bg-white p-3 rounded border border-gray-200">
                        {typeof caseText === 'string' ? caseText : JSON.stringify(caseText)}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Key Factors */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Key Factors</h3>
                  <ul className="space-y-2">
                    {result.keyFactors.map((factor, index) => (
                      <li key={index} className="flex items-start">
                        <FaCheck className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Recommendations */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Recommendations</h3>
                  <ul className="space-y-2">
                    {result.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start">
                        <span className="bg-indigo-100 text-indigo-800 w-5 h-5 rounded-full flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-sm text-gray-700">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Time and Cost Estimates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <h3 className="text-md font-medium text-indigo-800 mb-1">Estimated Timeline</h3>
                    <p className="text-sm text-gray-700">{result.timeEstimate}</p>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <h3 className="text-md font-medium text-indigo-800 mb-1">Estimated Cost</h3>
                    <p className="text-sm text-gray-700">{result.costEstimate}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  This case prediction is based on AI analysis of similar cases and is provided for informational purposes only.
                  It does not constitute legal advice and should not be relied upon as a substitute for professional legal counsel.
                  Each legal case is unique, and outcomes can vary based on specific circumstances, the presiding judge, and other factors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
