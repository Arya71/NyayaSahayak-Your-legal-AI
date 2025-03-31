'use client';

import { useState } from 'react';
import { FaCalculator, FaRupeeSign, FaInfoCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';

interface FeeStructure {
  id: string;
  name: string;
  description: string;
  baseFee: number;
  factors: FeeFactor[];
}

interface FeeFactor {
  id: string;
  name: string;
  description: string;
  options: FeeOption[];
}

interface FeeOption {
  id: string;
  name: string;
  multiplier: number;
}

const FEE_STRUCTURES: FeeStructure[] = [
  {
    id: 'civil-case',
    name: 'Civil Case',
    description: 'Property disputes, contract disputes, etc.',
    baseFee: 15000,
    factors: [
      {
        id: 'complexity',
        name: 'Case Complexity',
        description: 'How complex is your case?',
        options: [
          { id: 'simple', name: 'Simple', multiplier: 1 },
          { id: 'moderate', name: 'Moderate', multiplier: 1.5 },
          { id: 'complex', name: 'Complex', multiplier: 2.5 }
        ]
      },
      {
        id: 'value',
        name: 'Case Value',
        description: 'What is the approximate value in dispute?',
        options: [
          { id: 'low', name: 'Below ₹10 Lakhs', multiplier: 1 },
          { id: 'medium', name: '₹10 Lakhs to ₹50 Lakhs', multiplier: 1.5 },
          { id: 'high', name: 'Above ₹50 Lakhs', multiplier: 2 }
        ]
      },
      {
        id: 'location',
        name: 'Court Location',
        description: 'Where will the case be heard?',
        options: [
          { id: 'district', name: 'District Court', multiplier: 1 },
          { id: 'high', name: 'High Court', multiplier: 1.75 },
          { id: 'supreme', name: 'Supreme Court', multiplier: 3 }
        ]
      }
    ]
  },
  {
    id: 'criminal-case',
    name: 'Criminal Case',
    description: 'Criminal defense, bail applications, etc.',
    baseFee: 25000,
    factors: [
      {
        id: 'severity',
        name: 'Case Severity',
        description: 'How serious are the charges?',
        options: [
          { id: 'minor', name: 'Minor Offence', multiplier: 1 },
          { id: 'moderate', name: 'Moderate Offence', multiplier: 1.5 },
          { id: 'serious', name: 'Serious Offence', multiplier: 2.5 }
        ]
      },
      {
        id: 'stage',
        name: 'Case Stage',
        description: 'At what stage is your case?',
        options: [
          { id: 'bail', name: 'Bail Application', multiplier: 0.6 },
          { id: 'trial', name: 'Trial Stage', multiplier: 1 },
          { id: 'appeal', name: 'Appeal Stage', multiplier: 1.4 }
        ]
      },
      {
        id: 'location',
        name: 'Court Location',
        description: 'Where will the case be heard?',
        options: [
          { id: 'district', name: 'District Court', multiplier: 1 },
          { id: 'high', name: 'High Court', multiplier: 1.75 },
          { id: 'supreme', name: 'Supreme Court', multiplier: 3 }
        ]
      }
    ]
  },
  {
    id: 'family-case',
    name: 'Family Case',
    description: 'Divorce, custody, maintenance, etc.',
    baseFee: 20000,
    factors: [
      {
        id: 'complexity',
        name: 'Case Complexity',
        description: 'How complex is your case?',
        options: [
          { id: 'mutual', name: 'Mutual Consent', multiplier: 0.7 },
          { id: 'contested', name: 'Contested', multiplier: 1.5 },
          { id: 'complex', name: 'Complex with Multiple Issues', multiplier: 2 }
        ]
      },
      {
        id: 'assets',
        name: 'Assets Involved',
        description: 'What is the approximate value of assets involved?',
        options: [
          { id: 'low', name: 'Below ₹20 Lakhs', multiplier: 1 },
          { id: 'medium', name: '₹20 Lakhs to ₹1 Crore', multiplier: 1.3 },
          { id: 'high', name: 'Above ₹1 Crore', multiplier: 1.8 }
        ]
      },
      {
        id: 'location',
        name: 'Court Location',
        description: 'Where will the case be heard?',
        options: [
          { id: 'family', name: 'Family Court', multiplier: 1 },
          { id: 'district', name: 'District Court', multiplier: 1.2 },
          { id: 'high', name: 'High Court', multiplier: 1.75 }
        ]
      }
    ]
  },
  {
    id: 'consumer-case',
    name: 'Consumer Case',
    description: 'Consumer complaints, product liability, etc.',
    baseFee: 10000,
    factors: [
      {
        id: 'value',
        name: 'Claim Value',
        description: 'What is the value of your claim?',
        options: [
          { id: 'low', name: 'Below ₹5 Lakhs', multiplier: 1 },
          { id: 'medium', name: '₹5 Lakhs to ₹20 Lakhs', multiplier: 1.5 },
          { id: 'high', name: 'Above ₹20 Lakhs', multiplier: 2 }
        ]
      },
      {
        id: 'opponent',
        name: 'Opposing Party',
        description: 'Who is the opposing party?',
        options: [
          { id: 'individual', name: 'Individual/Small Business', multiplier: 1 },
          { id: 'company', name: 'Company/Corporation', multiplier: 1.3 },
          { id: 'multinational', name: 'Multinational Corporation', multiplier: 1.7 }
        ]
      },
      {
        id: 'forum',
        name: 'Consumer Forum',
        description: 'Which consumer forum will hear the case?',
        options: [
          { id: 'district', name: 'District Commission', multiplier: 1 },
          { id: 'state', name: 'State Commission', multiplier: 1.5 },
          { id: 'national', name: 'National Commission', multiplier: 2 }
        ]
      }
    ]
  }
];

export default function FeeCalculatorPage() {
  const [selectedCaseType, setSelectedCaseType] = useState<string>('');
  const [selectedFactors, setSelectedFactors] = useState<Record<string, string>>({});
  const [estimatedFee, setEstimatedFee] = useState<number | null>(null);
  const [feeBreakdown, setFeeBreakdown] = useState<{description: string, amount: number}[]>([]);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showInfo, setShowInfo] = useState<string | null>(null);

  const handleCaseTypeChange = (caseTypeId: string) => {
    setSelectedCaseType(caseTypeId);
    setSelectedFactors({});
    setEstimatedFee(null);
    setFeeBreakdown([]);
  };

  const handleFactorChange = (factorId: string, optionId: string) => {
    setSelectedFactors(prev => ({
      ...prev,
      [factorId]: optionId
    }));
  };

  const calculateFee = () => {
    const caseType = FEE_STRUCTURES.find(cs => cs.id === selectedCaseType);
    if (!caseType) return;
    
    let totalMultiplier = 1;
    const breakdown: {description: string, amount: number}[] = [
      { description: 'Base Fee', amount: caseType.baseFee }
    ];
    
    caseType.factors.forEach(factor => {
      const selectedOptionId = selectedFactors[factor.id];
      if (selectedOptionId) {
        const option = factor.options.find(opt => opt.id === selectedOptionId);
        if (option) {
          totalMultiplier *= option.multiplier;
          breakdown.push({
            description: `${factor.name} (${option.name})`,
            amount: caseType.baseFee * (option.multiplier - 1)
          });
        }
      }
    });
    
    const calculatedFee = Math.round(caseType.baseFee * totalMultiplier);
    setEstimatedFee(calculatedFee);
    setFeeBreakdown(breakdown);
  };

  const toggleInfo = (id: string) => {
    setShowInfo(showInfo === id ? null : id);
  };

  const selectedCaseTypeData = FEE_STRUCTURES.find(cs => cs.id === selectedCaseType);
  const allFactorsSelected = selectedCaseTypeData ? 
    selectedCaseTypeData.factors.every(factor => selectedFactors[factor.id]) : 
    false;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <div className="flex items-center mb-3">
            <FaCalculator className="text-indigo-200 mr-3" size={28} />
            <h1 className="text-3xl font-bold">Legal Fee Calculator</h1>
          </div>
          <p className="text-lg text-indigo-100 max-w-3xl mb-2">
            Estimate legal fees for different types of cases based on complexity, location, and other factors.
          </p>
          <p className="text-indigo-200 text-sm">
            These estimates provide a general idea of legal costs in India and may vary based on specific circumstances.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Calculate Estimated Legal Fees</h2>
            
            {/* Case Type Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Case Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FEE_STRUCTURES.map(caseType => (
                  <div 
                    key={caseType.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedCaseType === caseType.id 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                    onClick={() => handleCaseTypeChange(caseType.id)}
                  >
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full mr-2 ${
                        selectedCaseType === caseType.id ? 'bg-indigo-600' : 'bg-gray-300'
                      }`}></div>
                      <h3 className="font-medium text-gray-900">{caseType.name}</h3>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 ml-6">{caseType.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Factors Selection */}
            {selectedCaseTypeData && (
              <div className="mb-8">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Case Factors</h3>
                
                <div className="space-y-6">
                  {selectedCaseTypeData.factors.map(factor => (
                    <div key={factor.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-medium text-gray-800">{factor.name}</h4>
                          <p className="text-sm text-gray-500">{factor.description}</p>
                        </div>
                        <button 
                          onClick={() => toggleInfo(factor.id)}
                          className="text-indigo-600 hover:text-indigo-800"
                        >
                          <FaInfoCircle size={16} />
                        </button>
                      </div>
                      
                      {showInfo === factor.id && (
                        <div className="mb-4 p-3 bg-indigo-50 text-sm text-indigo-800 rounded-md">
                          <p>{factor.description}</p>
                          <p className="mt-1 text-xs text-indigo-600">
                            This factor can significantly impact your legal fees. Choose the option that best matches your situation.
                          </p>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {factor.options.map(option => (
                          <div 
                            key={option.id}
                            className={`border rounded-md p-3 cursor-pointer transition-all ${
                              selectedFactors[factor.id] === option.id 
                                ? 'border-indigo-500 bg-indigo-50' 
                                : 'border-gray-200 hover:border-indigo-300'
                            }`}
                            onClick={() => handleFactorChange(factor.id, option.id)}
                          >
                            <div className="flex items-center">
                              <div className={`w-3 h-3 rounded-full mr-2 ${
                                selectedFactors[factor.id] === option.id ? 'bg-indigo-600' : 'bg-gray-300'
                              }`}></div>
                              <span className="text-sm font-medium text-gray-800">{option.name}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={calculateFee}
                  disabled={!allFactorsSelected}
                  className="mt-6 w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-300 transition-colors"
                >
                  Calculate Estimated Fee
                </button>
              </div>
            )}
            
            {/* Results */}
            {estimatedFee !== null && (
              <div className="mt-8 border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Fee Estimate</h3>
                
                <div className="bg-indigo-50 rounded-lg p-6 text-center">
                  <p className="text-sm text-indigo-700 mb-2">Estimated Legal Fees</p>
                  <div className="flex items-center justify-center">
                    <FaRupeeSign className="text-indigo-800 mr-1" size={24} />
                    <span className="text-4xl font-bold text-indigo-800">
                      {estimatedFee.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-600 mt-2">
                    This is an approximate estimate and actual fees may vary
                  </p>
                </div>
                
                <div className="mt-4">
                  <button
                    onClick={() => setShowBreakdown(!showBreakdown)}
                    className="flex items-center justify-between w-full p-3 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <span>View Fee Breakdown</span>
                    {showBreakdown ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                  
                  {showBreakdown && (
                    <div className="mt-2 border border-gray-200 rounded-md p-4">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 font-medium text-gray-700">Component</th>
                            <th className="text-right py-2 font-medium text-gray-700">Amount (₹)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {feeBreakdown.map((item, index) => (
                            <tr key={index} className="border-b border-gray-100">
                              <td className="py-2 text-gray-600">{item.description}</td>
                              <td className="py-2 text-right text-gray-800">{item.amount.toLocaleString('en-IN')}</td>
                            </tr>
                          ))}
                          <tr className="font-medium">
                            <td className="py-2 text-gray-800">Total Estimated Fee</td>
                            <td className="py-2 text-right text-indigo-700">{estimatedFee.toLocaleString('en-IN')}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
                
                <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Important Note</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>
                          This calculator provides a general estimate based on typical legal fees in India. Actual fees may vary based on:
                        </p>
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                          <li>The specific lawyer or law firm you choose</li>
                          <li>Geographic location and local market rates</li>
                          <li>Unexpected complications or extended proceedings</li>
                          <li>Additional expenses such as court fees, document charges, etc.</li>
                        </ul>
                        <p className="mt-2">
                          Always consult with a lawyer for an accurate fee quote for your specific case.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
