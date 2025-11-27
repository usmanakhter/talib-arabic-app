import React, { useState } from 'react';
import './AudioControls.css';

function AudioControls({ text, apiBaseUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);

  const handlePlayAudio = async () => {
    setIsPlaying(true);
    setAudioError(null);

    try {
      const response = await fetch(`${apiBaseUrl}/api/text-to-speech`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          format: 'mp3'
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate audio');
      }

      // Get audio blob
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      // Play audio
      const audio = new Audio(audioUrl);
      
      audio.onended = () => {
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      
      audio.onerror = () => {
        setAudioError('Error playing audio');
        setIsPlaying(false);
        URL.revokeObjectURL(audioUrl);
      };
      
      await audio.play();

    } catch (err) {
      setAudioError(err.message);
      setIsPlaying(false);
    }
  };

  const handleDownloadAudio = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/text-to-speech`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          format: 'mp3'
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate audio');
      }

      const audioBlob = await response.blob();
      const url = URL.createObjectURL(audioBlob);
      
      // Create download link
      const a = document.createElement('a');
      a.href = url;
      a.download = 'arabic_audio.mp3';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (err) {
      setAudioError(err.message);
    }
  };

  return (
    <div className="audio-controls-container">
      <h3>🎧 Audio Controls</h3>
      
      {audioError && (
        <div className="audio-error">
          <p>⚠️ {audioError}</p>
          <p className="error-note">Note: Audio generation requires Azure/Google TTS configuration</p>
        </div>
      )}

      <div className="audio-buttons">
        <button
          className="audio-btn play-btn"
          onClick={handlePlayAudio}
          disabled={isPlaying}
        >
          {isPlaying ? '⏸️ Playing...' : '▶️ Play Audio'}
        </button>
        
        <button
          className="audio-btn download-btn"
          onClick={handleDownloadAudio}
        >
          💾 Download Audio
        </button>
      </div>

      <div className="audio-info">
        <p>🔊 High-quality Arabic pronunciation (Modern Standard Arabic)</p>
        <p className="info-note">
          Audio generated using Text-to-Speech API. Configure Azure or Google TTS for production use.
        </p>
      </div>
    </div>
  );
}

export default AudioControls;
