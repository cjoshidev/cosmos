const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');

const replacements = [
  { file: 'LandingPage.jsx', search: /(<button[^>]*?)>([^<]*)(Take the Test|Start Your Audit Now)([^<]*)<\/button>/gi, replace: '$1 onClick={() => navigate(\'/onboarding\')}>$2$3$4</button>' },
  { file: 'Onboarding.jsx', search: /(<button[^>]*?)>([\s\S]*?)Start Assessment([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/test-intro\')}>$2Start Assessment$3</button>' },
  { file: 'TestIntro.jsx', search: /(<button[^>]*?)>([\s\S]*?)Initialize Environment([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/assessment\')}>$2Initialize Environment$3</button>' },
  { file: 'AssessmentEditor.jsx', search: /(<button[^>]*?)>([\s\S]*?)Submit Function([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/debugging\')}>$2Submit Function$3</button>' },
  { file: 'DebuggingChallenge.jsx', search: /(<button[^>]*?)>([\s\S]*?)Submit Solution([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/performance\')}>$2Submit Solution$3</button>' },
  { file: 'PerformanceComp.jsx', search: /(<button[^>]*?)>([\s\S]*?)View Deep Analytics([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/dashboard\')}>$2View Deep Analytics$3</button>' },
  { file: 'AnalyticsDashboard.jsx', search: /(<button[^>]*?)>([\s\S]*?)Generate Shareable Results([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/results\')}>$2Generate Shareable Results$3</button>' },
  { file: 'AnalyticsDashboard.jsx', search: /(<button[^>]*?)>([\s\S]*?)View Recovery Plan([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/recovery\')}>$2View Recovery Plan$3</button>' },
  { file: 'ShareableResults.jsx', search: /(<button[^>]*?)>([\s\S]*?)View Full Recovery Plan([\s\S]*?)<\/button>/g, replace: '$1 onClick={() => navigate(\'/recovery\')}>$2View Full Recovery Plan$3</button>' }
];

replacements.forEach(({ file, search, replace }) => {
  const filepath = path.join(dir, file);
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf8');
    content = content.replace(search, replace);
    fs.writeFileSync(filepath, content);
    console.log(`Updated ${file}`);
  }
});
