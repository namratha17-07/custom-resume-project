// Get DOM elements
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const addressInput = document.getElementById('address');
const summaryInput = document.getElementById('summary');
const skillsInput = document.getElementById('skills');

const experienceList = document.getElementById('experience-list');
const educationList = document.getElementById('education-list');
const projectsList = document.getElementById('projects-list');

const previewName = document.getElementById('preview-name');
const previewContact = document.getElementById('preview-contact');
const previewSummary = document.getElementById('preview-summary');
const previewExperience = document.getElementById('preview-experience');
const previewEducation = document.getElementById('preview-education');
const previewSkills = document.getElementById('preview-skills');
const previewProjects = document.getElementById('preview-projects');

const addExperienceBtn = document.getElementById('add-experience');
const addEducationBtn = document.getElementById('add-education');
const addProjectBtn = document.getElementById('add-project');
const downloadPdfBtn = document.getElementById('download-pdf');
const downloadPngBtn = document.getElementById('download-png');
const generateCoverBtn = document.getElementById('generate-cover-letter');

const coverModal = document.getElementById('cover-letter-modal');
const coverText = document.getElementById('cover-letter-text');
const closeModal = document.getElementById('close-modal');
const downloadCoverPdf = document.getElementById('download-cover-pdf');
const jobDescriptionInput = document.getElementById('job-description');
const analyzeJobBtn = document.getElementById('analyze-job');
const jobAnalysisDiv = document.getElementById('job-analysis');

// Initialize jsPDF
const { jsPDF } = window.jspdf;

// Data storage
let experiences = [];
let educations = [];
let projects = [];

// Update preview functions
function updatePreview() {
  previewName.textContent = nameInput.value || 'Your Name';
  const contact = [emailInput.value, phoneInput.value, addressInput.value].filter(Boolean).join(' | ');
  previewContact.textContent = contact || 'Email | Phone | Address';
  previewSummary.textContent = summaryInput.value || 'Your professional summary will appear here.';
  previewSkills.textContent = skillsInput.value || 'Your skills will appear here.';
  updateExperiencePreview();
  updateEducationPreview();
  updateProjectsPreview();
}

function updateExperiencePreview() {
  previewExperience.innerHTML = '';
  experiences.forEach((exp, index) => {
    const expDiv = document.createElement('div');
    expDiv.innerHTML = `<h4>${exp.position} at ${exp.company}</h4><p>${exp.startDate} - ${exp.endDate}</p><p>${exp.description}</p>`;
    previewExperience.appendChild(expDiv);
  });
}

function updateEducationPreview() {
  previewEducation.innerHTML = '';
  educations.forEach((edu, index) => {
    const eduDiv = document.createElement('div');
    eduDiv.innerHTML = `<h4>${edu.degree} in ${edu.field}</h4><p>${edu.school}, ${edu.year}</p>`;
    previewEducation.appendChild(eduDiv);
  });
}

function updateProjectsPreview() {
  previewProjects.innerHTML = '';
  projects.forEach((proj, index) => {
    const projDiv = document.createElement('div');
    projDiv.innerHTML = `<h4>${proj.name}</h4><p>${proj.description}</p><p>Technologies: ${proj.technologies}</p>`;
    previewProjects.appendChild(projDiv);
  });
}

// Add experience
addExperienceBtn.addEventListener('click', () => {
  const expDiv = document.createElement('div');
  expDiv.className = 'experience-item';
  expDiv.innerHTML = `
    <input type="text" placeholder="Position" class="exp-position">
    <input type="text" placeholder="Company" class="exp-company">
    <input type="text" placeholder="Start Date" class="exp-start">
    <input type="text" placeholder="End Date" class="exp-end">
    <textarea placeholder="Description" class="exp-description"></textarea>
    <button class="btn-danger remove-exp">Remove</button>
  `;
  experienceList.appendChild(expDiv);

  expDiv.querySelector('.remove-exp').addEventListener('click', () => {
    experienceList.removeChild(expDiv);
    updateExperiences();
  });

  updateExperiences();
});

