# AI Image Description 🖼️

An AI-powered web application that generates descriptions of uploaded images using Google's Gemini Vision API.

## ✨ Features

- Upload an image and generate an AI-powered description.
- React-based frontend for user interaction.
- Express.js backend to handle API requests.
- Integration with Google's Gemini Vision API.

## 🛠️ Technologies Used

- **Frontend:** React.js, Vite, JavaScript, CSS
- **Backend:** Node.js, Express.js
- **AI Integration:** Google Gemini Vision API

## 📁 Project Structure

```text
AI-Image-Description/
├── client/    # Frontend application
└── server/    # Backend application
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm installed
- A Google Gemini API key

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

Create a `.env` file inside the `server/` directory and add your Gemini API key using the environment variable name expected by your backend code.

Start the backend using the start command configured in `server/package.json`.

### 3. Set Up the Frontend

Open a new terminal in the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 🔐 Security

- Keep API keys private.
- Never commit `.env` files to GitHub.
- Use environment variables to manage sensitive configuration.

## 👩‍💻 Author

**Shruti Parbat**

- GitHub: [ShrutiParbat](https://github.com/ShrutiParbat)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/shruti-santosh-parbat-17135034a/)

