# Testing Guide

## Testing the Application

### 1. Backend API Testing

#### Test Backend Health

```bash
curl http://localhost:8000/
```

Expected response:
```json
{
  "message": "Arabic Learning App API",
  "status": "running"
}
```

#### Test Text Processing (Direct Input)

Create a test file: `test_input.json`
```json
{
  "text": "بسم الله الرحمن الرحيم"
}
```

```bash
curl -X POST http://localhost:8000/api/process-text-direct \
  -H "Content-Type: application/json" \
  -d @test_input.json
```

Expected response includes:
- `vocalized`: Arabic text with full harakat
- `translation`: English translation
- `irab`: Array of grammatical analysis for each word
- `word_breakdown`: Simplified word analysis

#### Test File Upload

Create a test file: `test.txt` with Arabic content:
```
الحمد لله رب العالمين
```

```bash
curl -X POST http://localhost:8000/api/process-text \
  -F "file=@test.txt"
```

#### Test Word I'rab Lookup

```bash
curl -X POST http://localhost:8000/api/get-word-irab \
  -H "Content-Type: application/json" \
  -d '{
    "word": "الْحَمْدُ",
    "context": "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"
  }'
```

### 2. Frontend Testing

#### Manual Testing Checklist

**Upload Mode:**
- [ ] Can upload .txt file successfully
- [ ] Can paste Arabic text directly
- [ ] Example texts load correctly
- [ ] Error handling works for invalid files

**Text Display:**
- [ ] Arabic text displays with correct harakat
- [ ] Words are clickable for i'rab
- [ ] I'rab tooltip shows all information correctly
- [ ] Translation displays when toggled
- [ ] Detailed word breakdown table shows correctly

**Listen Mode:**
- [ ] Play audio button is visible
- [ ] Download audio button works
- [ ] Error message shows when audio not configured

**Practice Mode:**
- [ ] Recording button starts/stops correctly
- [ ] Recording timer works
- [ ] Assessment results display
- [ ] Score cards show with correct colors
- [ ] Word-by-word feedback displays
- [ ] Try again button resets state

**Responsive Design:**
- [ ] Works on desktop (1920x1080)
- [ ] Works on tablet (768x1024)
- [ ] Works on mobile (375x667)

### 3. Example Test Cases

#### Test Case 1: Al-Fatiha (First Verse)

**Input:**
```
بسم الله الرحمن الرحيم
```

**Expected Output:**
- Vocalized: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`
- Translation: "In the name of Allah, the Most Gracious, the Most Merciful"
- I'rab for "بِسْمِ":
  - Position: اسم مجرور بحرف الجر الباء
  - Case: جر
  - Marker: الكسرة

#### Test Case 2: Simple Nominal Sentence

**Input:**
```
الله كريم
```

**Expected Output:**
- Vocalized: `اللَّهُ كَرِيمٌ`
- Translation: "Allah is Generous"
- I'rab:
  - "اللَّهُ": مبتدأ مرفوع (subject, nominative)
  - "كَرِيمٌ": خبر مرفوع (predicate, nominative)

#### Test Case 3: Verbal Sentence

**Input:**
```
يعلم الله السر
```

**Expected Output:**
- Vocalized: `يَعْلَمُ اللَّهُ السِّرَّ`
- Translation: "Allah knows the secret"
- I'rab:
  - "يَعْلَمُ": فعل مضارع مرفوع
  - "اللَّهُ": فاعل مرفوع
  - "السِّرَّ": مفعول به منصوب

### 4. Performance Testing

#### Load Testing

Test with increasingly large texts:

**Small (10 words):**
```bash
time curl -X POST http://localhost:8000/api/process-text-direct \
  -H "Content-Type: application/json" \
  -d '{"text": "بسم الله الرحمن الرحيم الحمد لله رب العالمين الرحمن الرحيم"}'
