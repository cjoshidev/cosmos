// A simulated mock evaluation engine for frontend MVP

/**
 * Evaluates the given code and telemetry data to generate a final report
 * @param {string} code - User's written code
 * @param {object} metrics - Telemetry metrics (blurCount, pasteCount, etc)
 * @param {function} onLog - Callback for streaming console logs
 * @returns {Promise<object>} Final score scorecard
 */
export const evaluateCode = async (code, metrics, onLog) => {
  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  onLog('Compiling solution...');
  await wait(800);
  onLog('Successfully built in 242ms.');

  await wait(500);
  onLog('[INFO] System resource allocation optimized.');
  onLog('[INFO] Executing Test Suite...');

  await wait(1000);
  
  let validTests = 0;
  const totalTests = 5;

  // Extremely basic logic validation simulation
  if (code.includes('import ') || code.includes('function ')) {
    validTests += 2;
    onLog('Basic Fetch Test... OK');
  } else {
    onLog('Basic Fetch Test... FAIL');
  }

  await wait(600);
  
  if (code.includes('async ') || code.includes('await ') || code.includes('Promise')) {
    validTests += 2;
    onLog('Parallel Sync Test... OK');
  } else {
    onLog('Parallel Sync Test... FAIL');
  }

  await wait(600);
  
  // Checking for some form of locking/mutex for the debugging challenge
  if (code.includes('lock') || code.includes('mutex') || code.includes('queue') || code.includes('semaphore')) {
    validTests += 1;
    onLog('Concurrency Mutex Test... OK');
  } else {
    onLog('Concurrency Mutex Test... FAIL');
  }

  await wait(500);
  onLog('Analyzing Cognitive Footprint...');
  await wait(1500);

  // Scoring Logic based on telemetry
  let score = ((validTests / totalTests) * 100);
  
  // Penalties
  let penalty = 0;
  if (metrics.blurCount > 0) penalty += metrics.blurCount * 15;
  if (metrics.pasteCount > 0) penalty += metrics.pasteCount * 10;
  
  let finalAutonomyScope = Math.max(0, score - penalty);
  
  // If no code changing occurred, they basically failed
  if (metrics.keyStrokes < 10) {
    finalAutonomyScope = 0; 
  }

  onLog(`[CRITICAL] Autonomy Score determined: ${finalAutonomyScope}%`);

  return {
    validTests,
    totalTests,
    finalScore: finalAutonomyScope,
    penalties: penalty,
    rawScore: score
  };
};
