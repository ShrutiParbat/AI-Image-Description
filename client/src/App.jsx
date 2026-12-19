
import { useState } from "react";
import "./index.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) {
      setResult("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      setLoading(true);
      setResult("");

      const response = await fetch(
        "http://localhost:5000/api/describe",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Description generation failed."
        );
      }

      setResult(
        data.description || "No description received."
      );
    } catch (error) {
      console.error("Upload error:", error);

      setResult(
        error.message || "Could not connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (selectedImage) {
      setImage(selectedImage);
      setPreview(URL.createObjectURL(selectedImage));
      setResult("");
    }
  };

  
return (
  <main className="app-container">
    <header className="app-header">
      <div className="app-logo">AI</div>
      <h1>AI Image Description Generator</h1>
      <p className="subtitle">
        Upload an image and let AI describe what it sees.
      </p>
    </header>

    <div className="workspace">
      <section className="upload-card">
        <h2>Upload Your Image</h2>
        <p className="card-description">
          Choose an image from your device.
        </p>

        <input
          className="upload-input"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <button
          className="primary-button"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Generating..." : "✨ Generate Description"}
        </button>
      </section>

      <section className="preview-card">
        <h2>Image Preview</h2>

        {preview ? (
          <img
            className="preview-image"
            src={preview}
            alt="Selected image preview"
          />
        ) : (
          <div className="empty-preview">
            <span>＋</span>
            <p>Your selected image will appear here</p>
          </div>
        )}
      </section>
    </div>

    {result && (
      <section className="result-card">
        <h2>✨ AI Generated Description</h2>
        <p>{result}</p>
      </section>
    )}

    <footer className="app-footer">
      Powered by AI · Built with React
    </footer>
  </main>
);

}

export default App;
