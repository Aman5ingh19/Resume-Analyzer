# AI Resume Analyzer 🚀

An intelligent web-based resume analyzer that evaluates your resume against job descriptions and provides actionable feedback to improve your ATS (Applicant Tracking System) score.

## Features

✨ **Key Features:**
- **ATS Score Analysis** - Get a percentage score showing how well your resume matches the job description
- **Strengths & Weaknesses** - Identify what's working in your resume and what needs improvement
- **Missing Keywords** - See which keywords from the job description are missing in your resume
- **Section Feedback** - Receive specific feedback on Education, Skills, Projects, and Experience sections
- **Improvement Suggestions** - Get actionable points to enhance your resume
- **3D Animated Background** - Modern, visually appealing interface with Three.js animations
- **Real-time Analysis** - Instant feedback as you upload your resume

## How to Use

1. **Upload Your Resume**
   - Click on the upload area and select your PDF resume file
   - The file will be processed and parsed

2. **Paste Job Description**
   - Copy and paste the job description you're applying for in the text area

3. **Click "Analyze Resume"**
   - The analyzer will compare your resume against the job description

4. **Review Results**
   - Check your ATS score and view actionable feedback across multiple sections

## Technical Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **3D Graphics:** Three.js
- **PDF Processing:** PDF.js
- **Design:** Modern glassmorphism UI with gradient backgrounds
- **Fonts:** Google Fonts (Poppins, Inter)

## Project Structure

```
Resume Analyzer/
├── index.html       # Main HTML structure
├── style.css        # Styling and animations
├── script.js        # Core logic and Three.js background
└── README.md        # This file
```

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

Requires a browser with WebGL support for 3D background effects.

## Getting Started

1. Clone or download this project
2. Open `index.html` in your web browser
3. No server or installation required - it runs entirely in the browser!

## Files Overview

### index.html
- Contains the page structure and UI elements
- Includes CDN links for Three.js and PDF.js libraries
- Defines the analysis dashboard layout

### style.css
- Responsive design with CSS Grid and Flexbox
- Custom properties for colors, gradients, and spacing
- Glassmorphism effects and smooth transitions
- Mobile-friendly responsive layout

### script.js
- PDF file parsing and text extraction
- Resume analysis algorithm
- 3D background scene with particle animations
- Mouse tracking and dynamic particle interactions

## Tips for Better Results

- Ensure your resume is a standard PDF format
- Use clear section headings (Experience, Skills, Education, Projects)
- Include relevant keywords from the job description
- Keep formatting consistent and readable
- Tailor your resume to each job description

## Future Enhancements

- [ ] Support for multiple resume formats (DOCX, TXT)
- [ ] Resume download with suggestions applied
- [ ] Historical analysis tracking
- [ ] Dark/Light theme toggle
- [ ] Export analysis as PDF report
- [ ] AI-powered improvement suggestions
- [ ] Database for resume history

## License

This project is open source and free to use.

## Support

For issues or suggestions, please feel free to reach out.

---

**Made with ❤️ to help improve your job search**