function updateExperiences() {
  experiences = Array.from(experienceList.children).map(exp => ({
    position: exp.querySelector('.exp-position').value,
    company: exp.querySelector('.exp-company').value,
    startDate: exp.querySelector('.exp-start').value,
    endDate: exp.querySelector('.exp-end').value,
    description: exp.querySelector('.exp-description').value
  }));
  updatePreview();
  updateDashboard();
}

// Add education
addEducationBtn.addEventListener('click', () => {
  const eduDiv = document.createElement('div');
  eduDiv.className = 'education-item';
  eduDiv.innerHTML = `
    <input type="text" placeholder="Degree" class="edu-degree">
    <input type="text" placeholder="Field of Study" class="edu-field">
    <input type="text" placeholder="School" class="edu-school">
    <input type="text" placeholder="Year" class="edu-year">
    <button class="btn-danger remove-edu">Remove</button>
  `;
  educationList.appendChild(eduDiv);

  eduDiv.querySelector('.remove-edu').addEventListener('click', () => {
    educationList.removeChild(eduDiv);
    updateEducations();
  });

  updateEducations();
});

function updateEducations() {
  educations = Array.from(educationList.children).map(edu => ({
    degree: edu.querySelector('.edu-degree').value,
    field: edu.querySelector('.edu-field').value,
    school: edu.querySelector('.edu-school').value,
    year: edu.querySelector('.edu-year').value
  }));
  updatePreview();
  updateDashboard();
}

// Add project
addProjectBtn.addEventListener('click', () => {
  const projDiv = document.createElement('div');
  projDiv.className = 'project-item';
  projDiv.innerHTML = `
    <input type="text" placeholder="Project Name" class="proj-name">
    <textarea placeholder="Description" class="proj-description"></textarea>
    <input type="text" placeholder="Technologies Used" class="proj-tech">
    <button class="btn-danger remove-proj">Remove</button>
  `;
  projectsList.appendChild(projDiv);

  projDiv.querySelector('.remove-proj').addEventListener('click', () => {
    projectsList.removeChild(projDiv);
    updateProjects();
  });

  updateProjects();
});

function updateProjects() {
  projects = Array.from(projectsList.children).map(proj => ({
    name: proj.querySelector('.proj-name').value,
    description: proj.querySelector('.proj-description').value,
    technologies: proj.querySelector('.proj-tech').value
  }));
  updatePreview();
  updateDashboard();
}

// Event listeners for real-time updates
[nameInput, emailInput, phoneInput, addressInput, summaryInput, skillsInput].forEach(input => {
  input.addEventListener('input', updatePreview);
});

// Download PDF
downloadPdfBtn.addEventListener('click', () => {
  const doc = new jsPDF();
  const previewElement = document.getElementById('preview-content');

  html2canvas(previewElement).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      doc.addPage();
      doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    doc.save('resume.pdf');
  });
});

// Download PNG
downloadPngBtn.addEventListener('click', () => {
  const previewElement = document.getElementById('preview-content');
  html2canvas(previewElement).then(canvas => {
    const link = document.createElement('a');
    link.download = 'resume.png';
    link.href = canvas.toDataURL();
    link.click();
  });
});

// Generate Cover Letter (simulated AI)
generateCoverBtn.addEventListener('click', () => {
  const name = nameInput.value;
  const summary = summaryInput.value;
  const experience = experiences.length > 0 ? experiences[0].position + ' at ' + experiences[0].company : 'your experience';

  const coverLetter = `Dear Hiring Manager,

I am writing to express my interest in the position. With my background in ${experience}, I am confident in my ability to contribute to your team.

${summary}

I would welcome the opportunity to discuss how my skills and experience align with your needs.

Best regards,
${name}`;

  coverText.value = coverLetter;
  coverModal.style.display = 'block';
});

