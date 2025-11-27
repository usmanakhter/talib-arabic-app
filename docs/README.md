# Arabic Learning App - تعلم العربية الفصحى

A comprehensive web application for learning Islamic Arabic (فصحى) with features for automatic harakat (vocalization), precise English translation, detailed grammatical analysis (إعراب), text-to-speech, and pronunciation practice.

## Features

✅ **Automatic Harakat (Tashkeel)** - Add complete voweling to any Arabic text
✅ **Precise Translation** - Non-idiomatic, accurate English translations
✅ **Detailed I'rab** - Complete grammatical analysis for every word
✅ **Text-to-Speech** - High-quality Arabic pronunciation
✅ **Pronunciation Practice** - Record your recitation and get feedback
✅ **Interactive UI** - Click on words to see detailed grammatical information

## Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Anthropic Claude API** - For harakat, translation, and i'rab generation
- **Azure/Google Speech APIs** - For TTS and pronunciation assessment (optional)

### Frontend
- **React** - UI framework
- **Modern CSS** - Responsive design with Arabic typography support

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- Anthropic API key (required)
- Azure Speech Services key (optional, for real audio features)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd arabic-learning-app
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export ANTHROPIC_API_KEY="your-anthropic-api-key"

# Optional: For real audio features
export AZURE_SPEECH_KEY="your-azure-key"
export AZURE_SPEECH_REGION="your-azure-region"
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Optional: Set API URL (default is http://localhost:8000)
echo "REACT_APP_API_URL=http://localhost:8000" > .env
```

## Running the Application

### Start Backend Server

```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm start
```

The app will open in your browser at `http://localhost:3000`

## Usage Guide

### 1. Upload or Paste Text

- **File Upload**: Drag and drop a `.txt` file or click to browse
- **Direct Input**: Paste Arabic text directly into the text area
- **Examples**: Click on example texts (Al-Fatiha, Ayat al-Kursi) to try the app

### 2. View Results

After processing, you'll see:
- **Vocalized Arabic Text** - Complete with harakat
- **English Translation** - Precise, non-idiomatic translation
- **I'rab Analysis** - Click or hover over any word to see detailed grammatical analysis

### 3. Listen Mode

- Click **▶️ Play Audio** to hear proper pronunciation
- Download the audio file for offline listening

### 4. Practice Mode

- Switch to **🎤 Practice Mode**
- Read the displayed Arabic text
- Click **Start Recording** and recite the text
- Get detailed feedback on:
  - Overall pronunciation score
  - Accuracy, fluency, and completeness
  - Word-by-word analysis with specific errors

## I'rab (Grammatical Analysis) Details

For each word, the app provides:

- **الإعراب** - Complete grammatical analysis in Arabic
- **الموقع الإعرابي** - Grammatical position (مبتدأ، خبر، فاعل، etc.)
- **الحالة** - Case (رفع، نصب، جر، جزم، مبني)
- **علامة الإعراب** - Case marker (الضمة، الفتحة، الكسرة, etc.)
- **السبب** - Reason for the grammatical ruling
- **الجذر** - Root (if applicable)
- **English Function** - Grammatical function in English
- **English Explanation** - Brief explanation

## API Endpoints

### Text Processing

```
POST /api/process-text
Content-Type: multipart/form-data
Body: file (text file)

POST /api/process-text-direct
Content-Type: application/json
Body: {"text": "Arabic text"}
```

### Audio

```
POST /api/text-to-speech
Content-Type: application/json
Body: {"text": "Arabic text with harakat", "format": "mp3"}

POST /api/speech-to-text
Content-Type: multipart/form-data
Body: audio (audio file)

POST /api/assess-pronunciation
Content-Type: multipart/form-data
Body: audio (audio file), reference_text (string)
```

### I'rab

```
POST /api/get-word-irab
Content-Type: application/json
Body: {"word": "الكلمة", "context": "Full sentence"}
```

## Configuration

### Adding Real Audio Features

The app currently uses mock audio responses. To enable real TTS and pronunciation assessment:

1. **Install Azure Speech SDK**:
```bash
pip install azure-cognitiveservices-speech
```

2. **Set Environment Variables**:
```bash
export AZURE_SPEECH_KEY="your-key"
export AZURE_SPEECH_REGION="your-region"
```

3. **Uncomment Azure Implementation**:
   - Open `backend/services/audio_service.py`
   - Uncomment the Azure implementation methods
   - The service will automatically detect credentials

### Alternative Services

#### Google Cloud TTS/STT
```bash
pip install google-cloud-texttospeech google-cloud-speech
```

#### OpenAI Whisper (for transcription)
```bash
pip install openai
```

## Cost Optimization

### Storage
- All processing is done on-demand (no database required)
- Audio is streamed, not stored
- Results are not cached (can add Redis for frequently-accessed texts)

### API Costs (Estimated per 1000 users/month)
- **Anthropic Claude API**: $20-40
- **Azure Speech Services**: $50-100
- **Hosting**: $0-20 (Vercel free tier + Railway)
- **Total**: ~$70-160/month

### Free Tier Usage
- Use the app with mock audio for zero audio costs
- Real audio only needed for production

## Deployment

### Backend (Railway/Fly.io)

1. Create `Procfile`:
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

2. Deploy:
```bash
railway up
# or
fly deploy
```

### Frontend (Vercel)

1. Build the app:
```bash
npm run build
```

2. Deploy:
```bash
vercel --prod
```

3. Set environment variable:
```
REACT_APP_API_URL=https://your-backend-url.com
```

## Troubleshooting

### "Module not found" errors
```bash
pip install -r requirements.txt
npm install
```

### CORS errors
- Ensure backend is running on port 8000
- Check that frontend proxy is configured correctly

### Audio not working
- The app uses mock audio by default
- Configure Azure/Google credentials for real audio
- Check browser microphone permissions for recording

### I'rab not displaying
- Ensure Anthropic API key is set correctly
- Check browser console for errors
- Verify the text was processed successfully

## Advanced Features

### Adding More Skills

The backend is designed to be extensible. To add new features:

1. Create a new service in `backend/services/`
2. Add endpoints in `main.py`
3. Create corresponding React components in `frontend/src/components/`

### Customizing I'rab Analysis

Edit the prompt in `text_processor.py` to:
- Add more grammatical details
- Focus on specific aspects (Sarf vs Nahw)
- Adjust for different text types (Qur'an, Hadith, poetry)

### Caching Frequently-Used Texts

Add Redis caching for Qur'anic verses or common phrases:

```python
import redis
r = redis.Redis(host='localhost', port=6379)

# Cache i'rab results
r.setex(f"irab:{text_hash}", 86400, json.dumps(irab_data))
```

## Contributing

Contributions are welcome! Areas for improvement:

- [ ] Add support for more Arabic NLP tools (CAMeL Tools, Mishkal)
- [ ] Implement user accounts and progress tracking
- [ ] Add flashcard system for vocabulary
- [ ] Support for other Islamic texts (Hadith, Tafsir)
- [ ] Mobile app version (React Native)
- [ ] Offline mode with pre-computed data

## License

MIT License - See LICENSE file for details

## Acknowledgments

- Anthropic Claude API for advanced Arabic NLP
- Traditional Arabic fonts: Amiri, Scheherazade
- Islamic texts and grammar references

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: [your-email]

---

Built with ❤️ for Islamic Arabic learners worldwide

بارك الله فيكم