```

Expected: < 5 seconds

**Medium (50 words):**
Use first 5 verses of Al-Fatiha repeated

Expected: < 15 seconds

**Large (100+ words):**
Use full surah or hadith

Expected: < 30 seconds

### 5. Browser Compatibility

Test in multiple browsers:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

Test features:
- [ ] File upload works
- [ ] Audio playback works
- [ ] Microphone recording works
- [ ] Arabic fonts display correctly
- [ ] Tooltips work on hover/click

### 6. Common Issues and Solutions

#### Issue: "Module not found" errors
**Solution:**
```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

#### Issue: CORS errors in browser console
**Solution:**
- Ensure backend is running on port 8000
- Check frontend proxy configuration in package.json
- Verify CORS middleware is enabled in backend

#### Issue: Arabic text not displaying correctly
**Solution:**
- Check browser supports UTF-8
- Verify Arabic fonts are loading (check Network tab)
- Clear browser cache

#### Issue: API returns 500 error
**Solution:**
- Check backend logs for detailed error
- Verify ANTHROPIC_API_KEY is set correctly
- Check Claude API quota/limits

#### Issue: Audio not working
**Solution:**
- This is expected with default setup (mock audio)
- Configure Azure/Google credentials for real audio
- Check browser console for specific audio errors

### 7. Automated Testing (Future)

To set up automated tests:

**Backend (pytest):**
```bash
cd backend
pip install pytest pytest-asyncio httpx
pytest tests/
```

**Frontend (Jest):**
```bash
cd frontend
npm test
```

### 8. API Rate Limits

Monitor your API usage:

**Anthropic Claude:**
- Check usage at: https://console.anthropic.com/
- Default limits vary by plan
- Implement rate limiting if needed

**Azure Speech:**
- Monitor at: Azure Portal
- Free tier: 5M characters/month TTS, 5 hours/month STT
- Implement caching for frequently-used texts

### 9. Debug Mode

Enable debug logging:

**Backend:**
```python
# In main.py, add:
import logging
logging.basicConfig(level=logging.DEBUG)
```

**Frontend:**
```javascript
// In App.js, add console logs:
console.log('Processed data:', processedData);
```

### 10. Test Data

Sample texts for testing (in `/test_data/`):

1. **short.txt**: بسم الله الرحمن الرحيم
2. **medium.txt**: Al-Fatiha complete
3. **long.txt**: First 10 verses of Al-Baqarah
4. **hadith.txt**: Sample hadith text

Run tests:
```bash
for file in test_data/*.txt; do
  echo "Testing $file"
  curl -X POST http://localhost:8000/api/process-text -F "file=@$file"
  echo ""
done
```

## Monitoring

### Backend Health Checks

Create a simple monitoring script:

```bash
#!/bin/bash
while true; do
  response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/)
  if [ $response -eq 200 ]; then
    echo "$(date): Backend OK"
  else
    echo "$(date): Backend ERROR - Status $response"
  fi
  sleep 60
done
```

### Frontend Monitoring

Use browser developer tools:
- **Network tab**: Monitor API calls
- **Console tab**: Check for JavaScript errors
- **Performance tab**: Measure load times

## Production Testing

Before deploying:

1. Test with production API keys
2. Test with production URLs
3. Verify HTTPS works correctly
4. Test with real audio services
5. Load test with expected traffic
6. Security scan
7. Mobile device testing
8. Accessibility testing (screen readers, keyboard navigation)

## Success Criteria

Application is ready for production when:

- [ ] All manual tests pass
- [ ] No console errors in browser
- [ ] API responds within acceptable time (<5s for small texts)
- [ ] Arabic text displays correctly across browsers
- [ ] I'rab information is accurate
- [ ] Translations are precise
- [ ] Audio features work (if configured)
- [ ] Mobile responsive design works
- [ ] Error handling is graceful
- [ ] Loading states are clear

---

For issues or questions, refer to README.md or open a GitHub issue.
