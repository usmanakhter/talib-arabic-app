import React, { useState, useRef } from 'react';
import './PronunciationPractice.css';

function PronunciationPractice({ referenceText, apiBaseUrl }) {
  const [isRecording, setIsRecording] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [error, setError] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      // Request microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Create MediaRecorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
        
        // Create audio blob
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        
        // Send for assessment
        await assessPronunciation(audioBlob);
        
        // Clear timer
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
        setRecordingTime(0);
      };

      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
      setError(null);
      setAssessmentResult(null);

      // Start timer
      let time = 0;
      timerRef.current = setInterval(() => {
        time += 1;
        setRecordingTime(time);
      }, 1000);

    } catch (err) {
      setError(`Microphone access denied: ${err.message}`);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const assessPronunciation = async (audioBlob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob);
      formData.append('reference_text', referenceText);

      const response = await fetch(`${apiBaseUrl}/api/assess-pronunciation`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to assess pronunciation');
      }

      const result = await response.json();
      setAssessmentResult(result);

    } catch (err) {
      setError(`Assessment failed: ${err.message}`);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'excellent';
    if (score >= 80) return 'good';
    if (score >= 70) return 'fair';
    return 'needs-improvement';
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pronunciation-practice-container">
      <h3>🎤 Pronunciation Practice</h3>

      {/* Reference Text */}
      <div className="reference-text">
        <h4>Practice this text:</h4>
        <p className="arabic-reference" dir="rtl">{referenceText}</p>
      </div>

      {/* Recording Controls */}
      <div className="recording-controls">
        {!isRecording ? (
          <button
            className="record-btn start"
            onClick={startRecording}
          >
            🎤 Start Recording
          </button>
        ) : (
          <div className="recording-active">
            <button
              className="record-btn stop"
              onClick={stopRecording}
            >
              ⏹️ Stop Recording
            </button>
            <div className="recording-indicator">
              <span className="recording-dot"></span>
              <span className="recording-time">{formatTime(recordingTime)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="practice-error">
          <p>⚠️ {error}</p>
          <p className="error-note">
            Note: Pronunciation assessment requires Azure Speech API configuration
          </p>
        </div>
      )}

      {/* Assessment Results */}
      {assessmentResult && (
        <div className="assessment-results">
          <h4>📊 Pronunciation Assessment</h4>

          {/* Overall Scores */}
          <div className="overall-scores">
            <div className={`score-card ${getScoreColor(assessmentResult.overall_score)}`}>
              <div className="score-label">Overall Score</div>
              <div className="score-value">{assessmentResult.overall_score.toFixed(1)}</div>
            </div>

            <div className={`score-card ${getScoreColor(assessmentResult.accuracy_score)}`}>
              <div className="score-label">Accuracy</div>
              <div className="score-value">{assessmentResult.accuracy_score.toFixed(1)}</div>
            </div>

            <div className={`score-card ${getScoreColor(assessmentResult.fluency_score)}`}>
              <div className="score-label">Fluency</div>
              <div className="score-value">{assessmentResult.fluency_score.toFixed(1)}</div>
            </div>

            <div className={`score-card ${getScoreColor(assessmentResult.completeness_score)}`}>
              <div className="score-label">Completeness</div>
              <div className="score-value">{assessmentResult.completeness_score.toFixed(1)}</div>
            </div>
          </div>

          {/* Word-by-Word Feedback */}
          {assessmentResult.words && assessmentResult.words.length > 0 && (
            <div className="word-feedback">
              <h5>Word-by-Word Analysis:</h5>
              <div className="words-grid">
                {assessmentResult.words.map((word, index) => (
                  <div
                    key={index}
                    className={`word-item ${getScoreColor(word.accuracy_score)}`}
                  >
                    <div className="word-arabic" dir="rtl">{word.word}</div>
                    <div className="word-score">{word.accuracy_score.toFixed(0)}%</div>
                    {word.error_type !== 'None' && (
                      <div className="word-error">{word.error_type}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Feedback Message */}
          {assessmentResult.feedback && (
            <div className="feedback-message">
              <h5>💡 Feedback:</h5>
              <p>{assessmentResult.feedback}</p>
            </div>
          )}

          {/* System Message */}
          {assessmentResult.message && (
            <div className="system-message">
              <p>{assessmentResult.message}</p>
            </div>
          )}

          {/* Try Again Button */}
          <button
            className="try-again-btn"
            onClick={() => setAssessmentResult(null)}
          >
            🔄 Try Again
          </button>
        </div>
      )}

      {/* Instructions */}
      <div className="practice-instructions">
        <h5>📋 Instructions:</h5>
        <ul>
          <li>Read the Arabic text displayed above</li>
          <li>Click "Start Recording" and recite the text clearly</li>
          <li>Click "Stop Recording" when finished</li>
          <li>Receive detailed feedback on your pronunciation</li>
          <li>Pay attention to words marked for improvement</li>
        </ul>
      </div>
    </div>
  );
}

export default PronunciationPractice;
