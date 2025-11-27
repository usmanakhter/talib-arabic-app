# 🚀 Quick Start Guide

## Get Started in 5 Minutes!

### Prerequisites
- Python 3.8+
- Node.js 16+
- Anthropic API key ([Get one here](https://console.anthropic.com/))

### Step 1: Setup (2 minutes)

```bash
# Make setup script executable and run it
chmod +x setup.sh
./setup.sh
```

### Step 2: Configure API Key (1 minute)

Edit `backend/.env`:
```bash
ANTHROPIC_API_KEY=your-actual-api-key-here
```

### Step 3: Start Backend (1 minute)

Open Terminal 1:
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python main.py
```

You should see: `Uvicorn running on http://0.0.0.0:8000`

### Step 4: Start Frontend (1 minute)

Open Terminal 2:
```bash
cd frontend
npm start
```

Browser will open automatically at `http://localhost:3000`

### Step 5: Try It! (immediately)

1. **Click on "Al-Fatiha" example** on the homepage
2. Click **"Process Text"**
3. Wait a few seconds for processing
4. **Click on any Arabic word** to see detailed إعراب (grammatical analysis)
5. Toggle **"Show Translation"** to see English translation
6. Toggle **"Show I'rab"** to see the complete word breakdown table

## 🎯 What You Can Do

### ✅ Working Now (No Additional Setup)
- ✅ **Add harakat** (full vocalization) to any Arabic text
- ✅ **Get precise English translation**
- ✅ **See detailed إعراب** for every word
- ✅ **Interactive tooltips** with grammatical analysis
- ✅ **Upload files** or paste text directly
- ✅ **Word breakdown table** with all grammatical details

### 🔧 Requires Additional Setup
- 🔧 **Real audio playback** - Needs Azure/Google TTS credentials
- 🔧 **Pronunciation practice** - Needs Azure Speech Services

## 📝 Example Usage

### Input (without harakat):
```
الحمد لله رب العالمين
```

### Output:
**Vocalized:**
```
الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
```

**Translation:**
```
All praise is due to Allah, Lord of the worlds
```

**I'rab for "الْحَمْدُ":**
- الإعراب: مبتدأ مرفوع وعلامة رفعه الضمة الظاهرة على آخره
- الموقع: مبتدأ
- الحالة: رفع
- العلامة: الضمة
- Function: Subject (mubtada')
- Explanation: First noun in a nominal sentence

## 🔑 Core Features Explained

### 1. Harakat (التشكيل)
- Automatically adds **all diacritical marks**
- Includes: فتحة، ضمة، كسرة، سكون، شدة، تنوين
- Uses Claude AI for accurate classical Arabic vocalization

### 2. I'rab (الإعراب)
For each word, you get:
- **Complete grammatical analysis** in Arabic
- **Grammatical position** (مبتدأ، فاعل، مفعول به، etc.)
- **Case** (رفع، نصب، جر، جزم، مبني)
- **Case marker** (الضمة، الفتحة، الكسرة, etc.)
- **Reason** for the grammatical ruling
- **English explanation**

### 3. Translation
- **Precise**, not idiomatic
- Maintains theological meanings
- Appropriate Islamic terminology

### 4. Interactive UI
- **Click** any word → See full i'rab
- **Hover** for quick preview
- **Color-coded** case markers
- **Responsive** design for all devices

## 🎓 Perfect For:

- 📖 **Qur'an study** - Understand every word's grammar
- 📚 **Hadith analysis** - Deep grammatical insights
- 🎯 **Arabic learning** - See real examples with full analysis
- 📝 **Islamic studies** - Analyze classical texts
- 👨‍🏫 **Teaching** - Show students proper i'rab

## 📊 What Makes This Special

1. **Complete I'rab** - Not just case, but full grammatical analysis
2. **Claude AI** - State-of-the-art Arabic understanding
3. **Interactive** - Click words for instant analysis
4. **Classical Focus** - Specialized for Islamic texts
5. **Accurate** - Respects classical grammar rules

## 🛠 Troubleshooting

### "Module not found" errors
```bash
cd backend
pip install -r requirements.txt

cd frontend
npm install
```

### Port already in use
```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### CORS errors
- Make sure backend is running on port 8000
- Frontend should proxy to backend automatically

### Arabic text not showing
- Clear browser cache
- Try different browser
- Check browser console for font loading errors

## 💰 Cost Estimates

### Using Only Anthropic Claude
- **Small text** (10 words): ~$0.001
- **Medium text** (50 words): ~$0.005
- **Large text** (100+ words): ~$0.01-0.02
- **Monthly** (1000 users, avg 10 queries each): ~$20-40

### Adding Real Audio (Azure)
- **TTS**: ~$4 per 1M characters
- **STT + Assessment**: ~$1 per hour
- **Monthly** (1000 users): Additional ~$50-100

## 📚 Documentation

- **README.md** - Complete documentation
- **TESTING.md** - Testing procedures
- **PROJECT_STRUCTURE.md** - Architecture details

## 🎯 Next Steps

1. **Try different texts** - Upload your own Arabic files
2. **Enable audio** - Follow instructions in README.md for Azure setup
3. **Customize** - Adjust prompts in `text_processor.py` for specific needs
4. **Deploy** - See README.md for deployment instructions

## 🤝 Support

- Check README.md for detailed documentation
- See TESTING.md for troubleshooting
- Review code comments for implementation details

---

**Built for Islamic Arabic learners worldwide**

بارك الله فيكم

Enjoy learning Arabic! 📖✨