// Close modal
closeModal.addEventListener('click', () => {
  coverModal.style.display = 'none';
});

// Download Cover Letter PDF
downloadCoverPdf.addEventListener('click', () => {
  const doc = new jsPDF();
  doc.text(coverText.value, 10, 10);
  doc.save('cover-letter.pdf');
});

// Initialize template selector
const templateContainer = document.getElementById('template-container');
templateContainer.appendChild(createTemplateSelector());

// Save/Load functionality
const saveBtn = document.createElement('button');
saveBtn.textContent = 'Save Resume';
saveBtn.className = 'btn-primary';
saveBtn.addEventListener('click', saveResume);
document.querySelector('form').appendChild(saveBtn);

const loadBtn = document.createElement('button');
loadBtn.textContent = 'Load Resume';
loadBtn.className = 'btn-secondary';
loadBtn.addEventListener('click', loadResume);
document.querySelector('form').appendChild(loadBtn);

function saveResume() {
  const resumeData = {
    name: nameInput.value,
    email: emailInput.value,
    phone: phoneInput.value,
    address: addressInput.value,
    summary: summaryInput.value,
    skills: skillsInput.value,
    experiences,
    educations,
    projects
  };
  localStorage.setItem('resumeData', JSON.stringify(resumeData));
  alert('Resume saved!');
}

function loadResume() {
  const data = localStorage.getItem('resumeData');
  if (data) {
    const resumeData = JSON.parse(data);
    nameInput.value = resumeData.name || '';
    emailInput.value = resumeData.email || '';
    phoneInput.value = resumeData.phone || '';
    addressInput.value = resumeData.address || '';
    summaryInput.value = resumeData.summary || '';
    skillsInput.value = resumeData.skills || '';
    experiences = resumeData.experiences || [];
    educations = resumeData.educations || [];
    projects = resumeData.projects || [];
    renderSections();
    updatePreview();
    alert('Resume loaded!');
  } else {
    alert('No saved resume found.');
  }
}

function renderSections() {
  // Clear and re-render experiences
  experienceList.innerHTML = '';
  experiences.forEach((exp, index) => {
    const expDiv = document.createElement('div');
    expDiv.className = 'experience-item';
    expDiv.innerHTML = `
      <input type="text" placeholder="Position" class="exp-position" value="${exp.position}">
      <input type="text" placeholder="Company" class="exp-company" value="${exp.company}">
      <input type="text" placeholder="Start Date" class="exp-start" value="${exp.startDate}">
      <input type="text" placeholder="End Date" class="exp-end" value="${exp.endDate}">
      <textarea placeholder="Description" class="exp-description">${exp.description}</textarea>
      <button class="btn-danger remove-exp">Remove</button>
    `;
    experienceList.appendChild(expDiv);
    expDiv.querySelector('.remove-exp').addEventListener('click', () => {
      experienceList.removeChild(expDiv);
      updateExperiences();
    });
  });

  // Similar for education and projects
  educationList.innerHTML = '';
  educations.forEach((edu, index) => {
    const eduDiv = document.createElement('div');
    eduDiv.className = 'education-item';
    eduDiv.innerHTML = `
      <input type="text" placeholder="Degree" class="edu-degree" value="${edu.degree}">
      <input type="text" placeholder="Field of Study" class="edu-field" value="${edu.field}">
      <input type="text" placeholder="School" class="edu-school" value="${edu.school}">
      <input type="text" placeholder="Year" class="edu-year" value="${edu.year}">
      <button class="btn-danger remove-edu">Remove</button>
    `;
    educationList.appendChild(eduDiv);
    eduDiv.querySelector('.remove-edu').addEventListener('click', () => {
      educationList.removeChild(eduDiv);
      updateEducations();
    });
  });

  projectsList.innerHTML = '';
  projects.forEach((proj, index) => {
    const projDiv = document.createElement('div');
    projDiv.className = 'project-item';
    projDiv.innerHTML = `
      <input type="text" placeholder="Project Name" class="proj-name" value="${proj.name}">
      <textarea placeholder="Description" class="proj-description">${proj.description}</textarea>
      <input type="text" placeholder="Technologies Used" class="proj-tech" value="${proj.technologies}">
      <button class="btn-danger remove-proj">Remove</button>
    `;
    projectsList.appendChild(projDiv);
    projDiv.querySelector('.remove-proj').addEventListener('click', () => {
      projectsList.removeChild(projDiv);
      updateProjects();
    });
  });
}

