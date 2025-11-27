import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import TextDisplay from './components/TextDisplay';
import AudioControls from './components/AudioControls';
import PronunciationPractice from './components/PronunciationPractice';
import './App.css';

function App() {
  const [mode, setMode] = useState('upload'); // 'upload', 'listen', 'practice'
  const [processedData, setProcessedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showIrab, setShowIrab] = useState(false);

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE_URL}/api/process-text`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process text');
      }

      const data = await response.json();
      setProcessedData(data);
      setMode('listen');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTextInput = async (text) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/process-text-direct`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to process text');
      }

      const data = await response.json();
      setProcessedData(data);
      setMode('listen');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setProcessedData(null);
    setMode('upload');
    setShowTranslation(false);
    setShowIrab(false);
    setError(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>تعلم العربية الفصحى</h1>
        <h2>Islamic Arabic Learning App</h2>
      </header>

      <main className="app-main">
        {/* Error Display */}
        {error && (
          <div className="error-banner">
            <p>⚠️ {error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Processing Arabic text...</p>
          </div>
        )}

        {/* Upload Mode */}
        {mode === 'upload' && (
          <div className="upload-section">
            <FileUpload
              onFileUpload={handleFileUpload}
              onTextInput={handleTextInput}
            />
          </div>
        )}

        {/* Listen/Practice Modes */}
        {processedData && mode !== 'upload' && (
          <div className="content-section">
            {/* Mode Toggle */}
            <div className="mode-selector">
              <button
                className={mode === 'listen' ? 'active' : ''}
                onClick={() => setMode('listen')}
              >
                🎧 Listen Mode
              </button>
              <button
                className={mode === 'practice' ? 'active' : ''}
                onClick={() => setMode('practice')}
              >
                🎤 Practice Mode
              </button>
              <button onClick={handleReset} className="reset-btn">
                ↺ New Text
              </button>
            </div>

            {/* Display Options */}
            <div className="display-options">
              <label>
                <input
                  type="checkbox"
                  checked={showTranslation}
                  onChange={(e) => setShowTranslation(e.target.checked)}
                />
                Show Translation
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={showIrab}
                  onChange={(e) => setShowIrab(e.target.checked)}
                />
                Show I'rāb (إعراب)
              </label>
            </div>

            {/* Text Display */}
            <TextDisplay
              vocalizedText={processedData.vocalized}
              translation={processedData.translation}
              irabData={processedData.irab}
              showTranslation={showTranslation}
              showIrab={showIrab}
            />

            {/* Audio Controls for Listen Mode */}
            {mode === 'listen' && (
              <AudioControls
                text={processedData.vocalized}
                apiBaseUrl={API_BASE_URL}
              />
            )}

            {/* Pronunciation Practice */}
            {mode === 'practice' && (
              <PronunciationPractice
                referenceText={processedData.vocalized}
                apiBaseUrl={API_BASE_URL}
              />
            )}

            {/* Stats */}
            <div className="text-stats">
              <p>📊 Words: {processedData.word_count}</p>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built for Islamic Arabic Learning | Powered by Claude API</p>
      </footer>
    </div>
  );
}

export default App;
