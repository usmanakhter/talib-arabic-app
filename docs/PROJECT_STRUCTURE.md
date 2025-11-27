# Project Structure

```
arabic-learning-app/
├── README.md                 # Main documentation
├── TESTING.md               # Testing guide
├── setup.sh                 # Quick setup script
├── .gitignore              # Git ignore rules
│
├── backend/                 # Python FastAPI backend
│   ├── main.py             # Main FastAPI application
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Environment variables template
│   │
│   └── services/           # Backend services
│       ├── __init__.py
│       ├── text_processor.py    # Harakat, I'rab, Translation
│       └── audio_service.py     # TTS and STT (mock/real)
│
├── frontend/               # React frontend application
│   ├── package.json        # Node.js dependencies
│   ├── .env.example        # Frontend environment template
│   │
│   ├── public/             # Static files
│   │   └── index.html     # HTML template
│   │
│   └── src/                # React source code
│       ├── index.js        # React entry point
│       ├── index.css       # Global styles
│       ├── App.js          # Main App component
│       ├── App.css         # App styles
│       │
│       └── components/     # React components
│           ├── FileUpload.js              # File/text upload
│           ├── FileUpload.css
│           ├── TextDisplay.js             # Arabic text with i'rab
│           ├── TextDisplay.css
│           ├── AudioControls.js           # TTS controls
│           ├── AudioControls.css
│           ├── PronunciationPractice.js   # STT and assessment
│           └── PronunciationPractice.css
│
└── test_data/              # Sample test files
    └── alfatiha.txt        # Al-Fatiha for testing
```

## File Descriptions

### Backend Files

**main.py**
- FastAPI application setup
- API endpoints for text processing, audio, and i'rab
- CORS configuration
- Request/response models

**services/text_processor.py**
- `ArabicTextProcessor` class
- Harakat addition using Claude API
- I'rab generation with detailed grammatical analysis
- Translation to English
- JSON parsing and formatting

**services/audio_service.py**
- `AudioService` class
- Mock implementations for TTS/STT
- Commented Azure implementation examples
- Pronunciation assessment structure

### Frontend Files

**App.js**
- Main application logic
- State management
- Mode switching (upload/listen/practice)
- API communication
- Error handling

**components/FileUpload.js**
- File upload via drag-and-drop or browse
- Direct text input
- Example texts
- Instructions

**components/TextDisplay.js**
- Display vocalized Arabic text
- Interactive word tooltips with i'rab
- Translation display
- Word breakdown table
- Color-coded case markers

**components/AudioControls.js**
- Play audio button
- Download audio file
- TTS request handling

**components/PronunciationPractice.js**
- Microphone recording
- Recording timer
- Pronunciation assessment display
- Score visualization
- Word-by-word feedback

## Key Technologies

### Backend
- **FastAPI**: Modern, fast web framework
- **Pydantic**: Data validation
- **Anthropic Claude**: AI for harakat, i'rab, translation
- **Uvicorn**: ASGI server

### Frontend
- **React 18**: UI library
- **Modern CSS**: Flexbox, Grid, animations
- **Fetch API**: HTTP requests
- **MediaRecorder API**: Audio recording

## Data Flow

### Text Processing Flow

```
User Input (text/file)
    ↓
Frontend (FileUpload.js)
    ↓
API Request → /api/process-text
    ↓
Backend (main.py)
    ↓
TextProcessor.process_text_complete()
    ├─→ Add harakat (Claude API)
    ├─→ Generate i'rab (Claude API)
    └─→ Translate (Claude API)
    ↓
JSON Response
    ↓
Frontend (App.js state)
    ↓
TextDisplay.js renders results
```

### I'rab Interaction Flow

```
User clicks word
    ↓
TextDisplay.js (WordWithIrab)
    ↓
Show tooltip with:
    - Complete i'rab in Arabic
    - Grammatical position
    - Case and marker
    - Reason
    - English explanation
```

### Audio Flow (Listen Mode)

```
User clicks "Play Audio"
    ↓
AudioControls.js
    ↓
API Request → /api/text-to-speech
    ↓
Backend (audio_service.py)
    ├─→ Mock: Return placeholder
    └─→ Real: Azure/Google TTS
    ↓
Stream audio blob
    ↓
Frontend plays audio
```