// AI Suggestions
function addAISuggestions() {
  summaryInput.addEventListener('input', () => {
    if (summaryInput.value.length > 50) {
      showSuggestion('Consider using action verbs like "Developed", "Managed", "Led" to make your summary more impactful.');
    }
  });

  // Add more AI suggestions as needed
}

function showSuggestion(message) {
  const existing = document.querySelector('.ai-suggestion');
  if (existing) existing.remove();

  const suggestion = document.createElement('div');
  suggestion.className = 'ai-suggestion';
  suggestion.textContent = 'AI Suggestion: ' + message;
  suggestion.style.cssText = 'background: #e8f0fe; color: #1967d2; padding: 10px; border-radius: 5px; margin-top: 10px; font-size: 0.9em;';
  summaryInput.parentNode.appendChild(suggestion);

  setTimeout(() => suggestion.remove(), 5000);
}

// Job Matching Analysis
analyzeJobBtn.addEventListener('click', analyzeJobMatch);

function analyzeJobMatch() {
  const jobDesc = jobDescriptionInput.value.toLowerCase();
  if (!jobDesc) {
    jobAnalysisDiv.innerHTML = '<p>Please paste a job description first.</p>';
    return;
  }

  const resumeText = [
    nameInput.value,
    summaryInput.value,
    skillsInput.value,
    ...experiences.map(e => e.description),
    ...projects.map(p => p.description + ' ' + p.technologies)
  ].join(' ').toLowerCase();

  const keywords = extractKeywords(jobDesc);
  const matchedKeywords = keywords.filter(k => resumeText.includes(k));
  const matchPercentage = Math.round((matchedKeywords.length / keywords.length) * 100);

  let analysis = `<h4>Job Match Analysis</h4>`;
  analysis += `<p>Match Score: ${matchPercentage}%</p>`;
  analysis += `<p>Matched Keywords: ${matchedKeywords.join(', ') || 'None'}</p>`;
  analysis += `<p>Missing Keywords: ${keywords.filter(k => !matchedKeywords.includes(k)).join(', ')}</p>`;
  analysis += `<p>Suggestions: ${generateJobSuggestions(keywords, matchedKeywords)}</p>`;

  jobAnalysisDiv.innerHTML = analysis;
}

