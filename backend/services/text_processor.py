import anthropic
import json
import re

class ArabicTextProcessor:
    """
    Comprehensive Arabic text processor for Islamic texts.
    Handles: Harakat (vocalization), Morphology, I'rab, Translation
    """
    
    def __init__(self, anthropic_api_key):
        self.claude = anthropic.Anthropic(api_key=anthropic_api_key)
        
    def process_text_complete(self, raw_arabic_text):
        """
        Complete pipeline: Harakat → Morphology → I'rab → Translation
        Returns comprehensive analysis
        """
        # Step 1: Add harakat using Claude (for highest quality)
        vocalized_text = self._add_harakat(raw_arabic_text)
        
        # Step 2: Generate detailed i'rab
        irab_data = self._generate_irab(vocalized_text)
        
        # Step 3: Translate
        translation = self._translate(vocalized_text)
        
        # Step 4: Generate word-by-word breakdown
        word_breakdown = self._create_word_breakdown(irab_data)
        
        return {
            'original': raw_arabic_text,
            'vocalized': vocalized_text,
            'irab': irab_data,
            'translation': translation,
            'word_breakdown': word_breakdown,
            'word_count': len(vocalized_text.split())
        }
    
    def _add_harakat(self, text):
        """
        Add complete harakat (tashkeel) to Arabic text using Claude
        """
        response = self.claude.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            messages=[{
                "role": "user",
                "content": f"""You are an expert in classical Arabic (فصحى) and Islamic texts.

Add complete and accurate harakat (حركات) to this Arabic text. Include all diacritical marks:
- الفتحة (fatḥah)
- الضمة (ḍammah)
- الكسرة (kasrah)
- السكون (sukūn)
- الشدة (shaddah)
- التنوين (tanwīn)

Ensure accuracy for Qur'anic or classical Arabic grammar rules.

Text without harakat:
{text}

Respond with ONLY the fully vocalized Arabic text, nothing else."""
            }]
        )
        
        return response.content[0].text.strip()
    
    def _generate_irab(self, vocalized_text):
        """
        Generate detailed grammatical analysis (i'rab) for each word
        """
        response = self.claude.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=8000,
            messages=[{
                "role": "user",
                "content": f"""You are an expert Arabic grammarian (نحوي) specializing in إعراب of classical Islamic texts.

Analyze this vocalized Arabic text and provide detailed إعراب for EVERY word.

Text: {vocalized_text}

For each word, provide a JSON object with these exact fields:
{{
  "word": "الكلمة بالحركات الكاملة",
  "word_number": number (starting from 1),
  "word_type": "اسم" or "فعل" or "حرف",
  "irab_arabic": "الإعراب الكامل بالعربية مع التفصيل",
  "position": "الموقع الإعرابي (مثل: مبتدأ، خبر، فاعل، مفعول به، مضاف إليه، إلخ)",
  "case": "الحالة الإعرابية (رفع، نصب، جر، جزم، مبني)",
  "case_marker": "علامة الإعراب (الضمة، الفتحة، الكسرة، السكون، حذف النون، إلخ)",
  "case_reason": "سبب الحالة الإعرابية بالعربية",
  "english_function": "Grammatical function in English",
  "english_explanation": "Brief clear explanation in English",
  "root": "الجذر أو الأصل (if applicable)",
  "pattern": "الوزن الصرفي (if applicable)"
}}

Important guidelines:
- Be extremely precise with Islamic/Qur'anic terminology
- For أسماء: specify if معرفة/نكرة, مفرد/مثنى/جمع, مذكر/مؤنث
- For أفعال: specify الزمن (ماضي/مضارع/أمر), المبني للمعلوم أو المجهول
- For حروف: specify the exact type (جر، عطف، نصب، إلخ) and function
- Include إضافة relationships where relevant
- Note any special grammatical constructions

Return a valid JSON array with one object per word. Return ONLY the JSON array, no other text."""
            }]
        )
        
        response_text = response.content[0].text.strip()
        
        # Extract JSON from response
        irab_data = self._extract_json(response_text)
        
        return irab_data
    
    def _translate(self, vocalized_text):
        """
        Translate to English with precision (not idiomatic)
        """
        response = self.claude.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            messages=[{
                "role": "user",
                "content": f"""Translate this classical Arabic text to English.

Requirements:
- Maintain precision of meaning
- Do NOT be creative or highly idiomatic
- Preserve the structure and theological meanings
- Use appropriate Islamic terminology in English

Arabic text:
{vocalized_text}

Provide only the English translation."""
            }]
        )
        
        return response.content[0].text.strip()
    
    def _create_word_breakdown(self, irab_data):
        """
        Create a simplified word-by-word breakdown for UI display
        """
        breakdown = []
        for item in irab_data:
            breakdown.append({
                'word': item['word'],
                'position': item.get('position', ''),
                'case': item.get('case', ''),
                'english': item.get('english_function', '')
            })
        return breakdown
    
    def _extract_json(self, text):
        """
        Extract JSON from Claude's response, handling markdown code blocks
        """
        # Try to find JSON in markdown code block
        json_match = re.search(r'```json\s*([\s\S]*?)\s*```', text)
        if json_match:
            json_text = json_match.group(1)
        else:
            # Try to find JSON array directly
            json_match = re.search(r'\[\s*\{[\s\S]*\}\s*\]', text)
            if json_match:
                json_text = json_match.group(0)
            else:
                json_text = text
        
        try:
            return json.loads(json_text)
        except json.JSONDecodeError as e:
            print(f"JSON Parse Error: {e}")
            print(f"Attempted to parse: {json_text[:500]}")
            # Return empty array if parsing fails
            return []
    
    def get_word_analysis(self, word, vocalized_text):
        """
        Get analysis for a specific word in context
        """
        full_analysis = self.process_text_complete(vocalized_text)
        
        for item in full_analysis['irab']:
            if item['word'] == word:
                return item
        
        return None
