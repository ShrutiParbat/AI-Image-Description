# AI Image Description

An AI-powered web application that analyzes an uploaded image and generates a natural-language description using the Gemini Vision API.

## Overview

AI Image Description is a full-stack web development project built with React, Node.js, and Express.js. It allows users to provide an image and obtain an AI-generated description of its visual content.

## Technologies Used

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **AI Integration:** Gemini Vision API
- **Package Management:** npm
- **Version Control:** Git and GitHub

## Project Structure

```text
AI-Image-Description/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── server.js
│   └── package.json
└── .gitignore
```

## Key Features

- Image description generation using AI
- React-based frontend
- Node.js and Express.js backend
- Integration with the Gemini Vision API
- Separate client and server structure

## Getting Started

### Prerequisites

- Node.js and npm installed
- A Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/ShrutiParbat/AI-Image-Description.git
cd AI-Image-Description
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and add your Gemini API key using the environment variable name expected by `server.js`.

Example:

```env
GEMINI_API_KEY=your_api_key_here
```

**Important:** Replace the example variable name if your backend code uses a different one. Never upload your actual API key to GitHub.

Start the backend using the command configured in your project. If `server.js` starts the application directly, run:

```bash
node server.js
```

### 3. Set Up the Frontend

Open a new terminal from the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Environment Variables

Keep your API credentials in the backend `.env` file. Ensure `.env` is included in `.gitignore` and never commit secret keys.

## Learning Outcomes

This project provides practical experience with React, Express.js, backend API integration, environment variables, and connecting a frontend application with an AI service.

## Author

**Shruti Parbat**

- GitHub: [ShrutiParbat](https://github.com/ShrutiParbat)
- LinkedIn: [Shruti Parbat](https://www.linkedin.com/in/shruti-santosh-parbat-17135034a/)

## License

No license has been specified for this project yet.
