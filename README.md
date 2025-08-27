# AI Chat Platform with Groq API

A modern, optimized chat platform built with React, TypeScript, and the Groq API. Features a clean UI, multiple AI models, and secure API key management.

## Features

- 🤖 Multiple AI model support via Groq API
- 🔐 Secure API key management with local storage
- 💬 Real-time chat interface
- 🎨 Modern UI with Tailwind CSS and Radix UI
- 📱 Responsive design
- 🔄 Error handling with boundaries
- 🏗️ Clean architecture with custom hooks
- 📦 TypeScript for type safety

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- A Groq API key ([Get one here](https://console.groq.com/))

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Configuration

1. On first launch, you'll be prompted to enter your Groq API key
2. The API key is stored securely in your browser's local storage
3. You can change models and manage settings via the settings dialog

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── ChatHeader.tsx  # Chat header with settings
│   ├── ChatInput.tsx   # Message input component
│   ├── ChatMessages.tsx# Messages display
│   ├── Message.tsx     # Individual message
│   └── ErrorBoundary.tsx # Error handling
├── hooks/              # Custom React hooks
│   ├── useApiKey.ts    # API key management
│   ├── useChat.ts      # Chat state management
│   └── useModels.ts    # Model selection logic
├── services/           # External services
│   └── groq.ts         # Groq API integration
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared types
├── constants/          # Application constants
│   └── app.ts          # Configuration constants
├── utils/              # Utility functions
│   └── modelHelpers.ts # Model display helpers
└── App.tsx             # Main application component
```

## Security

- API keys are stored locally and never sent to external servers
- No hardcoded credentials in the codebase
- Error boundaries prevent crashes from propagating

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Radix UI** - UI components
- **Groq API** - AI models

## Original Design

This project is based on the Figma design available at: https://www.figma.com/design/ssN3PHJm5znD8aUIdQagr0/AI-Chat-Platform-with-Groq-API