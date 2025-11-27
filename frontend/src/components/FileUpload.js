import React, { useState } from 'react';
import './FileUpload.css';

function FileUpload({ onFileUpload, onTextInput }) {
  const [inputMode, setInputMode] = useState('file'); // 'file' or 'text'
  const [textInput, setTextInput] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleTextSubmit = () => {
    if (textInput.trim()) {
      onTextInput(textInput.trim());
    }
  };

  const exampleTexts = [
    {
      name: "Al-Fatiha (البسملة + الفاتحة)",
      text: "بسم الله الرحمن الرحيم الحمد لله رب العالمين الرحمن الرحيم مالك يوم الدين إياك نعبد وإياك نستعين اهدنا الصراط المستقيم صراط الذين أنعمت عليهم غير المغضوب عليهم ولا الضالين"
    },
    {
      name: "Ayat al-Kursi (Beginning)",
      text: "الله لا إله إلا هو الحي القيوم لا تأخذه سنة ولا نوم"
    }
  ];

  const loadExample = (text) => {
    setTextInput(text);
    setInputMode('text');
  };

  return (
    <div className="file-upload-container">
      <h2>Upload or Paste Arabic Text</h2>
      
      {/* Input Mode Toggle */}
      <div className="input-mode-toggle">
        <button
          className={inputMode === 'file' ? 'active' : ''}
          onClick={() => setInputMode('file')}
        >
          📁 Upload File
        </button>
        <button
          className={inputMode === 'text' ? 'active' : ''}
          onClick={() => setInputMode('text')}
        >
          ✍️ Paste Text
        </button>
      </div>

      {/* File Upload Mode */}
      {inputMode === 'file' && (
        <div
          className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-input"
            accept=".txt,.doc,.docx"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <label htmlFor="file-input" className="upload-label">
            <div className="upload-icon">📄</div>
            <p className="upload-text">
              Drag and drop a file here or <span className="browse-link">browse</span>
            </p>
            <p className="upload-hint">Supports: .txt, .doc, .docx (UTF-8 encoded)</p>
          </label>
        </div>
      )}

      {/* Text Input Mode */}
      {inputMode === 'text' && (
        <div className="text-input-zone">
          <textarea
            className="arabic-input"
            dir="rtl"
            placeholder="الصق النص العربي هنا..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            rows={10}
          />
          <button
            className="process-btn"
            onClick={handleTextSubmit}
            disabled={!textInput.trim()}
          >
            Process Text →
          </button>
        </div>
      )}

      {/* Example Texts */}
      <div className="example-texts">
        <h3>Try Example Texts:</h3>
        <div className="example-buttons">
          {exampleTexts.map((example, index) => (
            <button
              key={index}
              className="example-btn"
              onClick={() => loadExample(example.text)}
            >
              {example.name}
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="instructions">
        <h3>📋 Instructions:</h3>
        <ul>
          <li>Upload a text file or paste Arabic text (with or without ḥarakāt)</li>
          <li>The app will add complete voweling (حركات)</li>
          <li>Get precise English translation</li>
          <li>See detailed إعراب (grammatical analysis) for each word</li>
          <li>Listen to proper pronunciation or practice speaking</li>
        </ul>
      </div>
    </div>
  );
}

export default FileUpload;
