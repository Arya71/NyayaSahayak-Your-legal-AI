'use client';

import { useState } from 'react';
import { FaFileAlt, FaSpinner, FaDownload, FaArrowRight, FaCheck, FaExclamationTriangle } from 'react-icons/fa';

interface FormTemplate {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'date';
  placeholder?: string;
  options?: string[];
  required: boolean;
}

const FORM_TEMPLATES: FormTemplate[] = [
  {
    id: 'rental-agreement',
    title: 'Rental Agreement',
    description: 'Generate a customized rental agreement between landlord and tenant.',
    fields: [
      { id: 'landlordName', label: 'Landlord Name', type: 'text', placeholder: 'Full name of the landlord', required: true },
      { id: 'tenantName', label: 'Tenant Name', type: 'text', placeholder: 'Full name of the tenant', required: true },
      { id: 'propertyAddress', label: 'Property Address', type: 'textarea', placeholder: 'Complete address of the rental property', required: true },
      { id: 'rentAmount', label: 'Monthly Rent Amount (₹)', type: 'text', placeholder: 'e.g., 15000', required: true },
      { id: 'depositAmount', label: 'Security Deposit Amount (₹)', type: 'text', placeholder: 'e.g., 30000', required: true },
      { id: 'leaseTerm', label: 'Lease Term', type: 'select', options: ['6 months', '11 months', '1 year', '2 years', '3 years'], required: true },
      { id: 'startDate', label: 'Lease Start Date', type: 'date', required: true },
      { id: 'utilities', label: 'Utilities Included', type: 'textarea', placeholder: 'List all utilities included in the rent (e.g., water, electricity)', required: false },
      { id: 'specialTerms', label: 'Special Terms & Conditions', type: 'textarea', placeholder: 'Any additional terms or conditions', required: false },
    ]
  },
  {
    id: 'will-testament',
    title: 'Will and Testament',
    description: 'Create a basic will to specify how your assets should be distributed.',
    fields: [
      { id: 'testatorName', label: 'Your Full Name', type: 'text', placeholder: 'Your legal name', required: true },
      { id: 'testatorAddress', label: 'Your Address', type: 'textarea', placeholder: 'Your current residential address', required: true },
      { id: 'executorName', label: 'Executor Name', type: 'text', placeholder: 'Person responsible for executing your will', required: true },
      { id: 'executorAddress', label: 'Executor Address', type: 'textarea', placeholder: 'Address of the executor', required: true },
      { id: 'assets', label: 'List of Assets', type: 'textarea', placeholder: 'Describe your major assets (property, bank accounts, vehicles, etc.)', required: true },
      { id: 'beneficiaries', label: 'Beneficiaries and Distributions', type: 'textarea', placeholder: 'List beneficiaries and what they should receive', required: true },
      { id: 'guardianName', label: 'Guardian for Minor Children (if applicable)', type: 'text', placeholder: 'Name of guardian', required: false },
      { id: 'specialInstructions', label: 'Special Instructions', type: 'textarea', placeholder: 'Any specific wishes or instructions', required: false },
    ]
  },
  {
    id: 'power-of-attorney',
    title: 'Power of Attorney',
    description: 'Create a document authorizing someone to act on your behalf.',
    fields: [
      { id: 'principalName', label: 'Your Full Name (Principal)', type: 'text', placeholder: 'Your legal name', required: true },
      { id: 'principalAddress', label: 'Your Address', type: 'textarea', placeholder: 'Your current residential address', required: true },
      { id: 'attorneyName', label: 'Attorney-in-Fact Name', type: 'text', placeholder: 'Person you are authorizing', required: true },
      { id: 'attorneyAddress', label: 'Attorney-in-Fact Address', type: 'textarea', placeholder: 'Address of the attorney-in-fact', required: true },
      { id: 'poaType', label: 'Type of Power of Attorney', type: 'select', options: ['General', 'Limited', 'Medical', 'Financial'], required: true },
      { id: 'powers', label: 'Powers Granted', type: 'textarea', placeholder: 'Specific powers you are granting', required: true },
      { id: 'effectiveDate', label: 'Effective Date', type: 'date', required: true },
      { id: 'terminationConditions', label: 'Termination Conditions', type: 'textarea', placeholder: 'Conditions under which this power of attorney terminates', required: true },
    ]
  },
  {
    id: 'employment-contract',
    title: 'Employment Contract',
    description: 'Generate an employment agreement between employer and employee.',
    fields: [
      { id: 'employerName', label: 'Employer Name', type: 'text', placeholder: 'Company/employer name', required: true },
      { id: 'employerAddress', label: 'Employer Address', type: 'textarea', placeholder: 'Company address', required: true },
      { id: 'employeeName', label: 'Employee Name', type: 'text', placeholder: 'Full name of the employee', required: true },
      { id: 'employeeAddress', label: 'Employee Address', type: 'textarea', placeholder: 'Employee residential address', required: true },
      { id: 'position', label: 'Job Position/Title', type: 'text', placeholder: 'e.g., Software Engineer', required: true },
      { id: 'startDate', label: 'Employment Start Date', type: 'date', required: true },
      { id: 'employmentType', label: 'Employment Type', type: 'select', options: ['Full-time', 'Part-time', 'Contract', 'Probationary'], required: true },
      { id: 'salary', label: 'Salary/Compensation', type: 'text', placeholder: 'Amount and payment frequency', required: true },
      { id: 'workHours', label: 'Work Hours', type: 'text', placeholder: 'e.g., 9 AM to 6 PM, Monday to Friday', required: true },
      { id: 'benefits', label: 'Benefits', type: 'textarea', placeholder: 'Health insurance, PF, gratuity, etc.', required: false },
      { id: 'leavePolicy', label: 'Leave Policy', type: 'textarea', placeholder: 'Annual leave, sick leave, etc.', required: false },
      { id: 'terminationTerms', label: 'Termination Terms', type: 'textarea', placeholder: 'Notice period and conditions for termination', required: true },
    ]
  }
];

