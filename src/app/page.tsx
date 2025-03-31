import Image from "next/image";
import Link from "next/link";
import { FaBalanceScale, FaFileAlt, FaComments, FaInfoCircle, FaArrowRight, FaGavel, FaUserShield } from "react-icons/fa";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Gradient Background */}
      <section className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Making Legal Information <span className="text-indigo-300">Accessible to Everyone</span>
              </h1>
              <p className="text-xl mb-8 text-gray-200 leading-relaxed">
                NyayaSahayak helps you understand the Indian judiciary system with AI-powered legal assistance and document templates, designed for those who can't afford legal consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/chat"
                  className="bg-white text-indigo-900 px-6 py-3 rounded-md font-medium text-lg hover:bg-gray-100 transition-colors flex items-center justify-center group"
                >
                  Talk to Legal Assistant
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/templates"
                  className="bg-transparent border border-white text-white px-6 py-3 rounded-md font-medium text-lg hover:bg-indigo-800 transition-colors"
                >
                  Browse Templates
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 bg-indigo-500 rounded-lg blur-md opacity-30"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-indigo-300/30">
                  <Image
                    src="/justice.svg"
                    alt="Justice illustration"
                    width={500}
                    height={400}
                    className="rounded-lg"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How NyayaSahayak Can Help You</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform provides tools and resources to help you navigate the Indian legal system with confidence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
              <div className="text-indigo-600 mb-4 bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center">
                <FaBalanceScale size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Legal Guidance</h3>
              <p className="text-gray-600">
                Get AI-powered guidance on legal matters in simple, easy-to-understand language.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
              <div className="text-indigo-600 mb-4 bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center">
                <FaFileAlt size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Document Templates</h3>
              <p className="text-gray-600">
                Access ready-to-use templates for common legal documents and forms.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
              <div className="text-indigo-600 mb-4 bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center">
                <FaComments size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Interactive Chat</h3>
              <p className="text-gray-600">
                Ask questions and get personalized responses about your legal concerns.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow transform hover:-translate-y-1 transition-transform duration-300">
              <div className="text-indigo-600 mb-4 bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center">
                <FaInfoCircle size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Educational Resources</h3>
              <p className="text-gray-600">
                Learn about the Indian judiciary system with our comprehensive guides.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section with Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three simple steps to get the legal assistance you need
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-200"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="relative text-center">
                <div className="bg-indigo-600 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
                  <span className="text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Describe Your Issue</h3>
                <p className="text-gray-600">
                  Tell our AI assistant about your legal concern or question in simple terms.
                </p>
              </div>
              <div className="relative text-center">
                <div className="bg-indigo-600 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
                  <span className="text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Get Personalized Guidance</h3>
                <p className="text-gray-600">
                  Receive clear explanations and guidance tailored to your specific situation.
                </p>
              </div>
              <div className="relative text-center">
                <div className="bg-indigo-600 text-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
                  <span className="text-2xl font-bold">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Access Resources</h3>
                <p className="text-gray-600">
                  Use our templates and guides to take the next steps with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Legal Assistance?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Start using our AI-powered legal assistant today and get the information you need.
          </p>
          <Link
            href="/chat"
            className="bg-white text-indigo-900 px-8 py-4 rounded-md font-medium text-lg hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            Get Started Now
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why People Trust Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from people who have used NyayaSahayak to navigate their legal concerns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaUserShield className="text-indigo-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Rajesh Kumar</h4>
                  <p className="text-gray-500 text-sm">Delhi</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "NyayaSahayak helped me understand my rights as a tenant. The templates for rental agreements were exactly what I needed."
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaUserShield className="text-indigo-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Priya Sharma</h4>
                  <p className="text-gray-500 text-sm">Mumbai</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The AI assistant explained the consumer protection laws in simple terms. I was able to file a complaint confidently."
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-indigo-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                  <FaUserShield className="text-indigo-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Amit Patel</h4>
                  <p className="text-gray-500 text-sm">Ahmedabad</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "I couldn't afford a lawyer, but NyayaSahayak gave me the information I needed about filing an RTI application."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-10 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
            <div className="flex items-start">
              <div className="flex-shrink-0 pt-0.5">
                <FaGavel className="text-yellow-500 h-5 w-5" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-gray-900">Important Disclaimer</h3>
                <div className="mt-2 text-sm text-gray-600">
                  <p>
                    The information provided on this website is for general informational purposes only and does not constitute legal advice.
                    While we strive to provide accurate and up-to-date information, we make no warranties regarding the completeness, reliability,
                    or accuracy of this information. For professional legal advice, please consult with a qualified attorney.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
