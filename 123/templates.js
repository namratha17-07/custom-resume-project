// Resume Templates
const templates = {
  modern: {
    name: 'Modern Professional',
    styles: `
      #preview-content {
        font-family: 'Roboto', sans-serif;
        color: #333;
      }
      #preview-content h1 {
        color: #1967d2;
        border-bottom: 3px solid #1967d2;
        padding-bottom: 10px;
      }
      #preview-content h3 {
        color: #1967d2;
        border-bottom: 2px solid #c2d1fb;
        padding-bottom: 5px;
      }
    `
  },
  classic: {
    name: 'Classic',
    styles: `
      #preview-content {
        font-family: 'Times New Roman', serif;
        color: #000;
      }
      #preview-content h1 {
        color: #000;
        text-align: center;
        border-bottom: 1px solid #000;
        padding-bottom: 10px;
      }
      #preview-content h3 {
        color: #000;
        text-decoration: underline;
      }
    `
  },
  creative: {
    name: 'Creative',
    styles: `
      #preview-content {
        font-family: 'Arial', sans-serif;
        color: #333;
        background: linear-gradient(45deg, #f0f0f0, #e0e0e0);
        padding: 20px;
        border-radius: 10px;
      }
      #preview-content h1 {
        color: #ff6b6b;
        font-style: italic;
      }
      #preview-content h3 {
        color: #4ecdc4;
      }
    `
  }
};

function applyTemplate(templateKey) {
  const template = templates[templateKey];
  if (!template) return;

  // Remove previous template styles
  const existingStyle = document.getElementById('template-style');
  if (existingStyle) existingStyle.remove();

  // Add new template styles
  const style = document.createElement('style');
  style.id = 'template-style';
  style.textContent = template.styles;
  document.head.appendChild(style);
}

function createTemplateSelector() {
  const selector = document.createElement('select');
  selector.id = 'template-selector';
  selector.innerHTML = '<option value="">Select Template</option>';
  Object.keys(templates).forEach(key => {
    selector.innerHTML += `<option value="${key}">${templates[key].name}</option>`;
  });

  selector.addEventListener('change', (e) => {
    applyTemplate(e.target.value);
  });

  return selector;
}
