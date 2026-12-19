# AI Image Description

An AI-powered web application that generates descriptions of uploaded images using the Gemini Vision API.

## Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- Gemini Vision API
- JavaScript and CSS

## Features

- Upload an image for AI-powered description generation.
- React-based frontend.
- Express.js backend for handling API requests.
- Integration with Google's Gemini Vision API.

## Project Structure

- `client/` — Frontend application
- `server/` — Backend application

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ShrutiParbat/AI-Image-Description.git
cd AI-Image-Description
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and add your Gemini API key using the environment variable name required by your backend code.

Start the backend using the command configured in `server/package.json`.

### 3. Install frontend dependencies

Open a new terminal in the project root and run:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Security

Never commit your `.env` file or expose your API key publicly.

## Author

**Shruti Parbat**

- GitHub: [ShrutiParbat](https://github.com/ShrutiParbat)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/shruti-santosh-parbat-17135034a/)

