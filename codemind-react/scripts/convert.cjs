const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname, '../../');
const outDir = path.resolve(__dirname, '../src/pages');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const mappings = {
  'codemind_high_converting_landing_page': 'LandingPage',
  'onboarding_step_1': 'Onboarding',
  'ai_dependency_test_intro': 'TestIntro',
  'codemind_assessment_editor': 'AssessmentEditor',
  'debugging_challenge_interface': 'DebuggingChallenge',
  'codemind_progress_tracking': 'ProgressTracking',
  'performance_comparison': 'PerformanceComp',
  'ai_dependency_analytics_dashboard': 'AnalyticsDashboard',
  'shareable_results_card': 'ShareableResults',
  'your_recovery_plan': 'RecoveryPlan'
};

function kebabToCamel(str) {
  const parts = str.split('-');
  return parts[0] + parts.slice(1).map(x => x.charAt(0).toUpperCase() + x.slice(1)).join('');
}

function processFile(folder, componentName) {
  const file = path.join(baseDir, folder, 'code.html');
  if (!fs.existsSync(file)) return;
  
  let content = fs.readFileSync(file, 'utf8');
  let bodyMatch = content.match(/<body[^>]*>([\s\S]*)<\/body>/);
  if (!bodyMatch) return;
  let body = bodyMatch[1];
  
  // Basic React replacements
  body = body.replace(/class=/g, 'className=')
      .replace(/for=/g, 'htmlFor=')
      .replace(/tabindex=/g, 'tabIndex=')
      .replace(/stroke-width=/g, 'strokeWidth=')
      .replace(/stroke-linecap=/g, 'strokeLinecap=')
      .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
      .replace(/fill-rule=/g, 'fillRule=')
      .replace(/clip-rule=/g, 'clipRule=')
      .replace(/charset=/g, 'charSet=')
      .replace(/autocomplete=/g, 'autoComplete=')
      .replace(/autoplay/g, 'autoPlay');

  // Fix inline styles
  body = body.replace(/style="([^"]*)"/g, (match, styleStr) => {
      const rules = styleStr.split(';').map(r => r.trim()).filter(Boolean);
      const reactStyle = rules.map(rule => {
          let [k, v] = rule.split(':');
          k = kebabToCamel(k.trim());
          return `${k}: '${v.trim().replace(/'/g, "\\'")}'`;
      });
      return `style={{${reactStyle.join(', ')}}}`;
  });

  // Comments
  body = body.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

  // Self closing tags
  body = body.replace(/<(img|input|hr|br|meta|link)([^>]*?)(?<!\/)>/g, '<$1$2 />');

  // Handle a href="#" routing mapping conceptually by replacing a few standard buttons/anchors
  // Or we just leave them and fix manually.
  
  // Wrap in a div to ensure single root
  const jsx = `import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ${componentName}() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">
      ${body}
    </div>
  );
}
`;
  
  fs.writeFileSync(path.join(outDir, `${componentName}.jsx`), jsx);
  console.log(`Generated ${componentName}.jsx`);
}

for (const [folder, comp] of Object.entries(mappings)) {
  processFile(folder, comp);
}
