# ✨ Product Requirements Document (PRD)
## Project: **MoodFont - Emotion-based Font & Color Recommendation Web App**
**Version:** 1.0  
**Last Updated:** 2025-11-02  
**Author:** 김세현  

---

## 1. Overview

**Goal:**  
Develop a front-end-only web application using **HTML, CSS, and JavaScript** that recommends fonts and color palettes based on the user's input keywords and desired mood/emotion.  

**Purpose:**  
Allow users to explore, visualize, and adjust design elements (fonts, colors, layout feel) intuitively without any backend connection. Data (user preferences, recent searches, and feedback) is stored locally using **LocalStorage**.  

**Key Value:**  
Empower non-designers to create consistent visual moods by bridging **emotion–design mapping** with automatic recommendations and guided adjustments.  

---

## 2. Core Features

| Category | Feature | Description |
|-----------|----------|-------------|
| **Input** | **Keyword Entry** | User inputs keywords such as “modern”, “calm”, “vintage”, “playful”, etc. |
| **Mapping Engine** | **Keyword-to-Emotion Mapping** | The app maps keywords to an emotion category (e.g., calm → serenity → pastel colors + rounded fonts). |
| **Font Recommendation** | **Font Matching** | Recommend 2–3 Google Fonts matching the detected mood/emotion. |
| **Color Palette Recommendation** | **Color Scheme Generation** | Suggest primary/secondary/accent colors that align with the selected mood. |
| **Preview Area** | **Real-time Preview** | Display text preview with recommended font and color combination. |
| **Customization** | **Interactive Adjustments** | User can tweak typography size, weight, letter spacing, and color saturation. |
| **Feedback System** | **Quantitative Feedback** | Display visual harmony scores or readability indexes with simple metrics. |
| **Local Data** | **LocalStorage Integration** | Save recent searches, favorite fonts, and preferred palettes locally. |
| **Guided Tips** | **Design Suggestion Guide** | Provide improvement tips based on user feedback or selected combinations. |

---

## 3. Data Model

```js
// LocalStorage structure
{
  "userPreferences": {
    "lastKeyword": "vintage",
    "favoriteFonts": ["Playfair Display", "Cinzel"],
    "favoriteColors": ["#FBE8A6", "#303841", "#FF5722"]
  },
  "history": [
    {
      "keyword": "modern",
      "emotion": "minimal",
      "fonts": ["Poppins", "Roboto"],
      "palette": ["#E0E0E0", "#212121", "#64B5F6"],
      "score": 8.5,
      "createdAt": "2025-11-02T17:00:00Z"
    }
  ]
}
```

---

## 4. User Interface

### Layout Structure

- **Header:** App title, recent keywords dropdown  
- **Main Section:**  
  - Keyword input bar  
  - Recommended font cards  
  - Recommended color palette (with copy buttons)  
  - Live preview text box  
- **Sidebar/Modal:**  
  - Adjustable sliders for font size, letter spacing, and color brightness  
  - Feedback metrics (readability score, contrast ratio)  
  - Design improvement suggestions  

### UI Characteristics

| Element | Description |
|----------|-------------|
| **Font Cards** | Display font name, sample text, and a “Preview” button. |
| **Color Swatches** | Show hex codes with click-to-copy functionality. |
| **Preview Text Area** | Real-time application of chosen font and palette. |
| **Feedback Panel** | Simple radar or bar chart visualization for metrics like legibility, emotional fit, balance. |

### Visual Style

- **Overall Feel:** Clean, creative, slightly playful aesthetic  
- **Primary Colors:** Neutral backgrounds with accent gradients  
- **Font Style:** Minimal UI font (e.g., Inter or Noto Sans KR)  
- **Responsive Design:** Mobile-friendly via Flexbox/Grid  

---

## 5. Technical Specification

| Component | Technology |
|------------|-------------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Storage** | LocalStorage (JSON-based) |
| **API/Library** | Google Fonts API, Custom Color Mapping JSON |
| **Architecture** | Modular JS structure (MVC-like) |
| **Analytics/Feedback** | Custom scoring logic (JS function-based) |
| **Deployment** | Static hosting (GitHub Pages, Netlify) |
| **Dependencies** | Vanilla JS (optional: Chart.js for feedback visualization) |

---

## 6. Functional Flow

1. **User Input**
   - User enters keyword(s) describing the desired mood.
   - App maps keywords → emotion category via internal dictionary.

2. **Recommendation Generation**
   - Font list retrieved from internal JSON or Google Fonts API.
   - Matching colors fetched from predefined emotion-color dataset.

3. **Preview Rendering**
   - Selected font and color scheme applied to sample text instantly.

4. **User Adjustment**
   - Sliders and controls allow tuning (font size, spacing, contrast).

5. **Feedback Display**
   - Harmony/readability score calculated and visualized.

6. **Save & Revisit**
   - User can save favorite styles → Stored in LocalStorage.

---

## 7. Non-Functional Requirements

| Type | Requirement |
|------|--------------|
| **Performance** | Initial load under 2s, recommendations rendered < 500ms |
| **Security** | No network storage; all data local |
| **Accessibility** | High contrast, ARIA labels, keyboard control |
| **Maintainability** | Functions modularized: `getRecommendations()`, `renderPreview()`, `calculateScore()` |
| **Reliability** | Persistent preferences across reloads |

---

## 8. Example Emotion Mapping

| Emotion | Fonts | Color Scheme |
|----------|--------|---------------|
| **Calm** | Noto Sans, Quicksand | #A8DADC, #457B9D, #F1FAEE |
| **Elegant** | Playfair Display, Cinzel | #F8EDEB, #D8B4A0, #2F2E41 |
| **Modern** | Poppins, Roboto | #E0E0E0, #212121, #64B5F6 |
| **Playful** | Fredoka One, Comic Neue | #FFD166, #06D6A0, #EF476F |

---

## 9. Future Enhancements

- AI-based font pairing suggestions  
- Emotion intensity adjustment slider  
- Export feature (download font-color style JSON)  
- Theme sharing via local export/import  
- Integration with Figma API (for designers)

---

✅ **Deliverables:**
- `index.html` – structure & input elements  
- `style.css` – layout, theme, animations  
- `app.js` – keyword mapping, recommendation engine, feedback logic  

---