export default function FormGeneratorPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<FormTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generatedDocument, setGeneratedDocument] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'select' | 'fill' | 'preview'>('select');

  const handleTemplateSelect = (template: FormTemplate) => {
    setSelectedTemplate(template);
    // Initialize form data with empty values
    const initialData: Record<string, string> = {};
    template.fields.forEach(field => {
      initialData[field.id] = '';
    });
    setFormData(initialData);
    setStep('fill');
  };

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const validateForm = () => {
    if (!selectedTemplate) return false;
    
    const requiredFields = selectedTemplate.fields.filter(field => field.required);
    for (const field of requiredFields) {
      if (!formData[field.id] || formData[field.id].trim() === '') {
        setError(`Please fill in the required field: ${field.label}`);
        return false;
      }
    }
    
    setError(null);
    return true;
  };

  const generateDocument = async () => {
    if (!validateForm() || !selectedTemplate) return;
    
    setIsLoading(true);
    
    try {
      // Prepare the prompt for the AI
      const prompt = `Generate a complete ${selectedTemplate.title} with the following information:
${Object.entries(formData).map(([key, value]) => {
  const field = selectedTemplate.fields.find(f => f.id === key);
  return field ? `${field.label}: ${value}` : '';
}).filter(Boolean).join('\n')}

Please format this as a proper legal document with appropriate sections, clauses, and signature blocks.`;

      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          messages: [{ content: prompt }] 
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate document');
      }
      
      const data = await response.json();
      setGeneratedDocument(data.response);
      setStep('preview');
    } catch (error) {
      console.error('Error:', error);
      setError('An error occurred while generating the document. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!generatedDocument || !selectedTemplate) return;
    
    const element = document.createElement('a');
    const file = new Blob([generatedDocument], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${selectedTemplate.title.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const renderTemplateSelection = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {FORM_TEMPLATES.map(template => (
        <div 
          key={template.id}
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer"
          onClick={() => handleTemplateSelect(template)}
        >
          <div className="flex items-center mb-3">
            <div className="bg-indigo-100 p-3 rounded-full mr-3">
              <FaFileAlt className="text-indigo-600" size={20} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{template.title}</h3>
          </div>
          <p className="text-gray-600 mb-4">{template.description}</p>
          <button
            className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800"
          >
            Select this template <FaArrowRight className="ml-1" size={12} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderFormFields = () => {
    if (!selectedTemplate) return null;
    
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center mb-6">
          <button 
            onClick={() => setStep('select')}
            className="text-indigo-600 hover:text-indigo-800 mr-3"
          >
            ← Back to templates
          </button>
          <h2 className="text-xl font-semibold text-gray-800">{selectedTemplate.title}</h2>
        </div>
        
        {error && (
          <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-md flex items-start">
            <FaExclamationTriangle className="mr-2 mt-1 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}
        
        <form onSubmit={(e) => { e.preventDefault(); generateDocument(); }} className="space-y-6">
          {selectedTemplate.fields.map(field => (
            <div key={field.id}>
              <label htmlFor={field.id} className="block text-sm font-medium text-gray-700 mb-1">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>
              
              {field.type === 'text' && (
                <input
                  type="text"
                  id={field.id}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  required={field.required}
                />
              )}
              
              {field.type === 'textarea' && (
                <textarea
                  id={field.id}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 h-24"
                  required={field.required}
                />
              )}
              
              {field.type === 'select' && (
                <select
                  id={field.id}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  required={field.required}
                >
                  <option value="">Select an option</option>
                  {field.options?.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              )}
              
              {field.type === 'date' && (
                <input
                  type="date"
                  id={field.id}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  required={field.required}
                />
              )}
            </div>
          ))}
          
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:bg-indigo-400 transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  Generating Document...
                </>
              ) : (
                'Generate Document'
              )}
            </button>
          </div>
        </form>
      </div>
    );
  };

  const renderDocumentPreview = () => {
    if (!selectedTemplate || !generatedDocument) return null;
    
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button 
              onClick={() => setStep('fill')}
              className="text-indigo-600 hover:text-indigo-800 mr-3"
            >
              ← Back to form
            </button>
            <h2 className="text-xl font-semibold text-gray-800">{selectedTemplate.title} Preview</h2>
          </div>
          <button
            onClick={handleDownload}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <FaDownload className="mr-2" />
            Download Document
          </button>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-md border border-gray-200 whitespace-pre-wrap font-mono text-sm h-[600px] overflow-y-auto text-black">
          {generatedDocument}
        </div>
        
        <div className="mt-6 bg-green-50 p-4 rounded-md border-l-4 border-green-400">
          <div className="flex">
            <div className="flex-shrink-0">
              <FaCheck className="h-5 w-5 text-green-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-green-800">Document Successfully Generated</h3>
              <div className="mt-2 text-sm text-green-700">
                <p>
                  Your document has been generated based on the information you provided. You can download it or go back to make changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <h1 className="text-3xl font-bold mb-4">Legal Form Generator</h1>
          <p className="text-lg text-indigo-100 max-w-3xl mb-6">
            Create customized legal documents in minutes. Select a template, fill in your information, and get a professionally formatted document ready for use.
          </p>
          
          {/* Steps Indicator */}
          <div className="flex items-center justify-center max-w-3xl mx-auto mt-8">
            <div className="flex items-center w-full">
              <div className={`flex flex-col items-center ${step === 'select' ? 'text-white' : 'text-indigo-300'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'select' ? 'bg-white text-indigo-600' : 'bg-indigo-500 text-white'}`}>
                  1
                </div>
                <span className="mt-2 text-sm">Select Template</span>
              </div>
              <div className={`flex-1 h-1 mx-2 ${step === 'select' ? 'bg-indigo-400' : 'bg-white'}`}></div>
              
              <div className={`flex flex-col items-center ${step === 'fill' ? 'text-white' : 'text-indigo-300'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'fill' ? 'bg-white text-indigo-600' : step === 'preview' ? 'bg-white text-indigo-600' : 'bg-indigo-500 text-white'}`}>
                  2
                </div>
                <span className="mt-2 text-sm">Fill Details</span>
              </div>
              <div className={`flex-1 h-1 mx-2 ${step === 'preview' ? 'bg-white' : 'bg-indigo-400'}`}></div>
              
              <div className={`flex flex-col items-center ${step === 'preview' ? 'text-white' : 'text-indigo-300'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step === 'preview' ? 'bg-white text-indigo-600' : 'bg-indigo-500 text-white'}`}>
                  3
                </div>
                <span className="mt-2 text-sm">Preview & Download</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content based on current step */}
        {step === 'select' && renderTemplateSelection()}
        {step === 'fill' && renderFormFields()}
        {step === 'preview' && renderDocumentPreview()}
        
        {/* Disclaimer */}
        <div className="mt-10 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  The documents generated by this tool are provided for informational purposes only and do not constitute legal advice.
                  While we strive to create accurate and up-to-date templates, laws vary by jurisdiction and change over time.
                  We recommend having any important legal document reviewed by a qualified attorney before finalizing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
