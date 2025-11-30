import { useState } from "react"
import style from "./ai.module.css"

const GEMINI_API_KEY = "AIzaSyB7JgurVg9Ws6VWUfwVsIgWAZnvHD--RKc"
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`

const AISuggestion = ({ onMoviesFound, onClose }) => {
  const [mood, setMood] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [suggestions, setSuggestions] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!mood.trim()) return

    setLoading(true)
    setError(null)
    setSuggestions([])

    try {
      // Call Gemini API
      const prompt = `Based on the user's mood: "${mood}", suggest 5-8 specific movie titles that would be perfect for this mood. 
      Return ONLY a JSON array of movie titles, nothing else. Format: ["Movie Title 1", "Movie Title 2", ...]
      Make sure the movie titles are accurate and well-known.`

      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get AI suggestions')
      }

      const data = await response.json()
      
      // Extract text from Gemini response
      let movieTitles = []
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const text = data.candidates[0].content.parts[0].text.trim()
        
        // Try to parse as JSON array
        try {
          // Clean the text - remove markdown code blocks if present
          const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
          movieTitles = JSON.parse(cleanedText)
        } catch (parseError) {
          // If JSON parsing fails, try to extract movie titles from text
          const lines = text.split('\n').filter(line => line.trim())
          movieTitles = lines
            .map(line => {
              // Remove numbering, bullets, quotes
              return line.replace(/^\d+\.\s*/, '')
                        .replace(/^[-*]\s*/, '')
                        .replace(/^["']|["']$/g, '')
                        .trim()
            })
            .filter(title => title.length > 0)
            .slice(0, 8)
        }
      }

      if (movieTitles.length === 0) {
        throw new Error('No movie suggestions found')
      }

      setSuggestions(movieTitles)
      
      // Call parent callback to search for these movies
      if (onMoviesFound) {
        onMoviesFound(movieTitles)
      }
    } catch (err) {
      setError(err.message || 'Failed to get AI suggestions. Please try again.')
      console.error('AI Suggestion Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const quickMoods = [
    "Happy", "Sad", "Excited", "Relaxed", "Adventurous", 
    "Romantic", "Thrilled", "Nostalgic", "Inspired", "Chill"
  ]

  const handleQuickMood = (quickMood) => {
    setMood(quickMood)
  }

  return (
    <div className={style.modalOverlay} onClick={onClose}>
      <div className={style.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={style.closeButton} onClick={onClose} aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className={style.modalHeader}>
          <div className={style.aiIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
              <path d="M2 17l10 5 10-5"></path>
              <path d="M2 12l10 5 10-5"></path>
            </svg>
          </div>
          <h2>AI Movie Suggestions</h2>
          <p>Tell us how you're feeling, and we'll suggest the perfect movies for your mood!</p>
        </div>

        <form onSubmit={handleSubmit} className={style.form}>
          <div className={style.quickMoods}>
            <span className={style.quickMoodsLabel}>Quick moods:</span>
            <div className={style.quickMoodsButtons}>
              {quickMoods.map((quickMood) => (
                <button
                  key={quickMood}
                  type="button"
                  className={style.quickMoodButton}
                  onClick={() => handleQuickMood(quickMood)}
                >
                  {quickMood}
                </button>
              ))}
            </div>
          </div>

          <div className={style.inputGroup}>
            <textarea
              className={style.moodInput}
              placeholder="Describe your mood... (e.g., 'I want something light and funny', 'I'm in the mood for a thrilling adventure', 'Something romantic and heartwarming')"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              rows="4"
              disabled={loading}
            />
          </div>

          {error && (
            <div className={style.errorMessage}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              {error}
            </div>
          )}

          {suggestions.length > 0 && (
            <div className={style.suggestions}>
              <h3>AI Suggested Movies:</h3>
              <ul>
                {suggestions.map((title, index) => (
                  <li key={index}>{title}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="submit"
            className={style.submitButton}
            disabled={loading || !mood.trim()}
          >
            {loading ? (
              <>
                <div className={style.spinner}></div>
                <span>Getting AI Suggestions...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
                <span>Get Movie Suggestions</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AISuggestion

