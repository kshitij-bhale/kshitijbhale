const ejs = require('ejs');
const fs = require('fs-extra');
const path = require('path');

const srcPath = path.join(__dirname, 'src');
const distPath = path.join(__dirname, 'dist');
const dataPath = path.join(srcPath, 'data');
const viewsPath = path.join(srcPath, 'views');
const assetsPath = path.join(srcPath, 'assets');

// 1. Clean the dist directory
fs.emptyDirSync(distPath);

// 2. Copy assets
fs.copySync(assetsPath, distPath);

// 3. Read projects data
const projects = JSON.parse(fs.readFileSync(path.join(dataPath, 'projects.json'), 'utf-8'));

// 4. Render EJS templates
const renderTemplate = (templateName, data) => {
  const templatePath = path.join(viewsPath, `${templateName}.ejs`);
  const template = fs.readFileSync(templatePath, 'utf-8');
  return ejs.render(template, data, { root: viewsPath });
};

// Render index.html
const indexHtml = renderTemplate('index', { projects });
fs.writeFileSync(path.join(distPath, 'index.html'), indexHtml);

// Render about.html
const aboutHtml = renderTemplate('about', {});
fs.writeFileSync(path.join(distPath, 'about.html'), aboutHtml);

// Render projects.html
const projectsHtml = renderTemplate('projects', { projects });
fs.writeFileSync(path.join(distPath, 'projects.html'), projectsHtml);

// Render individual project pages
projects.forEach(project => {
  const projectHtml = renderTemplate('project', { project });
  fs.writeFileSync(path.join(distPath, `${project.id}_project.html`), projectHtml);
});

console.log('Build successful!');