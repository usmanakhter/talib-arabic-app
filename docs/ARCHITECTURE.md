# System Architecture

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                           │
│                      (React Application)                         │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ FileUpload   │  │ TextDisplay  │  │ AudioControls│         │
│  │  Component   │  │  Component   │  │  Component   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌──────────────────────────────────────────────────┐          │
│  │      PronunciationPractice Component              │          │
│  └──────────────────────────────────────────────────┘          │
│                                                                  │
│                  HTTP/HTTPS (REST API)                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND API SERVER                          │
│                     (FastAPI / Python)                           │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Endpoints                          │  │
│  │  • POST /api/process-text                                │  │
│  │  • POST /api/process-text-direct                         │  │
│  │  • POST /api/get-word-irab                               │  │
│  │  • POST /api/text-to-speech                              │  │
│  │  • POST /api/speech-to-text                              │  │
│  │  • POST /api/assess-pronunciation                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌────────────────────┐        ┌──────────────────────┐        │
│  │  TextProcessor     │        │   AudioService       │        │
│  │  Service           │        │   Service            │        │
│  │                    │        │                      │        │
│  │  • Add Harakat     │        │  • TTS (Mock/Real)   │        │
│  │  • Generate I'rab  │        │  • STT (Mock/Real)   │        │
│  │  • Translate       │        │  • Pronunciation     │        │
│  └────────────────────┘        │    Assessment        │        │
│           │                     └──────────────────────┘        │
│           │                              │                      │
└───────────┼──────────────────────────────┼──────────────────────┘
            │                              │
            ▼                              ▼
┌─────────────────────────┐    ┌──────────────────────────┐
│   Anthropic Claude API   │    │  Azure Speech Services   │
│                          │    │  (Optional)              │
│  • Harakat Generation    │    │                          │
│  • I'rab Analysis        │    │  • Text-to-Speech        │
│  • English Translation   │    │  • Speech-to-Text        │
│                          │    │  • Pronunciation         │
│                          │    │    Assessment            │
└─────────────────────────┘    └──────────────────────────┘
```

## Data Flow Diagram

### Text Processing Flow

```
┌──────────────┐
│ User uploads │
│ Arabic text  │
└──────┬───────┘
       │
       ▼
┌─────────────────────────────────────────────────────┐
│ Frontend validates and sends to backend              │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│ Backend receives text and processes:                 │
│                                                      │
│ Step 1: Add Harakat                                 │
│   └─→ Claude API: "Add complete harakat..."        │
│        Returns: "بِسْمِ اللَّهِ..."                 │
│                                                      │
│ Step 2: Generate I'rab                              │
│   └─→ Claude API: "Analyze each word..."           │
│        Returns: [{word, irab_arabic, position...}] │
│                                                      │
│ Step 3: Translate                                   │
│   └─→ Claude API: "Translate precisely..."         │
│        Returns: "In the name of Allah..."          │
│                                                      │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│ Backend returns JSON:                                │
│ {                                                    │
│   "original": "...",                                │
│   "vocalized": "...",                               │
│   "irab": [...],                                    │
│   "translation": "..."                              │
│ }                                                    │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│ Frontend receives and displays:                      │
│ • Shows vocalized text                              │
│ • Makes words clickable                             │
│ • Displays translation                              │
│ • Shows detailed table                              │
└─────────────────────────────────────────────────────┘
```

### Interactive I'rab Flow

```
User clicks on word "الْحَمْدُ"
          │
          ▼
    ┌─────────────────┐
    │ TextDisplay.js  │
    │ WordWithIrab    │
    │ component       │
    └────────┬────────┘
             │
             ▼
    ┌──────────────────────────────┐
    │ Show tooltip with:            │
    │                               │
    │ • Word: الْحَمْدُ              │
    │ • I'rab: مبتدأ مرفوع...       │
    │ • Position: مبتدأ             │
    │ • Case: رفع                   │
    │ • Marker: الضمة               │
    │ • Reason: أول اسم في الجملة   │
    │ • Function: Subject           │
    │ • Explanation: First noun...  │
    └──────────────────────────────┘
```

## Component Architecture

### Frontend Component Tree

```
App.js (Root)
│
├─ FileUpload.js
│  ├─ Input mode toggle (file/text)
│  ├─ Drag & drop zone
│  ├─ Text area
│  └─ Example texts
│
├─ Mode Selector
│  ├─ Listen Mode button
│  ├─ Practice Mode button
│  └─ Reset button
│
├─ Display Options
│  ├─ Show Translation checkbox
│  └─ Show I'rab checkbox
│
├─ TextDisplay.js
│  ├─ Arabic text section
│  │  └─ WordWithIrab components (multiple)
│  │     └─ I'rab tooltip (on hover/click)
│  ├─ Translation section
│  └─ Word breakdown table
│
├─ AudioControls.js (Listen Mode)
│  ├─ Play button
│  └─ Download button
│
└─ PronunciationPractice.js (Practice Mode)
   ├─ Reference text display
   ├─ Record button
   ├─ Recording indicator
   └─ Assessment results
      ├─ Score cards
      ├─ Word feedback grid
      └─ Feedback message
