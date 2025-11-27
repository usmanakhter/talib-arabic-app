from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel
import os
from typing import Optional, List
import json

# Import our services
from services.text_processor import ArabicTextProcessor
from services.audio_service import AudioService

app = FastAPI(title="Arabic Learning App")

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "your-api-key-here")
processor = ArabicTextProcessor(ANTHROPIC_API_KEY)
audio_service = AudioService()

# Request/Response models
class TextInput(BaseModel):
    text: str

class WordIrabRequest(BaseModel):
    word: str
    context: str

class TTSRequest(BaseModel):
    text: str
    format: str = "mp3"

@app.get("/")
async def root():
    return {"message": "Arabic Learning App API", "status": "running"}

@app.post("/api/process-text")
async def process_text(file: UploadFile = File(...)):
    """
    Upload a text file and get complete processing:
    - Harakat (vocalization)
    - Morphological analysis
    - I'rab (grammatical analysis)
    - Translation
    """
    try:
        # Read file content
        content = await file.read()
        
        # Try to decode as UTF-8
        try:
            arabic_text = content.decode('utf-8')
        except UnicodeDecodeError:
            # Try other encodings common for Arabic
            try:
                arabic_text = content.decode('utf-8-sig')
            except:
                arabic_text = content.decode('cp1256')
        
        # Process the text
        result = processor.process_text_complete(arabic_text.strip())
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing text: {str(e)}")

@app.post("/api/process-text-direct")
async def process_text_direct(input_data: TextInput):
    """
    Process Arabic text directly (no file upload)
    """
    try:
        result = processor.process_text_complete(input_data.text.strip())
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing text: {str(e)}")

@app.post("/api/get-word-irab")
async def get_word_irab(request: WordIrabRequest):
    """
    Get detailed i'rab for a specific word in context
    """
    try:
        # Process the context to get all i'rab data
        result = processor.process_text_complete(request.context)
        
        # Find the specific word
        word_irab = None
        for item in result['irab']:
            if item['word'] == request.word:
                word_irab = item
                break
        
        if not word_irab:
            raise HTTPException(status_code=404, detail="Word not found in context")
        
        return JSONResponse(content=word_irab)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error getting i'rab: {str(e)}")

@app.post("/api/text-to-speech")
async def text_to_speech(request: TTSRequest):
    """
    Convert Arabic text to speech audio
    """
    try:
        audio_data = audio_service.synthesize_speech(request.text, request.format)
        
        return StreamingResponse(
            audio_data,
            media_type=f"audio/{request.format}",
            headers={
                "Content-Disposition": f"attachment; filename=arabic_speech.{request.format}"
            }
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating speech: {str(e)}")

@app.post("/api/speech-to-text")
async def speech_to_text(audio: UploadFile = File(...)):
    """
    Convert speech audio to text (for pronunciation practice)
    """
    try:
        # Read audio file
        audio_data = await audio.read()
        
        # Transcribe
        result = audio_service.transcribe_speech(audio_data)
        
        return JSONResponse(content=result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error transcribing speech: {str(e)}")

@app.post("/api/assess-pronunciation")
async def assess_pronunciation(
    audio: UploadFile = File(...),
    reference_text: str = None
):
    """
    Assess pronunciation quality against reference text
    """
    try:
        if not reference_text:
            raise HTTPException(status_code=400, detail="Reference text is required")
        
        # Read audio file
        audio_data = await audio.read()
        
        # Assess pronunciation
        result = audio_service.assess_pronunciation(audio_data, reference_text)
        
        return JSONResponse(content=result)
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error assessing pronunciation: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
