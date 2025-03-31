'use client';

import { useState } from 'react';
import { FaMapMarkerAlt, FaSearch, FaPhone, FaGlobe, FaClock, FaDirections, FaFilter, FaBuilding } from 'react-icons/fa';

interface Court {
  id: string;
  name: string;
  type: 'Supreme Court' | 'High Court' | 'District Court' | 'Consumer Court' | 'Family Court' | 'Legal Aid Center';
  address: string;
  city: string;
  state: string;
  phone: string;
  website?: string;
  hours: string;
  distance?: number; // in km
}

// Sample data for courts across India
const COURTS_DATA: Court[] = [
  {
    id: 'sc-delhi',
    name: 'Supreme Court of India',
    type: 'Supreme Court',
    address: 'Tilak Marg, New Delhi, Delhi 110001',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '011-23388922',
    website: 'https://main.sci.gov.in/',
    hours: 'Monday to Friday: 10:00 AM - 4:30 PM'
  },
  {
    id: 'hc-delhi',
    name: 'Delhi High Court',
    type: 'High Court',
    address: 'Sher Shah Road, New Delhi, Delhi 110003',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '011-23383137',
    website: 'http://delhihighcourt.nic.in/',
    hours: 'Monday to Friday: 10:00 AM - 5:00 PM'
  },
  {
    id: 'dc-saket',
    name: 'Saket District Court',
    type: 'District Court',
    address: 'Saket District Court Complex, New Delhi, Delhi 110017',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '011-29561474',
    website: 'https://districts.ecourts.gov.in/delhi',
    hours: 'Monday to Saturday: 10:00 AM - 5:00 PM'
  },
  {
    id: 'hc-mumbai',
    name: 'Bombay High Court',
    type: 'High Court',
    address: 'High Court Building, Dr. Kane Road, Fort, Mumbai, Maharashtra 400032',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '022-22670700',
    website: 'https://bombayhighcourt.nic.in/',
    hours: 'Monday to Friday: 11:00 AM - 5:00 PM'
  },
  {
    id: 'dc-bandra',
    name: 'Bandra Family Court',
    type: 'Family Court',
    address: 'Family Court Building, Bandra East, Mumbai, Maharashtra 400051',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '022-26422222',
    hours: 'Monday to Friday: 10:00 AM - 5:30 PM'
  },
  {
    id: 'cc-mumbai',
    name: 'Mumbai Consumer Dispute Redressal Commission',
    type: 'Consumer Court',
    address: 'Sinchan Bhavan, Chunabhatti, Mumbai, Maharashtra 400022',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '022-24125123',
    hours: 'Monday to Friday: 10:30 AM - 5:00 PM'
  },
  {
    id: 'hc-kolkata',
    name: 'Calcutta High Court',
    type: 'High Court',
    address: 'High Court Building, Esplanade Row, Kolkata, West Bengal 700001',
    city: 'Kolkata',
    state: 'West Bengal',
    phone: '033-22543182',
    website: 'https://www.calcuttahighcourt.gov.in/',
    hours: 'Monday to Friday: 10:30 AM - 4:30 PM'
  },
  {
    id: 'hc-chennai',
    name: 'Madras High Court',
    type: 'High Court',
    address: 'High Court Building, Chennai, Tamil Nadu 600104',
    city: 'Chennai',
    state: 'Tamil Nadu',
    phone: '044-25301349',
    website: 'https://www.hcmadras.tn.nic.in/',
    hours: 'Monday to Friday: 10:30 AM - 5:00 PM'
  },
  {
    id: 'hc-bangalore',
    name: 'Karnataka High Court',
    type: 'High Court',
    address: 'High Court Building, Dr. Ambedkar Veedhi, Bangalore, Karnataka 560001',
    city: 'Bangalore',
    state: 'Karnataka',
    phone: '080-22220346',
    website: 'https://karnatakajudiciary.kar.nic.in/hck.php',
    hours: 'Monday to Friday: 10:30 AM - 5:00 PM'
  },
  {
    id: 'dc-bangalore',
    name: 'Bangalore City Civil Court',
    type: 'District Court',
    address: 'Mayo Hall, Bangalore, Karnataka 560001',
    city: 'Bangalore',
    state: 'Karnataka',
    phone: '080-25585900',
    hours: 'Monday to Friday: 10:00 AM - 5:30 PM'
  },
  {
    id: 'lac-delhi',
    name: 'Delhi State Legal Services Authority',
    type: 'Legal Aid Center',
    address: 'Patiala House Courts Complex, New Delhi, Delhi 110001',
    city: 'New Delhi',
    state: 'Delhi',
    phone: '011-23384781',
    website: 'https://dslsa.org/',
    hours: 'Monday to Saturday: 10:00 AM - 5:00 PM'
  },
  {
    id: 'lac-mumbai',
    name: 'Maharashtra State Legal Services Authority',
    type: 'Legal Aid Center',
    address: 'High Court Building, Fort, Mumbai, Maharashtra 400032',
    city: 'Mumbai',
    state: 'Maharashtra',
    phone: '022-22691395',
    website: 'https://legalservices.maharashtra.gov.in/',
    hours: 'Monday to Friday: 10:00 AM - 5:30 PM'
  },
  {
    id: 'lac-bangalore',
    name: 'Karnataka State Legal Services Authority',
    type: 'Legal Aid Center',
    address: 'Nyaya Degula, 1st Floor, H. Siddaiah Road, Bangalore, Karnataka 560027',
    city: 'Bangalore',
    state: 'Karnataka',
    phone: '080-22111714',
    website: 'https://kslsa.kar.nic.in/',
    hours: 'Monday to Saturday: 10:00 AM - 5:30 PM'
  }
];