```

### Backend Service Architecture

```
main.py (FastAPI App)
│
├─ CORS Middleware
│
├─ API Endpoints
│  ├─ /api/process-text
│  ├─ /api/process-text-direct
│  ├─ /api/get-word-irab
│  ├─ /api/text-to-speech
│  ├─ /api/speech-to-text
│  └─ /api/assess-pronunciation
│
└─ Services
   │
   ├─ TextProcessor
   │  ├─ __init__(anthropic_api_key)
   │  ├─ process_text_complete(text)
   │  ├─ _add_harakat(text)
   │  ├─ _generate_irab(vocalized_text)
   │  ├─ _translate(vocalized_text)
   │  └─ _extract_json(response)
   │
   └─ AudioService
      ├─ __init__()
      ├─ synthesize_speech(text, format)
      ├─ transcribe_speech(audio_data)
      ├─ assess_pronunciation(audio_data, reference)
      └─ [Azure implementation methods]
```

## API Request/Response Format

### Process Text

**Request:**
```json
POST /api/process-text-direct
{
  "text": "الحمد لله"
}
```

**Response:**
```json
{
  "original": "الحمد لله",
  "vocalized": "الْحَمْدُ لِلَّهِ",
  "irab": [
    {
      "word": "الْحَمْدُ",
      "word_number": 1,
      "word_type": "اسم",
      "irab_arabic": "مبتدأ مرفوع وعلامة رفعه الضمة الظاهرة على آخره",
      "position": "مبتدأ",
      "case": "رفع",
      "case_marker": "الضمة",
      "case_reason": "وقع في أول الجملة الاسمية",
      "english_function": "Subject (mubtada')",
      "english_explanation": "First noun in nominal sentence"
    },
    {
      "word": "لِلَّهِ",
      "word_number": 2,
      "word_type": "حرف + اسم",
      "irab_arabic": "جار ومجرور متعلق بمحذوف خبر",
      "position": "خبر",
      "case": "جر",
      "case_marker": "الكسرة",
      "case_reason": "مسبوق بحرف الجر",
      "english_function": "Predicate (khabar)",
      "english_explanation": "Prepositional phrase acting as predicate"
    }
  ],
  "translation": "All praise is due to Allah",
  "word_breakdown": [...],
  "word_count": 2
}
```

## Deployment Architecture

### Development Environment

```
┌──────────────────────┐     ┌──────────────────────┐
│  localhost:3000      │────▶│  localhost:8000      │
│  React Dev Server    │     │  FastAPI Server      │
│  (npm start)         │     │  (python main.py)    │
└──────────────────────┘     └──────────┬───────────┘
                                        │
                                        ▼
                            ┌──────────────────────┐
                            │  Anthropic Claude    │
                            │  API                 │
                            └──────────────────────┘
```

### Production Environment

```
┌──────────────────────┐     ┌──────────────────────┐
│  Vercel              │────▶│  Railway/Fly.io      │
│  (React Frontend)    │     │  (FastAPI Backend)   │
│  Static Hosting      │     │  Container Runtime   │
└──────────────────────┘     └──────────┬───────────┘
                                        │
                           ┌────────────┴────────────┐
                           │                         │
                           ▼                         ▼
                ┌──────────────────┐    ┌──────────────────┐
                │ Anthropic Claude │    │ Azure Speech     │
                │ API              │    │ (Optional)       │
                └──────────────────┘    └──────────────────┘
```

## State Management

### Frontend State Flow

```
App.js State:
├─ mode: 'upload' | 'listen' | 'practice'
├─ processedData: {
│    original, vocalized, irab, translation, word_breakdown
│  } | null
├─ loading: boolean
├─ error: string | null
├─ showTranslation: boolean
└─ showIrab: boolean

State Updates:
┌──────────────────┐
│ User Action      │
└────────┬─────────┘
         │
         ▼
┌──────────────────────────┐
│ setState() called        │
│ Component re-renders     │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│ UI updates automatically │
└──────────────────────────┘
```

## Security Flow

```
Request → CORS Check → Input Validation → API Key Check → Process → Response
   │          │              │                  │            │         │
   │          ▼              ▼                  ▼            ▼         │
   │      ✓ Origin      ✓ Pydantic       ✓ .env file   ✓ Claude    │
   │      Allowed       Model             Loaded        API Call     │
   │                    Validation                                    │
   └──────────────────────────────────────────────────────────────────┘
```

## Error Handling Flow

```
Error Occurs
    │
    ├─ Backend Error
    │  ├─ Try/Catch
    │  ├─ Log error
    │  └─ Return HTTPException
    │     └─ {status_code, detail}
    │
    └─ Frontend Error
       ├─ Catch in async function
       ├─ Set error state
       └─ Display error banner
          ├─ User-friendly message
          └─ Dismiss button
```

---

This architecture provides:
- **Separation of concerns** between frontend and backend
- **Scalability** through stateless API design
- **Flexibility** to add new services and features
- **Maintainability** with clear component boundaries
- **Cost efficiency** with on-demand processing
