# NyayaSahayak - Legal Assistance for Everyone

NyayaSahayak is a web application designed to make the Indian judiciary system more accessible to middle-class Indians who may not be able to afford legal consultation. The platform provides AI-powered legal guidance, document templates, and educational resources about the Indian legal system.

## Features

- **AI-Powered Legal Assistant**: Interactive chat interface using Gemini 1.5 Pro to answer legal questions in both Hindi and English
- **Legal Document Templates**: Ready-to-use templates for common legal documents like police complaints, rental agreements, and more
- **Educational Resources**: Comprehensive guides about the Indian judiciary system, legal processes, and rights
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **AI Integration**: Google Generative AI (Gemini 1.5 Pro)
- **Styling**: Tailwind CSS, React Icons

## Getting Started

First, install the dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory with your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `/src/app/api/gemini`: API route for Gemini AI integration
- `/src/app/chat`: Legal assistant chat interface
- `/src/app/templates`: Legal document templates
- `/src/app/legal-info`: Educational content about the Indian judiciary system
- `/src/app/components`: Reusable UI components

## Disclaimer

The information provided on this platform is for general informational purposes only and does not constitute legal advice. For professional legal advice, please consult with a qualified attorney.

## License

This project is open-source and available under the MIT License.
