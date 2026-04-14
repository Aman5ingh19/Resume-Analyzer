let resumeText = "";

// 🌌 Three.js Background Scene
class BackgroundScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        try {
            const canvas = document.getElementById('bg-canvas');
            if (!canvas) {
                throw new Error('Canvas element not found');
            }
            
            // Check for WebGL support
            if (!window.THREE) {
                throw new Error('Three.js not loaded');
            }
            
            // Scene setup
            this.scene = new THREE.Scene();
            
            // Camera setup
            this.camera = new THREE.PerspectiveCamera(
                75,
                window.innerWidth / window.innerHeight,
                0.1,
                1000
            );
            this.camera.position.z = 30;
            
            // Renderer setup
            this.renderer = new THREE.WebGLRenderer({
                canvas: canvas,
                alpha: true,
                antialias: true
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            
            // Create particles
            this.createParticles();
            
            // Lighting
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            this.scene.add(ambientLight);
            
            const pointLight = new THREE.PointLight(0x00c6ff, 1);
            pointLight.position.set(10, 10, 10);
            this.scene.add(pointLight);
            
            // Event listeners
            window.addEventListener('resize', () => this.onResize());
            window.addEventListener('mousemove', (e) => this.onMouseMove(e));
            
            // Start animation
            this.animate();
        } catch (error) {
            console.warn('3D background unavailable:', error);
            // Fallback: hide canvas and rely on CSS gradient
            const canvas = document.getElementById('bg-canvas');
            if (canvas) canvas.style.display = 'none';
        }
    }

    createParticles() {
        const geometries = [
            new THREE.SphereGeometry(0.5, 16, 16),
            new THREE.TetrahedronGeometry(0.5),
            new THREE.OctahedronGeometry(0.5)
        ];
        
        for (let i = 0; i < 50; i++) {
            const geometry = geometries[Math.floor(Math.random() * geometries.length)];
            const material = new THREE.MeshPhongMaterial({
                color: Math.random() > 0.5 ? 0x667eea : 0x00c6ff,
                transparent: true,
                opacity: 0.6,
                wireframe: Math.random() > 0.5
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.x = (Math.random() - 0.5) * 60;
            mesh.position.y = (Math.random() - 0.5) * 60;
            mesh.position.z = (Math.random() - 0.5) * 60;
            
            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;
            
            mesh.userData = {
                speedX: (Math.random() - 0.5) * 0.02,
                speedY: (Math.random() - 0.5) * 0.02,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            };
            
            this.particles.push(mesh);
            this.scene.add(mesh);
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Animate particles
        this.particles.forEach(particle => {
            particle.rotation.x += particle.userData.rotationSpeed;
            particle.rotation.y += particle.userData.rotationSpeed;
            
            particle.position.x += particle.userData.speedX;
            particle.position.y += particle.userData.speedY;
            
            // Boundary check
            if (Math.abs(particle.position.x) > 30) particle.userData.speedX *= -1;
            if (Math.abs(particle.position.y) > 30) particle.userData.speedY *= -1;
        });
        
        // Mouse parallax effect
        this.camera.position.x += (this.mouse.x * 2 - this.camera.position.x) * 0.05;
        this.camera.position.y += (this.mouse.y * 2 - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);
        
        this.renderer.render(this.scene, this.camera);
    }

    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

// Initialize background scene
let bgScene;
window.addEventListener('DOMContentLoaded', () => {
    bgScene = new BackgroundScene();
    initRippleEffect();
});

// 🎨 Ripple Effect for Buttons
function initRippleEffect() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// 📄 Extract PDF text
document.getElementById("pdfUpload").addEventListener("change", function(e) {
    let file = e.target.files[0];
    if (!file) return;
    
    const uploadStatus = document.getElementById('uploadStatus');
    uploadStatus.innerHTML = '<div class="loading-spinner"></div> Processing...';
    uploadStatus.className = 'upload-status processing';
    
    let reader = new FileReader();

    reader.onload = function() {
        let typedarray = new Uint8Array(this.result);

        pdfjsLib.getDocument(typedarray).promise.then(pdf => {
            let textPromises = [];

            for (let i = 1; i <= pdf.numPages; i++) {
                textPromises.push(
                    pdf.getPage(i).then(page =>
                        page.getTextContent().then(text =>
                            text.items.map(item => item.str).join(" ")
                        )
                    )
                );
            }

            Promise.all(textPromises).then(texts => {
                resumeText = texts.join(" ").toLowerCase();
                uploadStatus.innerHTML = '✓ Resume uploaded successfully!';
                uploadStatus.className = 'upload-status success';
                
                setTimeout(() => {
                    uploadStatus.style.opacity = '0';
                }, 3000);
            });
        }).catch(() => {
            uploadStatus.innerHTML = '✗ Error processing PDF';
            uploadStatus.className = 'upload-status error';
        });
    };

    reader.readAsArrayBuffer(file);
});


// 🧠 AI CALL
async function getAIAnalysis(resumeText, jobDesc) {
    const apiKey = "YOUR_API_KEY_HERE";
    
    // Demo mode - if no API key, return mock data
    if (apiKey === "YOUR_API_KEY_HERE" || !apiKey) {
        console.log("Demo mode: Using mock data");
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(JSON.stringify({
                    "ats_score": 75,
                    "summary": "Your resume shows strong technical skills and relevant experience. However, there are opportunities to better align with the job description by incorporating more specific keywords and quantifying achievements.",
                    "strengths": [
                        "Strong technical skill set matching job requirements",
                        "Clear project descriptions with technologies used",
                        "Good educational background",
                        "Relevant work experience in the field"
                    ],
                    "weaknesses": [
                        "Missing quantifiable achievements and metrics",
                        "Could include more industry-specific keywords",
                        "Limited mention of soft skills and leadership",
                        "Some sections could be more detailed"
                    ],
                    "missing_keywords": [
                        "Agile", "Scrum", "CI/CD", "Docker", "Kubernetes", 
                        "Microservices", "REST API", "Cloud Computing"
                    ],
                    "section_feedback": {
                        "education": "Education section is well-formatted. Consider adding relevant coursework or academic projects.",
                        "skills": "Good technical skills listed. Add proficiency levels and group by category for better readability.",
                        "projects": "Projects demonstrate practical experience. Add metrics like user count, performance improvements, or business impact.",
                        "experience": "Experience section is solid. Quantify achievements with numbers, percentages, or dollar amounts where possible."
                    },
                    "improved_bullets": [
                        "Developed scalable microservices architecture serving 100K+ daily users, improving response time by 40%",
                        "Led Agile team of 5 developers using Scrum methodology, delivering 15+ features per sprint",
                        "Implemented CI/CD pipeline with Docker and Kubernetes, reducing deployment time by 60%",
                        "Architected REST APIs handling 1M+ requests daily with 99.9% uptime"
                    ],
                    "final_verdict": "Your resume is good and shows relevant experience. To improve your ATS score to 85+, focus on: 1) Adding quantifiable metrics to achievements, 2) Incorporating more job-specific keywords naturally, 3) Highlighting leadership and collaboration skills, 4) Ensuring consistent formatting throughout."
                }));
            }, 2000); // Simulate API delay
        });
    }

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + apiKey
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "user",
                        content: `
You are an ATS system.

Return ONLY JSON:

{
  "ats_score": number,
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "missing_keywords": [],
  "section_feedback": {
    "education": "",
    "skills": "",
    "projects": "",
    "experience": ""
  },
  "improved_bullets": [],
  "final_verdict": ""
}

Job Description:
${jobDesc}

Resume:
${resumeText}
`
                    }
                ]
            })
        });

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}


