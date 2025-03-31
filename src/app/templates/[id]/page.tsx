'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaArrowLeft, FaDownload, FaFileAlt, FaEdit } from 'react-icons/fa';

interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  language: 'English' | 'Hindi' | 'Both';
  content: string;
  popular?: boolean;
}

const templates: Template[] = [
  {
    id: 'police-complaint',
    title: 'Police Complaint',
    description: 'Template for filing a police complaint (FIR) with proper format and essential details.',
    category: 'Criminal',
    language: 'Both',
    popular: true,
    content: `
[Your Name]
[Your Address]
[City, State, PIN]
[Contact Number]
[Email Address]

Date: [Date]

To,
The Station House Officer,
[Police Station Name],
[Police Station Address],
[City, State, PIN]

Subject: Complaint regarding [brief description of the incident]

Respected Sir/Madam,

I, [Your Full Name], resident of [Your Complete Address], wish to report the following incident:

1. Date and Time of Incident: [Specify date and approximate time]
2. Place of Incident: [Provide complete address/location]
3. Details of the Incident:
   [Provide a detailed description of what happened in chronological order. Include all relevant facts, names of persons involved (if known), description of suspects (if applicable), details of any witnesses, and any other information that might help in the investigation.]

4. Details of Loss/Injury (if any):
   [Describe any physical injury sustained or property damaged/stolen]

5. Suspects (if known):
   Name: [Name of suspect(s) if known]
   Description: [Physical description, distinguishing features]
   Address: [Address if known]

6. Witnesses (if any):
   Name: [Name of witness(es)]
   Contact: [Contact details]

I request you to register an FIR based on the above complaint and take appropriate action as per the law. I am willing to cooperate with the investigation and provide any additional information required.

Yours faithfully,

[Your Signature]
[Your Name]
[Date]

Enclosures:
1. [List any supporting documents attached]
2. [e.g., Medical reports, photographs, etc.]
    `
  },
  {
    id: 'consumer-complaint',
    title: 'Consumer Complaint',
    description: 'Format for filing a complaint with the Consumer Forum regarding defective products or services.',
    category: 'Consumer',
    language: 'Both',
    popular: true,
    content: `
BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL FORUM
[Name of District]

CONSUMER COMPLAINT NO. _______ OF 20__

[Your Name]
[Your Address]
[Contact Number]
[Email]                                                                                        ...COMPLAINANT

VERSUS

[Name of Opposite Party/Company]
[Address of Opposite Party]                                                         ...OPPOSITE PARTY

COMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

RESPECTFULLY SHOWETH:

1. Details of the Complainant:
   Name: [Your Full Name]
   Address: [Your Complete Address]
   Contact: [Phone Number, Email]

2. Details of the Opposite Party:
   Name: [Name of Company/Service Provider]
   Address: [Complete Address]
   Contact: [If available]

3. Details of Product/Service:
   a) Date of purchase/service availed: [Date]
   b) Bill/Invoice/Receipt Number: [Number]
   c) Amount paid: Rs. [Amount]
   d) Warranty/Guarantee details: [If applicable]

4. Facts of the Case:
   [Provide a detailed chronological account of the events, including:
   - When and where you purchased the product/service
   - What defect/deficiency you noticed
   - When and how you notified the opposite party
   - What response you received
   - Any other relevant facts]

5. Defect/Deficiency in Product/Service:
   [Describe in detail the exact nature of the defect in the product or deficiency in service]

6. Evidence:
   [List all documents you are attaching to support your claim, such as:
   - Copy of bill/invoice/receipt
   - Warranty/guarantee card
   - Correspondence with the opposite party
   - Photographs of defective product
   - Expert opinion, if any
   - Any other relevant evidence]

7. Relief Sought:
   In view of the above facts, I request the Hon'ble Forum to direct the Opposite Party to:
   a) [Replace the defective product/Re-render the service]
   b) Refund the amount of Rs. [Amount] paid by me
   c) Pay compensation of Rs. [Amount] for the mental agony, harassment, and inconvenience caused
   d) Pay the cost of this complaint
   e) [Any other specific relief]

8. Declaration:
   I declare that the information given above is true to the best of my knowledge and belief.

Place: [Place]
Date: [Date]

[Your Signature]
[Your Name]
COMPLAINANT

VERIFICATION
Verified at [Place] on this [Date] that the contents of the above complaint are true and correct to the best of my knowledge and belief and nothing material has been concealed therefrom.

[Your Signature]
[Your Name]
COMPLAINANT

List of Enclosures:
1. Copy of bill/invoice/receipt
2. [Other documents as mentioned in point 6]
    `
  },
  {
    id: 'rental-agreement',
    title: 'Rental Agreement',
    description: 'Standard rental/lease agreement template with customizable terms and conditions.',
    category: 'Property',
    language: 'Both',
    popular: true,
    content: `
RENTAL AGREEMENT

THIS RENTAL AGREEMENT is made on this [Date] day of [Month], [Year]

BETWEEN

[Owner's Name], son/daughter/wife of [Father's/Husband's Name], resident of [Owner's Address] (hereinafter referred to as the "LESSOR/OWNER" which expression shall, unless repugnant to the context or meaning thereof, be deemed to include his/her heirs, legal representatives, executors, and administrators) of the ONE PART

AND

[Tenant's Name], son/daughter/wife of [Father's/Husband's Name], resident of [Tenant's Permanent Address] (hereinafter referred to as the "LESSEE/TENANT" which expression shall, unless repugnant to the context or meaning thereof, be deemed to include his/her heirs, legal representatives, executors, and administrators) of the OTHER PART.

WHEREAS the LESSOR is the absolute owner of the property situated at [Complete Address of the Rental Property] (hereinafter referred to as the "PREMISES").

AND WHEREAS the LESSEE has requested the LESSOR to let out the PREMISES to the LESSEE, and the LESSOR has agreed to let out the same to the LESSEE on the terms and conditions as set out hereinafter.

NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:

1. PREMISES:
   The PREMISES consists of [Description of the property, e.g., 2BHK apartment, floor area, amenities included, etc.].

2. TERM:
   The LESSOR hereby lets and the LESSEE hereby takes on rent the PREMISES for a period of [Duration, e.g., 11 months] commencing from [Start Date] and ending on [End Date], both days inclusive (hereinafter referred to as the "TERM").

3. RENT:
   The LESSEE shall pay to the LESSOR a monthly rent of Rs. [Amount in figures] (Rupees [Amount in words] only) payable in advance on or before the [Day, e.g., 5th] day of each English calendar month.

4. SECURITY DEPOSIT:
   The LESSEE has paid to the LESSOR a sum of Rs. [Amount in figures] (Rupees [Amount in words] only) as interest-free refundable security deposit, the receipt of which the LESSOR hereby acknowledges. The security deposit shall be refunded to the LESSEE at the time of vacating the PREMISES after deducting any unpaid rent, charges for damages, if any, caused to the PREMISES by the LESSEE.

5. ELECTRICITY AND WATER CHARGES:
   The LESSEE shall pay all electricity and water charges as per the respective meter readings and bills raised by the concerned authorities during the TERM.

6. MAINTENANCE CHARGES:
   The [LESSOR/LESSEE] shall pay the monthly maintenance charges of Rs. [Amount] to the [Society/Association].

7. LESSEE'S COVENANTS:
   The LESSEE hereby covenants with the LESSOR as follows:
   a) To pay the rent, electricity, water, and other charges as agreed above.
   b) To keep the PREMISES in good and tenantable condition.
   c) Not to make any structural alterations or additions to the PREMISES without the prior written consent of the LESSOR.
   d) Not to sublet, assign, or part with the possession of the PREMISES or any part thereof.
   e) To use the PREMISES for residential purposes only.
   f) To permit the LESSOR or his authorized agents to enter the PREMISES at reasonable hours for inspection or repairs.
   g) To hand over vacant and peaceful possession of the PREMISES to the LESSOR on expiry or earlier termination of this Agreement in the same condition as it was at the commencement of the TERM, subject to normal wear and tear.

8. LESSOR'S COVENANTS:
   The LESSOR hereby covenants with the LESSEE as follows:
   a) That the LESSEE paying the rent and observing the terms and conditions herein contained shall peacefully hold and enjoy the PREMISES during the TERM without any interruption by the LESSOR.
   b) To keep the PREMISES wind and water tight and carry out all major repairs that may be required.

9. TERMINATION:
   Either party may terminate this Agreement before the expiry of the TERM by giving [Notice Period, e.g., one month] prior notice in writing to the other party.

10. RENEWAL:
    This Agreement may be renewed for a further period as may be mutually agreed upon by both parties on fresh terms and conditions.

IN WITNESS WHEREOF the parties hereto have set their hands on the day, month, and year first above written.

SIGNED AND DELIVERED by the LESSOR
[LESSOR's Signature]
[LESSOR's Name]

SIGNED AND DELIVERED by the LESSEE
[LESSEE's Signature]
[LESSEE's Name]

WITNESSES:
1. [Signature]
   [Name]
   [Address]

2. [Signature]
   [Name]
   [Address]
    `
  },
  {
    id: 'right-to-information',
    title: 'RTI Application',
    description: 'Format for filing a Right to Information request to government departments.',
    category: 'Administrative',
    language: 'Both',
    popular: true,
    content: `
APPLICATION UNDER RIGHT TO INFORMATION ACT, 2005

To,
The Public Information Officer,
[Name of the Public Authority/Department],
[Complete Address]

Subject: Request for information under Section 6(1) of the RTI Act, 2005

Sir/Madam,

I would like to seek the following information under the provisions of the Right to Information Act, 2005:

1. Information Sought:
   [Clearly specify the information you are seeking. Be precise and specific. You can list multiple items.]
   a) 
   b) 
   c) 

2. Period to which the information relates:
   [Specify the time period for which you are seeking the information, if applicable]

3. Description of the purpose for which information is required:
   [This is optional. You are not obliged to give reasons for seeking information]

4. Whether information is required by post or in person:
   [Specify whether you want the information by post or will collect it in person]

5. Whether the applicant belongs to Below Poverty Line (BPL) category:
   [If yes, attach a copy of the BPL card]

I am enclosing an application fee of Rs. 10/- by [mode of payment - IPO/DD/Banker's Cheque/Court Fee Stamp].

I hereby state that the information sought does not fall within the restrictions contained in Section 8 and 9 of the RTI Act, 2005 and to the best of my knowledge, it pertains to your office.

Kindly provide the information as requested. In case the requested information does not fall within your jurisdiction, I request you to forward this application to the concerned Public Authority under Section 6(3) of the RTI Act, 2005 and inform me about the same.

Yours faithfully,

[Your Signature]
Date: [Date]
Place: [Place]

Applicant Details:
Name: [Your Full Name]
Address: [Your Complete Postal Address]
Phone: [Your Contact Number]
Email: [Your Email Address]

Enclosures:
1. Application fee of Rs. 10/- by [mode of payment]
2. [Any other relevant document, if applicable]
    `
  }
];

