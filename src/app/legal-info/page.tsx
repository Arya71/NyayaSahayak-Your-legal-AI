'use client';

import { useState, useEffect } from 'react';
import { FaBalanceScale, FaGavel, FaUniversity, FaBook, FaChevronDown, FaChevronUp, FaSearch, FaHandshake, FaShieldAlt, FaArrowUp } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

interface InfoSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string;
  summary: string;
}

const LegalInfoPage = () => {
  const [openSection, setOpenSection] = useState<string | null>('structure');
  const [searchTerm, setSearchTerm] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const infoSections: InfoSection[] = [
    {
      id: 'structure',
      title: 'Structure of Indian Judiciary',
      icon: <FaUniversity className="text-indigo-600" size={24} />,
      summary: 'Learn about the hierarchical structure of Indian courts from the Supreme Court to District Courts.',
      content: `
## Structure of the Indian Judiciary

The Indian judiciary system follows a hierarchical structure with the Supreme Court at the top, followed by High Courts at the state level, and District Courts at the district level.

### Supreme Court of India
- Located in New Delhi
- Highest court and final court of appeal
- Comprises the Chief Justice of India and 33 other judges
- Has original, appellate, and advisory jurisdiction
- Guardian of the Constitution

### High Courts
- Present in each state and some union territories
- Have jurisdiction over the entire state/UT
- Have original and appellate jurisdiction
- Can issue writs for enforcement of fundamental rights

### District Courts
- Present in each district
- Civil Courts handle civil cases
- Criminal Courts (Sessions Courts and Magistrate Courts) handle criminal cases
- Family Courts handle family disputes

### Specialized Tribunals
- National Green Tribunal
- Income Tax Appellate Tribunal
- Administrative Tribunals
- Consumer Forums
      `
    },
    {
      id: 'rights',
      title: 'Fundamental Rights & Legal Remedies',
      icon: <FaBook className="text-indigo-600" size={24} />,
      summary: 'Understand your constitutional rights and the legal remedies available to protect them.',
      content: `
## Fundamental Rights & Legal Remedies

### Fundamental Rights (Articles 12-35)
- **Right to Equality (Articles 14-18)**: Equality before law, prohibition of discrimination
- **Right to Freedom (Articles 19-22)**: Freedom of speech, expression, assembly, association, movement, etc.
- **Right against Exploitation (Articles 23-24)**: Prohibition of trafficking and forced labor
- **Right to Freedom of Religion (Articles 25-28)**: Freedom to practice and propagate religion
- **Cultural and Educational Rights (Articles 29-30)**: Protection of interests of minorities
- **Right to Constitutional Remedies (Article 32)**: Right to approach Supreme Court for enforcement of rights

### Legal Remedies
- **Writ Petitions**: Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto
- **Public Interest Litigation (PIL)**: Filed for protection of public interest
- **Review and Curative Petitions**: To review court judgments
- **Right to Information (RTI)**: To obtain information from public authorities
      `
    },
    {
      id: 'criminal',
      title: 'Criminal Justice System',
      icon: <FaGavel className="text-indigo-600" size={24} />,
      summary: 'Explore the criminal justice process from FIR to trial and the rights of the accused.',
      content: `
## Criminal Justice System in India

### Key Legislation
- **Indian Penal Code (IPC), 1860**: Defines criminal offenses and punishments
- **Code of Criminal Procedure (CrPC), 1973**: Establishes procedures for investigation, trial, and punishment
- **Indian Evidence Act, 1872**: Rules for admissibility of evidence

### Criminal Procedure
1. **First Information Report (FIR)**: Initial complaint lodged with police
2. **Investigation**: Police collect evidence, record statements
3. **Charge Sheet**: Filed by police if sufficient evidence exists
4. **Trial**: Conducted in appropriate court based on offense severity
5. **Judgment**: Conviction or acquittal
6. **Appeal**: Can be filed in higher courts

### Rights of the Accused
- Right to know the grounds of arrest
- Right to legal representation
- Right to be produced before a magistrate within 24 hours
- Right to fair trial
- Protection against self-incrimination
- Right to bail (for bailable offenses)
      `
    },
    {
      id: 'civil',
      title: 'Civil Justice System',
      icon: <FaBalanceScale className="text-indigo-600" size={24} />,
      summary: 'Learn about civil laws, procedures, and the types of civil cases in the Indian legal system.',
      content: `
## Civil Justice System in India

### Key Legislation
- **Code of Civil Procedure (CPC), 1908**: Establishes procedures for civil cases
- **Indian Contract Act, 1872**: Governs contracts and agreements
- **Specific Relief Act, 1963**: Provides for specific performance of contracts
- **Limitation Act, 1963**: Sets time limits for filing suits

### Civil Procedure
1. **Plaint**: Initial complaint filed by plaintiff
2. **Summons**: Court issues notice to defendant
3. **Written Statement**: Defendant's response to the plaint
4. **Framing of Issues**: Court identifies disputed points
5. **Evidence**: Parties present evidence
6. **Arguments**: Lawyers present arguments
7. **Judgment and Decree**: Court's decision

### Types of Civil Cases
- Property disputes
- Matrimonial disputes
- Contract disputes
- Intellectual property disputes
- Consumer disputes
- Rent and tenancy disputes
      `
    },
    {
      id: 'adr',
      title: 'Alternative Dispute Resolution',
      icon: <FaHandshake className="text-indigo-600" size={24} />,
      summary: 'Discover alternatives to court litigation like arbitration, mediation, and Lok Adalats.',
      content: `
## Alternative Dispute Resolution (ADR) in India

ADR mechanisms provide alternatives to traditional litigation, offering faster and less expensive resolution of disputes.

### Types of ADR Mechanisms

#### Arbitration
- Governed by the Arbitration and Conciliation Act, 1996
- Parties appoint an arbitrator to resolve the dispute
- Decision (award) is binding on parties
- Limited grounds for challenging the award in court

#### Mediation
- Neutral third party (mediator) facilitates discussion
- Non-binding process
- Focuses on finding mutually acceptable solution
- Court-annexed mediation centers available

#### Conciliation
- Similar to mediation but more formal
- Conciliator can propose solutions
- Settlement agreement has the status of an arbitral award

#### Lok Adalat (People's Court)
- Statutory forum for conciliatory settlement
- No court fees
- Decision is binding and treated as a civil court decree
- No appeal against Lok Adalat award
      `
    },
    {
      id: 'consumer',
      title: 'Consumer Protection',
      icon: <FaShieldAlt className="text-indigo-600" size={24} />,
      summary: 'Understand your rights as a consumer and how to file complaints under the Consumer Protection Act.',
      content: `
## Consumer Protection in India

### Consumer Protection Act, 2019
- Replaced the earlier Consumer Protection Act, 1986
- Established Central Consumer Protection Authority (CCPA)
- Introduced provisions for product liability, misleading advertisements, and e-commerce

### Consumer Dispute Redressal Commissions
- **District Commission**: For claims up to ₹1 crore
- **State Commission**: For claims between ₹1 crore and ₹10 crores
- **National Commission**: For claims above ₹10 crores

### Filing a Consumer Complaint
1. Identify the appropriate forum based on claim amount
2. File a complaint with details of the dispute
3. Pay the prescribed fee
4. Attend hearings
5. Obtain order/judgment

### Rights of Consumers
- Right to safety
- Right to information
- Right to choose
- Right to be heard
- Right to seek redressal
- Right to consumer education
      `
    }
  ];

  const filteredSections = infoSections.filter(section => 
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 via-indigo-700 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-10"></div>
          <div className="relative z-10">
            <h1 className="text-4xl font-bold mb-4">Legal Information</h1>
            <p className="text-lg text-indigo-100 max-w-3xl mb-8">
              Understand the Indian legal system, your rights, and legal procedures. This information is designed to help you navigate the legal landscape with confidence.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-indigo-300" />
              </div>
              <input
                type="text"
                placeholder="Search legal information..."
                className="pl-10 p-4 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 bg-indigo-700/50 text-white placeholder-indigo-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Navigation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {infoSections.map(section => (
              <button
                key={section.id}
                onClick={() => {
                  setOpenSection(section.id);
                  document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-indigo-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mr-3 bg-indigo-100 p-3 rounded-full">{section.icon}</div>
                <div className="text-left">
                  <h3 className="font-medium text-gray-900">{section.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{section.summary}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {filteredSections.map(section => (
            <div 
              key={section.id}
              id={section.id}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div className="flex items-center">
                  <div className="mr-4 bg-indigo-100 p-3 rounded-full">
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                    <p className="text-gray-600 mt-1">{section.summary}</p>
                  </div>
                </div>
                <div className="ml-4 bg-indigo-100 p-2 rounded-full">
                  {openSection === section.id ? (
                    <FaChevronUp className="text-indigo-600" />
                  ) : (
                    <FaChevronDown className="text-indigo-600" />
                  )}
                </div>
              </button>
              
              {openSection === section.id && (
                <div className="px-6 pb-6 prose prose-indigo max-w-none">
                  <div className="border-t border-gray-200 pt-4">
                    <ReactMarkdown 
                      components={{
                        h2: ({node, ...props}) => <h2 className="text-2xl text-indigo-700 font-bold mb-4" {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-xl text-indigo-700 font-semibold mt-6 mb-3" {...props} />,
                        h4: ({node, ...props}) => <h4 className="text-lg text-indigo-700 font-medium mt-4 mb-2" {...props} />,
                        strong: ({node, ...props}) => <strong className="text-indigo-600 font-semibold" {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-2 my-4" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-5 space-y-2 my-4" {...props} />,
                        li: ({node, ...props}) => <li className="text-gray-800 pl-1" {...props} />,
                        p: ({node, ...props}) => <p className="text-gray-800 my-3" {...props} />
                      }}
                    >
                      {section.content}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          ))}

          {filteredSections.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl shadow-md">
              <FaSearch className="mx-auto text-gray-400 mb-4" size={40} />
              <p className="text-gray-500 text-lg mb-4">No information found matching your search term.</p>
              <button
                onClick={() => setSearchTerm('')}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition-colors"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">Disclaimer</h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  The information provided on this page is for general informational purposes only and does not constitute legal advice.
                  While we strive to keep the information accurate and up-to-date, we make no representations or warranties of any kind about the completeness,
                  accuracy, reliability, suitability, or availability of the information. Any reliance you place on such information is strictly at your own risk.
                  For specific legal advice, please consult with a qualified legal professional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      {/* Add a subtle background pattern */}
      <style jsx global>{`
        .bg-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm63 31c1.657 0 3-1.343 3-3s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
      `}</style>
    </div>
  );
};

export default LegalInfoPage;
