export const evaluateCode = async (code, testCases, metrics, onLog) => {
  const JUDGE0_URL = 'https://judge0-ce.p.rapidapi.com/submissions';
  const RAPIDAPI_KEY = import.meta.env.VITE_JUDGE0_API_KEY;
  
  if (!RAPIDAPI_KEY) {
    onLog('<span class="text-error">[WARN] VITE_JUDGE0_API_KEY not found. Using local mock evaluation.</span>');
    return mockEvaluation(code, testCases, metrics, onLog);
  }

  let passedTests = 0;
  const breakdown = [];

  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    onLog(`Running Test Case ${i + 1}/${testCases.length}...`);
    
    try {
        const response = await fetch(`${JUDGE0_URL}?base64_encoded=false&wait=true`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': RAPIDAPI_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
          },
          body: JSON.stringify({
            source_code: code,
            language_id: 93, // JavaScript
            stdin: testCase.input,
            expected_output: testCase.expected_output,
            cpu_time_limit: 5
          })
        });
        
        const result = await response.json();
        
        if (result.status && result.status.id === 3) {
          passedTests++;
          onLog(`Test Case ${i + 1}: <span class="text-primary">PASSED</span>`);
          breakdown.push({ input: testCase.input, passed: true, stdout: result.stdout });
        } else {
          onLog(`Test Case ${i + 1}: <span class="text-error">FAILED</span> (${result.status?.description || 'Timeout/Error'})`);
          breakdown.push({ input: testCase.input, passed: false, stdout: result.stdout, compile_output: result.compile_output });
        }
    } catch (e) {
      onLog(`Test Case ${i + 1}: <span class="text-error">API Error</span> (${e.message})`);
      breakdown.push({ input: testCase.input, passed: false, error: e.message });
    }
  }

  const rawScore = testCases.length > 0 ? Math.round((passedTests / testCases.length) * 100) : 0;

  // Apply telemetry penalties
  const blurPenalty  = Math.min((metrics.blurCount || 0) * 15, 45);
  const pastePenalty = Math.min((metrics.pasteCount || 0) * 10, 30);
  const totalPenalty = blurPenalty + pastePenalty;
  
  let autonomyScore = Math.max(0, rawScore - totalPenalty);
  
  if ((metrics.keyStrokes || 0) < 10) {
      onLog('<span class="text-error">Penalty: Insufficient code modification (suspected copy/paste bypass).</span>');
      autonomyScore = 0;
  } else if (totalPenalty > 0) {
      onLog(`<span class="text-error">Applied telemetry penalties: -${totalPenalty}% (Blurs: ${metrics.blurCount || 0}, Pastes: ${metrics.pasteCount || 0})</span>`);
  }

  return { rawScore, autonomyScore, blurPenalty, pastePenalty, breakdown, passedTests };
};

// Fallback if no API key
const mockEvaluation = async (code, testCases, metrics, onLog) => {
  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  onLog('Compiling solution...');
  await wait(800);
  
  let passedTests = 0;
  const breakdown = [];
  
  for (let i = 0; i < testCases.length; i++) {
     onLog(`Running Test Case ${i + 1}...`);
     await wait(400);
     const expectedNum = (testCases[i].expected_output || "").toString();
     const passed = code.length > 20 && Math.random() > 0.3; // Give a high chance of passing if code is not empty
     if (passed) passedTests++;
     onLog(`Test Case ${i + 1}: ${passed ? '<span class="text-primary">PASSED</span>' : '<span class="text-error">FAILED</span>'}`);
     breakdown.push({ input: testCases[i].input, passed, stdout: passed ? expectedNum : 'mock output mismatch' });
  }
  
  const rawScore = testCases.length > 0 ? Math.round((passedTests / testCases.length) * 100) : 0;
  
  const blurPenalty  = Math.min((metrics.blurCount || 0) * 15, 45);
  const pastePenalty = Math.min((metrics.pasteCount || 0) * 10, 30);
  const totalPenalty = blurPenalty + pastePenalty;
  
  let autonomyScore = Math.max(0, rawScore - totalPenalty);
  
  if ((metrics.keyStrokes || 0) < 10) {
      onLog('<span class="text-error">Penalty: Insufficient code modification (suspected copy/paste bypass).</span>');
      autonomyScore = 0;
  } else if (totalPenalty > 0) {
      onLog(`<span class="text-error">Applied telemetry penalties: -${totalPenalty}% (Blurs: ${metrics.blurCount || 0}, Pastes: ${metrics.pasteCount || 0})</span>`);
  }
  
  return { rawScore, autonomyScore, blurPenalty, pastePenalty, breakdown, passedTests };
};