### Pronunciation Flow (Practice Mode)

```
User starts recording
    ↓
PronunciationPractice.js
    ├─→ Request microphone access
    ├─→ Start MediaRecorder
    └─→ Display timer
    ↓
User stops recording
    ↓
Send audio blob + reference text
    ↓
API Request → /api/assess-pronunciation
    ↓
Backend (audio_service.py)
    ├─→ Mock: Return sample scores
    └─→ Real: Azure Pronunciation Assessment
    ↓
JSON Response with scores
    ↓
Display assessment results
```

## API Architecture

### Endpoints

```
GET  /                          # Health check
POST /api/process-text          # Upload file
POST /api/process-text-direct   # Direct text input
POST /api/get-word-irab         # Single word i'rab
POST /api/text-to-speech        # Generate audio
POST /api/speech-to-text        # Transcribe audio
POST /api/assess-pronunciation  # Assess pronunciation
```

### Request/Response Models

**TextInput**
```python
{
    "text": str
}
```

**ProcessedText Response**
```python
{
    "original": str,
    "vocalized": str,
    "irab": List[IrabEntry],
    "translation": str,
    "word_breakdown": List[WordBreakdown],
    "word_count": int
}
```

**IrabEntry**
```python
{
    "word": str,
    "word_number": int,
    "word_type": str,
    "irab_arabic": str,
    "position": str,
    "case": str,
    "case_marker": str,
    "case_reason": str,
    "english_function": str,
    "english_explanation": str,
    "root": str (optional),
    "pattern": str (optional)
}
```

## Configuration

### Environment Variables

**Backend (.env)**
```
ANTHROPIC_API_KEY=required
AZURE_SPEECH_KEY=optional
AZURE_SPEECH_REGION=optional
HOST=0.0.0.0
PORT=8000
```

**Frontend (.env)**
```
REACT_APP_API_URL=http://localhost:8000
```

## Styling Architecture

### CSS Organization

- **Global styles**: `index.css` (fonts, resets)
- **App layout**: `App.css` (header, footer, layout)
- **Component styles**: Separate CSS files per component
- **Responsive design**: Media queries in component CSS
- **Color scheme**: Purple gradient theme with semantic colors

### Arabic Typography

- **Fonts**: Amiri, Scheherazade (Google Fonts)
- **Font size**: 2em for main text, 1.8em for reference
- **Line height**: 2-2.5 for readability
- **Direction**: RTL for Arabic, LTR for English

## Security Considerations

1. **API Keys**: Never commit to Git, use .env files
2. **CORS**: Configured for development, restrict in production
3. **Input validation**: Pydantic models validate all inputs
4. **File uploads**: Size limits should be added
5. **Rate limiting**: Should be implemented for production

## Performance Optimization

1. **On-demand processing**: No database storage
2. **Streaming audio**: No file storage
3. **Efficient React**: Minimal re-renders
4. **Lazy loading**: Can be added for large texts
5. **Caching**: Can add Redis for common texts

## Future Enhancements

1. **Database**: Store user progress
2. **Authentication**: User accounts
3. **Caching**: Redis for frequently-accessed texts
4. **Real audio**: Azure/Google integration
5. **Mobile app**: React Native version
6. **Offline mode**: Pre-computed common texts
7. **Advanced NLP**: CAMeL Tools integration
8. **Flashcards**: Vocabulary learning
9. **Progress tracking**: Learning analytics
10. **Social features**: Share and discuss

## Deployment Architecture

### Development
```
localhost:3000 (React)
    ↓ proxy
localhost:8000 (FastAPI)
    ↓
Claude API
```

### Production
```
Vercel (React frontend)
    ↓ HTTPS
Railway/Fly.io (FastAPI backend)
    ↓ HTTPS
Claude API
Azure Speech API (optional)
```

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Monitor API usage and costs
- Review and improve prompts
- Add new example texts
- Fix reported bugs
- Improve UI/UX based on feedback

### Monitoring
- Backend uptime
- API response times
- Error rates
- User feedback
- API costs

---

For detailed setup and usage instructions, see README.md
For testing procedures, see TESTING.md