export default function TemplateDetailPage({ params }: { params: { id: string } }) {
  const [template, setTemplate] = useState<Template | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');
  const router = useRouter();

  useEffect(() => {
    const foundTemplate = templates.find(t => t.id === params.id);
    if (foundTemplate) {
      setTemplate(foundTemplate);
      setEditedContent(foundTemplate.content);
    } else {
      router.push('/templates');
    }
  }, [params.id, router]);

  const handleDownload = () => {
    if (!template) return;
    
    const element = document.createElement('a');
    const file = new Blob([editedContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${template.title.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!template) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <p className="text-gray-600">Loading template...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <Link 
                href="/templates" 
                className="mr-4 text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                <FaArrowLeft size={20} />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{template.title}</h1>
                <p className="text-gray-600 mt-1">{template.description}</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="inline-flex items-center px-4 py-2 border border-indigo-600 text-sm font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <FaEdit className="mr-2" />
                {isEditing ? 'View Template' : 'Customize'}
              </button>
              <button
                onClick={handleDownload}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <FaDownload className="mr-2" />
                Download
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
              {template.category}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {template.language}
            </span>
          </div>
        </div>

        {/* Template Content */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-100 p-3 rounded-full mr-3">
                <FaFileAlt className="text-indigo-600" size={20} />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                {isEditing ? 'Edit Template' : 'Template Preview'}
              </h2>
            </div>
            
            {isEditing ? (
              <textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="w-full h-[600px] p-4 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-black"
              />
            ) : (
              <div className="bg-white p-6 rounded-md border border-gray-200 whitespace-pre-wrap font-mono text-sm h-[600px] overflow-y-auto text-black">
                {editedContent}
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">How to Use This Template</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-600">
            <li>Review the template and customize it according to your specific needs.</li>
            <li>Replace all placeholder text (indicated by [brackets]) with your actual information.</li>
            <li>Download the customized template using the Download button.</li>
            <li>Print the document and sign where required.</li>
            <li>Submit or use the document as needed for your legal purposes.</li>
          </ol>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  This template is provided for informational purposes only and does not constitute legal advice.
                  While we strive to keep these templates up-to-date with current laws, we recommend consulting with
                  a qualified attorney before finalizing any legal document.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