function extractKeywords(text) {
  // Simple keyword extraction (in real AI, use NLP)
  const commonWords = ['and', 'or', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can'];
  const words = text.split(/\W+/).filter(w => w.length > 2 && !commonWords.includes(w.toLowerCase()));
  return [...new Set(words)]; // Remove duplicates
}

function generateJobSuggestions(allKeywords, matched) {
  const missing = allKeywords.filter(k => !matched.includes(k));
  if (missing.length === 0) return 'Great match! Your resume covers all key requirements.';
  return `Consider adding experience with: ${missing.slice(0, 5).join(', ')}`;
}

// Dashboard functionality
function updateDashboard() {
  const atsScore = calculateATSScore();
  const skillRating = calculateSkillRating();
  const completeness = calculateCompleteness();
  const strengths = identifyStrengths();

  updateATSScore(atsScore);
  updateSkillRating(skillRating);
  updateCompleteness(completeness);
  updateStrengths(strengths);
}

function calculateATSScore() {
  // Simple ATS score calculation based on resume completeness and keywords
  let score = 0;
  if (nameInput.value) score += 10;
  if (emailInput.value) score += 10;
  if (phoneInput.value) score += 10;
  if (summaryInput.value.length > 50) score += 15;
  if (experiences.length > 0) score += 20;
  if (educations.length > 0) score += 15;
  if (skillsInput.value) score += 10;
  if (projects.length > 0) score += 10;

  // Bonus for keyword-rich content
  const keywords = ['developed', 'managed', 'led', 'created', 'implemented', 'designed'];
  const content = [summaryInput.value, ...experiences.map(e => e.description)].join(' ').toLowerCase();
  const keywordMatches = keywords.filter(k => content.includes(k)).length;
  score += keywordMatches * 2;

  return Math.min(score, 100);
}

function calculateSkillRating() {
  const skills = skillsInput.value.split(',').map(s => s.trim()).filter(s => s);
  let rating = 0;

  // Rate based on number of skills and technical depth
  if (skills.length >= 5) rating += 3;
  else if (skills.length >= 3) rating += 2;
  else if (skills.length >= 1) rating += 1;

  // Bonus for technical skills
  const technicalSkills = ['javascript', 'python', 'java', 'react', 'node', 'sql', 'aws', 'docker'];
  const technicalCount = skills.filter(s => technicalSkills.some(ts => s.toLowerCase().includes(ts))).length;
  rating += Math.min(technicalCount, 4);

  // Experience bonus
  if (experiences.length > 2) rating += 2;
  else if (experiences.length > 0) rating += 1;

  return Math.min(rating, 10);
}

function calculateCompleteness() {
  let completed = 0;
  let total = 7; // name, email, phone, summary, experience, education, skills

  if (nameInput.value) completed++;
  if (emailInput.value) completed++;
  if (phoneInput.value) completed++;
  if (summaryInput.value) completed++;
  if (experiences.length > 0) completed++;
  if (educations.length > 0) completed++;
  if (skillsInput.value) completed++;

  return Math.round((completed / total) * 100);
}

function identifyStrengths() {
  const strengths = [];

  if (experiences.length > 2) strengths.push('Extensive work experience');
  if (projects.length > 0) strengths.push('Project portfolio');
  if (skillsInput.value.split(',').length > 5) strengths.push('Diverse skill set');
  if (summaryInput.value.length > 100) strengths.push('Detailed professional summary');
  if (educations.length > 0) strengths.push('Educational background');

  // Technical strengths
  const skills = skillsInput.value.toLowerCase();
  if (skills.includes('javascript') || skills.includes('react')) strengths.push('Frontend development');
  if (skills.includes('python') || skills.includes('java')) strengths.push('Programming expertise');
  if (skills.includes('sql') || skills.includes('database')) strengths.push('Data management');

  return strengths.slice(0, 5); // Limit to 5 strengths
}

function updateATSScore(score) {
  const scoreCircle = document.getElementById('ats-score');
  scoreCircle.textContent = `${score}%`;
  scoreCircle.style.background = `conic-gradient(#1967d2 0% ${score}%, #e0e0e0 ${score}% 100%)`;
}

function updateSkillRating(rating) {
  document.getElementById('skill-rating').textContent = `${rating}/10`;
}

function updateCompleteness(percentage) {
  const bar = document.getElementById('completeness-bar');
  const text = document.getElementById('completeness-text');
  bar.style.width = `${percentage}%`;
  text.textContent = `${percentage}%`;
}

function updateStrengths(strengths) {
  const list = document.getElementById('strengths-list');
  list.innerHTML = '';
  strengths.forEach(strength => {
    const li = document.createElement('li');
    li.textContent = strength;
    list.appendChild(li);
  });
}

// Initialize
addAISuggestions();
updatePreview();
updateDashboard();

// Update dashboard when form changes
[nameInput, emailInput, phoneInput, addressInput, summaryInput, skillsInput].forEach(input => {
  input.addEventListener('input', updateDashboard);
});
