import React, { useState } from 'react';
import './TextDisplay.css';

function WordWithIrab({ wordData, showIrab }) {
  const [tooltipVisible, setTooltipVisible] = useState(false);

  if (!wordData) return null;

  return (
    <span
      className="arabic-word"
      onMouseEnter={() => setTooltipVisible(true)}
      onMouseLeave={() => setTooltipVisible(false)}
      onClick={() => setTooltipVisible(!tooltipVisible)}
    >
      {wordData.word}
      
      {(showIrab && tooltipVisible) && (
        <div className="irab-tooltip" dir="rtl">
          <div className="tooltip-header">
            <span className="word-number">#{wordData.word_number}</span>
            <span className="word-type">{wordData.word_type}</span>
          </div>
          
          <div className="tooltip-section">
            <strong>الإعراب:</strong>
            <p>{wordData.irab_arabic}</p>
          </div>
          
          <div className="tooltip-section">
            <strong>الموقع الإعرابي:</strong>
            <p>{wordData.position}</p>
          </div>
          
          <div className="tooltip-section">
            <strong>الحالة:</strong>
            <span className={`case-badge ${wordData.case}`}>{wordData.case}</span>
          </div>
          
          <div className="tooltip-section">
            <strong>العلامة:</strong>
            <p>{wordData.case_marker}</p>
          </div>
          
          <div className="tooltip-section">
            <strong>السبب:</strong>
            <p className="reason-text">{wordData.case_reason}</p>
          </div>
          
          {wordData.root && (
            <div className="tooltip-section">
              <strong>الجذر:</strong>
              <span className="root">{wordData.root}</span>
            </div>
          )}
          
          <div className="tooltip-section english" dir="ltr">
            <strong>Function:</strong>
            <p>{wordData.english_function}</p>
          </div>
          
          <div className="tooltip-section english" dir="ltr">
            <em>{wordData.english_explanation}</em>
          </div>
        </div>
      )}
    </span>
  );
}

function TextDisplay({ vocalizedText, translation, irabData, showTranslation, showIrab }) {
  const words = vocalizedText.split(' ');

  return (
    <div className="text-display-container">
      {/* Arabic Text with I'rab */}
      <div className="arabic-text-section">
        <div className="section-header">
          <h3>النص العربي المشكول</h3>
          {showIrab && <p className="hint">💡 Click or hover over words to see إعراب</p>}
        </div>
        
        <div className="arabic-text" dir="rtl">
          {irabData && irabData.length > 0 ? (
            irabData.map((wordData, index) => (
              <React.Fragment key={index}>
                <WordWithIrab wordData={wordData} showIrab={showIrab} />
                {index < irabData.length - 1 && ' '}
              </React.Fragment>
            ))
          ) : (
            <p>{vocalizedText}</p>
          )}
        </div>
      </div>

      {/* Translation */}
      {showTranslation && (
        <div className="translation-section">
          <h3>English Translation</h3>
          <div className="translation-text">
            <p>{translation}</p>
          </div>
        </div>
      )}

      {/* Word Breakdown Table (Optional detailed view) */}
      {showIrab && irabData && irabData.length > 0 && (
        <div className="word-breakdown-section">
          <h3>Detailed Word Analysis</h3>
          <div className="breakdown-table-container">
            <table className="breakdown-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Word</th>
                  <th>Type</th>
                  <th>Position</th>
                  <th>Case</th>
                  <th>Function</th>
                </tr>
              </thead>
              <tbody>
                {irabData.map((word, index) => (
                  <tr key={index}>
                    <td>{word.word_number}</td>
                    <td className="arabic-cell" dir="rtl">{word.word}</td>
                    <td className="arabic-cell" dir="rtl">{word.word_type}</td>
                    <td className="arabic-cell" dir="rtl">{word.position}</td>
                    <td>
                      <span className={`case-badge ${word.case}`}>
                        {word.case}
                      </span>
                    </td>
                    <td>{word.english_function}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default TextDisplay;