// List of Indian states for the filter
const STATES = [
  'All States',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

// Court types for filter
const COURT_TYPES = [
  'All Types',
  'Supreme Court',
  'High Court',
  'District Court',
  'Consumer Court',
  'Family Court',
  'Legal Aid Center'
];

export default function CourtLocatorPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedType, setSelectedType] = useState('All Types');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [courts, setCourts] = useState<Court[]>(COURTS_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleSearch = () => {
    let filteredCourts = [...COURTS_DATA];
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filteredCourts = filteredCourts.filter(court => 
        court.name.toLowerCase().includes(query) || 
        court.address.toLowerCase().includes(query) || 
        court.city.toLowerCase().includes(query)
      );
    }
    
    // Filter by state
    if (selectedState !== 'All States') {
      filteredCourts = filteredCourts.filter(court => court.state === selectedState);
    }
    
    // Filter by court type
    if (selectedType !== 'All Types') {
      filteredCourts = filteredCourts.filter(court => court.type === selectedType);
    }
    
    // Calculate distances if user location is available
    if (userLocation) {
      filteredCourts = filteredCourts.map(court => {
        // In a real app, we would geocode the address to get lat/lng
        // For demo purposes, we're using random distances
        return {
          ...court,
          distance: Math.random() * 20 // Random distance between 0-20 km
        };
      }).sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }
    
    setCourts(filteredCourts);
  };

  const getUserLocation = () => {
    setIsLoading(true);
    setLocationError(null);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLoading(false);
          // After getting location, re-run the search to sort by distance
          handleSearch();
        },
        (error) => {
          setIsLoading(false);
          switch(error.code) {
            case error.PERMISSION_DENIED:
              setLocationError("Location access was denied. Please enable location services.");
              break;
            case error.POSITION_UNAVAILABLE:
              setLocationError("Location information is unavailable.");
              break;
            case error.TIMEOUT:
              setLocationError("The request to get location timed out.");
              break;
            default:
              setLocationError("An unknown error occurred while getting location.");
              break;
          }
        }
      );
    } else {
      setIsLoading(false);
      setLocationError("Geolocation is not supported by this browser.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-800 to-indigo-600 rounded-xl shadow-xl p-8 mb-10 text-white">
          <div className="flex items-center mb-3">
            <FaMapMarkerAlt className="text-indigo-200 mr-3" size={28} />
            <h1 className="text-3xl font-bold">Court Locator</h1>
          </div>
          <p className="text-lg text-indigo-100 max-w-3xl mb-6">
            Find courts, tribunals, and legal aid centers near you. Get directions, contact information, and operating hours.
          </p>
          
          {/* Search Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-indigo-300" />
              </div>
              <input
                type="text"
                placeholder="Search by name, city, or address..."
                className="pl-10 p-4 w-full border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-white/50 bg-indigo-700/50 text-white placeholder-indigo-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-white text-indigo-700 py-2 px-6 rounded-md hover:bg-indigo-50 transition-colors font-medium"
            >
              Search
            </button>
            <button
              onClick={getUserLocation}
              disabled={isLoading}
              className="bg-indigo-500 text-white py-2 px-6 rounded-md hover:bg-indigo-400 transition-colors font-medium flex items-center justify-center"
            >
              {isLoading ? 'Getting Location...' : 'Find Nearby Courts'}
            </button>
          </div>
          
          {locationError && (
            <div className="mt-3 bg-red-500/20 text-white p-2 rounded-md text-sm">
              {locationError}
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center mb-4">
            <FaFilter className="text-indigo-600 mr-2" />
            <h2 className="text-lg font-medium text-gray-800">Filters</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                State
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {STATES.map(state => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Court Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {COURT_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-medium text-gray-800">
              {courts.length} {courts.length === 1 ? 'Result' : 'Results'} Found
            </h2>
          </div>
          
          {courts.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {courts.map(court => (
                <div key={court.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div className="mb-4 md:mb-0">
                      <div className="flex items-center mb-2">
                        <div className="p-2 rounded-md bg-indigo-100 mr-3">
                          <FaBuilding className="text-indigo-600" size={18} />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">{court.name}</h3>
                      </div>
                      
                      <div className="flex items-start mb-2">
                        <FaMapMarkerAlt className="text-gray-500 mt-1 mr-2 flex-shrink-0" />
                        <p className="text-gray-600">{court.address}</p>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          {court.type}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {court.city}, {court.state}
                        </span>
                        {court.distance && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            {court.distance.toFixed(1)} km away
                          </span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center text-gray-600">
                          <FaPhone className="mr-2 text-gray-500" />
                          <a href={`tel:${court.phone}`} className="hover:text-indigo-600 transition-colors">
                            {court.phone}
                          </a>
                        </div>
                        
                        {court.website && (
                          <div className="flex items-center text-gray-600">
                            <FaGlobe className="mr-2 text-gray-500" />
                            <a 
                              href={court.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="hover:text-indigo-600 transition-colors"
                            >
                              Website
                            </a>
                          </div>
                        )}
                        
                        <div className="flex items-center text-gray-600">
                          <FaClock className="mr-2 text-gray-500" />
                          <span>{court.hours}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(court.name + ' ' + court.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                      >
                        <FaDirections className="mr-2" />
                        Get Directions
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <FaSearch className="mx-auto text-gray-400 mb-4" size={40} />
              <h3 className="text-lg font-medium text-gray-800 mb-2">No courts found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters to find courts in your area.
              </p>
            </div>
          )}
        </div>
        
        {/* Information Section */}
        <div className="mt-10 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">About Court Types</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">Supreme Court</h3>
              <p className="text-sm text-gray-600">
                The highest judicial forum and final court of appeal under the Constitution of India. Located in New Delhi.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">High Courts</h3>
              <p className="text-sm text-gray-600">
                The principal civil courts of original jurisdiction in each state and union territory.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">District Courts</h3>
              <p className="text-sm text-gray-600">
                Subordinate to the High Court and handle both civil and criminal matters within a district.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">Consumer Courts</h3>
              <p className="text-sm text-gray-600">
                Special courts that deal with cases regarding consumer disputes and grievances.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">Family Courts</h3>
              <p className="text-sm text-gray-600">
                Courts that handle family-related matters such as marriage, divorce, custody, and maintenance.
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-medium text-indigo-700 mb-2">Legal Aid Centers</h3>
              <p className="text-sm text-gray-600">
                Provide free legal services to eligible individuals who cannot afford legal representation.
              </p>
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
                  The information provided on this page is for general informational purposes only. While we strive to keep the information up-to-date and accurate, we make no representations or warranties of any kind about the completeness, accuracy, reliability, or availability of the information. Always verify court information before visiting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