// 🎯 MAIN FUNCTION
async function analyzeResume() {
    let jobDesc = document.getElementById("jobDesc").value;

    if (!resumeText) {
        alert("Upload resume first!");
        return;
    }

    const button = document.querySelector('button');
    button.disabled = true;
    button.innerHTML = '<span class="loading-spinner"></span> Analyzing...';

    const resultSection = document.getElementById('result');
    resultSection.classList.add('visible');
    document.getElementById("summary").innerText = "Analyzing your resume...";

    try {
        let aiResponse = await getAIAnalysis(resumeText, jobDesc);
        let data = JSON.parse(aiResponse);
        renderAIResult(data);
    } catch (error) {
        console.error("Analysis error:", error);
        document.getElementById("summary").innerText = 
            "Error analyzing resume. Please check your API key or try again.";
        alert("Analysis failed. Using demo mode - upload a resume and try again!");
    } finally {
        button.disabled = false;
        button.innerHTML = 'Analyze Resume';
    }
}


// 🎨 RENDER UI
function renderAIResult(data) {
    // Show result section
    const resultSection = document.getElementById('result');
    resultSection.classList.add('visible');
    
    // Animate cards with stagger
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('animate-in');
        }, index * 100);
    });

    document.getElementById("scoreText").innerText =
        "ATS Score: " + data.ats_score;

    // Animate score bar
    animateScoreBar(data.ats_score);

    document.getElementById("summary").innerText = data.summary;

    document.getElementById("strengths").innerHTML =
        data.strengths.map(s => `<li>${s}</li>`).join("");

    document.getElementById("weaknesses").innerHTML =
        data.weaknesses.map(s => `<li>${s}</li>`).join("");

    // Animate keywords
    const keywordsContainer = document.getElementById("keywords");
    keywordsContainer.innerHTML = '';
    data.missing_keywords.forEach((k, index) => {
        const span = document.createElement('span');
        span.textContent = k;
        keywordsContainer.appendChild(span);
        setTimeout(() => {
            span.classList.add('animate-in');
        }, index * 50);
    });

    document.getElementById("education").innerText =
        "Education: " + data.section_feedback.education;

    document.getElementById("skills").innerText =
        "Skills: " + data.section_feedback.skills;

    document.getElementById("projects").innerText =
        "Projects: " + data.section_feedback.projects;

    document.getElementById("experience").innerText =
        "Experience: " + data.section_feedback.experience;

    document.getElementById("improvements").innerHTML =
        data.improved_bullets.map(i => `<li>${i}</li>`).join("");

    document.getElementById("verdict").innerText =
        data.final_verdict;
}

// 📊 Animate Score Bar
function animateScoreBar(targetScore) {
    const scoreBar = document.getElementById('scoreBar');
    const scoreText = document.getElementById('scoreText');
    let currentScore = 0;
    const duration = 1500;
    const startTime = performance.now();
    
    // Set color based on score
    scoreBar.classList.remove('low', 'medium', 'high');
    if (targetScore < 60) {
        scoreBar.classList.add('low');
    } else if (targetScore < 80) {
        scoreBar.classList.add('medium');
    } else {
        scoreBar.classList.add('high');
    }
    
    function updateScore(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        currentScore = Math.floor(easeOutQuart * targetScore);
        
        scoreBar.style.width = currentScore + '%';
        scoreText.innerText = 'ATS Score: ' + currentScore + '%';
        
        if (progress < 1) {
            requestAnimationFrame(updateScore);
        } else {
            scoreText.innerText = 'ATS Score: ' + targetScore + '%';
        }
    }
    
    requestAnimationFrame(updateScore);
}