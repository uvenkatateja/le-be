class GeminiService {
  async callOpenRouter(prompt) {
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000',
          'X-Title': 'Learnato Forum'
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-exp:free',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 300,
          temperature: 0.7
        })
      });

      const responseText = await response.text();

      if (!response.ok) {
        console.error('OpenRouter API error:', response.status, responseText);
        return null;
      }

      const data = JSON.parse(responseText);
      
      // Check various possible response structures
      if (data.choices && data.choices.length > 0) {
        if (data.choices[0].message && data.choices[0].message.content) {
          return data.choices[0].message.content;
        }
        if (data.choices[0].text) {
          return data.choices[0].text;
        }
      }
      
      if (data.error) {
        console.error('API returned error:', data.error);
        return null;
      }
      
      console.error('Unexpected response structure:', data);
      return null;
    } catch (error) {
      console.error('OpenRouter API error:', error.message);
      return null;
    }
  }

  async suggestSimilarQuestions(postTitle, postContent) {
    try {
      const prompt = `Generate 3 related questions based on: "${postTitle}"

Rules:
- Return ONLY questions, one per line
- No numbering, bullets, or markdown
- Keep questions concise and relevant
- Focus on learning topics`;

      const text = await this.callOpenRouter(prompt);
      if (!text) return [];
      
      // Clean up response - remove markdown, numbering, bullets
      return text
        .split('\n')
        .map(q => q.replace(/^[\d\.\-\*\#\s]+/, '').replace(/\*\*/g, '').trim())
        .filter(q => q.length > 10 && q.includes('?'))
        .slice(0, 3);
    } catch (error) {
      console.error('AI error:', error);
      return [];
    }
  }

  async summarizeDiscussion(postTitle, postContent, replies) {
    try {
      // Limit replies to first 5 for faster processing
      const topReplies = replies.slice(0, 5);
      const repliesText = topReplies.map(r => r.content).join(' | ');
      
      const prompt = `Summarize in 2-3 clear sentences:

Q: ${postTitle}
Context: ${postContent.substring(0, 200)}
Replies: ${repliesText.substring(0, 300)}

Rules:
- Plain text only, no markdown or formatting
- Focus on key solution or main points
- Be concise and direct`;

      const text = await this.callOpenRouter(prompt);
      if (!text) return 'Unable to generate summary.';
      
      // Remove markdown formatting
      return text.replace(/\*\*/g, '').replace(/\*/g, '').trim();
    } catch (error) {
      console.error('AI error:', error);
      return 'Unable to generate summary.';
    }
  }

  async generateAnswer(postTitle, postContent) {
    try {
      const prompt = `Answer this question clearly and concisely:

Q: ${postTitle}
Details: ${postContent.substring(0, 300)}

Rules:
- Plain text, no markdown
- 2-3 short paragraphs
- Focus on practical solution
- Educational tone`;

      const text = await this.callOpenRouter(prompt);
      if (!text) return null;
      
      // Remove markdown formatting
      return text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/\#/g, '').trim();
    } catch (error) {
      console.error('AI error:', error);
      return null;
    }
  }
}

module.exports = new GeminiService();
