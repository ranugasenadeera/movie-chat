# Movie Chat Application

A React + Node.js chat application that integrates with multiple LLM APIs (OpenAI via GitHub Models) for movie-related conversations.

## Features
- Movie-focused AI assistant
- Real-time chat interface
- LLM provider support (OpenAI)
- Responsive React frontend with TypeScript

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd movie-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   GITHUB_TOKEN=your_github_personal_access_token
   HF_API_TOKEN=your_huggingface_api_token
   PORT=3000
   ```

4. **Start the application**
   ```bash
   # Start the backend server
   npm run server
   
   # In another terminal, start the frontend
   npm run dev
   ```

## API Endpoints
- `POST /api/chat` - OpenAI chat completion via GitHub Copilot
- `POST /api/hf-chat` - Hugging Face model inference

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express
- **APIs**: OpenAI (via GitHub)

## Environment Variables
| Variable | Description |
|----------|-------------|
| `GITHUB_TOKEN` | GitHub Personal Access Token for AI model access |
| `HF_API_TOKEN` | Hugging Face API token for model inference |
| `PORT` | Server port (default: 3000) |
