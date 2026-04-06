# CodeMind — MVP Backend Documentation
### Version 1.0 | April 2026

> **Scope**: This document covers the minimal backend required to make CodeMind a real, shippable product. Everything in this document must be built before launch. Everything outside this document is intentionally deferred.

---

## 1. MVP Goal Statement

Transform the current React prototype (which stores all data in-memory via `AppContext`) into a production-grade application where:

1. Users can **sign in** with GitHub, Google, or Email
2. Their **onboarding profile is saved** and persists across sessions
3. They can **take an assessment** and have their code **really evaluated**
4. Their **telemetry is captured** server-side (blur/paste events)
5. Their **Autonomy Score is calculated** on the server and stored
6. They can **return** anytime and see their previous results

---

## 2. Technology Stack (MVP Only)

| Layer | Technology | Why |
|---|---|---|
| **Frontend** | React + Vite (existing) | Already built |
| **Backend-as-a-Service** | **Supabase** | Auth + PostgreSQL + REST API + Realtime out of the box. No server to manage. |
| **Code Execution** | **Judge0 CE (Cloud)** | Hosted, sandboxed code runner. Handles isolation, timeouts, and multi-language. Free tier available. No infrastructure needed. |
| **Deployment** | **Vercel** (frontend) + **Supabase** (backend) | Zero-ops, zero-devops for MVP |

> **We are NOT building:** a custom API server, a job queue, Redis, Docker sandboxes, or a billing system. Supabase's auto-generated REST API covers everything we need at this scale.

---

## 3. Architecture Diagram

```mermaid
graph TD
    U[User Browser - React SPA]
    SUPA_AUTH[Supabase Auth]
    SUPA_DB[Supabase PostgreSQL]
    SUPA_API[Supabase REST API - Auto-generated]
    JUDGE[Judge0 API - Code Execution]

    U -->|"Sign In / OAuth"| SUPA_AUTH
    SUPA_AUTH -->|"JWT Token"| U
    U -->|"Read/Write data with JWT"| SUPA_API
    SUPA_API --> SUPA_DB
    U -->|"POST /submissions (code + language)"| JUDGE
    JUDGE -->|"Test results (pass/fail)"| U
    U -->|"Write score to DB"| SUPA_API
```

**Data flow in plain English:**
1. Frontend talks directly to Supabase via the `supabase-js` SDK (no custom API server needed)
2. For code execution only, the frontend calls the Judge0 REST API
3. The score is calculated client-side from Judge0's response + telemetry, then written to Supabase
4. Row-Level Security (RLS) in Supabase ensures users can only read their own data

---

## 4. Database Schema (5 Tables Only)

### 4.1 Entity Relationship Diagram

```mermaid
erDiagram
    USERS {
        uuid id PK
        text email
        text full_name
        text experience_level
        text primary_language
        text preferred_ide
        bool ai_tools_used_daily
        text primary_goal
        text github_username
        timestamptz created_at
    }

    ASSESSMENTS {
        uuid id PK
        text title
        text description
        text difficulty
        text challenge_type
        text starter_code
        text instructions
        jsonb test_cases
        timestamptz created_at
    }

    SESSIONS {
        uuid id PK
        uuid user_id FK
        uuid assessment_id FK
        text status
        text submitted_code
        timestamptz started_at
        timestamptz submitted_at
    }

    TELEMETRY_EVENTS {
        uuid id PK
        uuid session_id FK
        text event_type
        int value
        timestamptz recorded_at
    }

    SCORES {
        uuid id PK
        uuid session_id FK
        uuid user_id FK
        int raw_score
        int autonomy_score
        int blur_penalty
        int paste_penalty
        jsonb breakdown
        timestamptz created_at
    }

    USERS ||--o{ SESSIONS : "takes"
    ASSESSMENTS ||--o{ SESSIONS : "drives"
    SESSIONS ||--o{ TELEMETRY_EVENTS : "logs"
    SESSIONS ||--|| SCORES : "produces"
    USERS ||--o{ SCORES : "owns"
```

---

### 4.2 Table Definitions

#### Table: `users`
Maps 1:1 to a Supabase Auth user. Created automatically after first sign-in via a database trigger.

| Column | Type | Constraint | Notes |
|---|---|---|---|
| `id` | `uuid` | PK | Matches `auth.users.id` in Supabase |
| `email` | `text` | NOT NULL, UNIQUE | From provider |
| `full_name` | `text` | | From onboarding Step 1 |
| `experience_level` | `text` | | `beginner` / `intermediate` / `senior` / `lead` |
| `primary_language` | `text` | | JS / Python / Go / Rust / TS |
| `preferred_ide` | `text` | | vscode / cursor / jetbrains / vim |
| `ai_tools_used_daily` | `bool` | DEFAULT true | From toggle in Step 1 |
| `primary_goal` | `text` | | `personal_audit` / `interview_prep` / `team_benchmark` |
| `github_username` | `text` | | Optional, from Step 2 |
| `created_at` | `timestamptz` | DEFAULT now() | Auto |

#### Table: `assessments`
Seeded manually. No UI to manage this in MVP — we insert rows directly.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | PK |
| `title` | `text` | e.g. "Async Race Condition Fix" |
| `description` | `text` | What the problem is |
| `difficulty` | `text` | `easy` / `medium` / `hard` |
| `challenge_type` | `text` | `recall` / `debugging` / `full_build` |
| `starter_code` | `text` | Pre-filled code the user starts with |
| `instructions` | `text` | The brief shown to the user |
| `test_cases` | `jsonb` | `[{ "input": "...", "expected_output": "..." }]` |

#### Table: `sessions`
One row = one user sitting down to take one assessment.

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | PK |
| `user_id` | `uuid` | FK → `users.id` |
| `assessment_id` | `uuid` | FK → `assessments.id` |
| `status` | `text` | `in_progress` / `submitted` / `evaluated` |
| `submitted_code` | `text` | Final code the user submitted |
| `started_at` | `timestamptz` | When clock started |
| `submitted_at` | `timestamptz` | When user hit Submit |

#### Table: `telemetry_events`
Append-only event log. Written in a batch on submit (MVP simplification).

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | PK |
| `session_id` | `uuid` | FK → `sessions.id` |
| `event_type` | `text` | `blur` / `paste` / `copy` / `keystroke_batch` |
| `value` | `int` | Count of event occurrences |
| `recorded_at` | `timestamptz` | Client timestamp |

> **MVP Simplification**: Instead of streaming events in real-time, we flush the entire telemetry object (blurCount, pasteCount, etc. from AppContext) as a single batch when the user clicks Submit. This avoids needing a WebSocket server.

#### Table: `scores`

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | PK |
| `session_id` | `uuid` | FK → `sessions.id` |
| `user_id` | `uuid` | FK → `users.id` |
| `raw_score` | `int` | From Judge0 (passed tests / total tests × 100) |
| `autonomy_score` | `int` | After applying telemetry penalties |
| `blur_penalty` | `int` | `blur_count × 15` |
| `paste_penalty` | `int` | `paste_count × 10` |
| `breakdown` | `jsonb` | Full test-by-test result from Judge0 |
| `created_at` | `timestamptz` | |

---

### 4.3 SQL Setup Scripts

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (linked to Supabase Auth)
CREATE TABLE public.users (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  experience_level text DEFAULT 'intermediate',
  primary_language text DEFAULT 'JavaScript',
  preferred_ide text DEFAULT 'vscode',
  ai_tools_used_daily bool DEFAULT true,
  primary_goal text DEFAULT 'personal_audit',
  github_username text,
  created_at timestamptz DEFAULT now()
);

-- Assessments (seeded manually)
CREATE TABLE public.assessments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  title text NOT NULL,
  description text,
  difficulty text DEFAULT 'medium',
  challenge_type text DEFAULT 'debugging',
  starter_code text,
  instructions text,
  test_cases jsonb DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

-- Sessions
CREATE TABLE public.sessions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  assessment_id uuid NOT NULL REFERENCES public.assessments(id),
  status text DEFAULT 'in_progress',
  submitted_code text,
  started_at timestamptz DEFAULT now(),
  submitted_at timestamptz
);

-- Telemetry Events
CREATE TABLE public.telemetry_events (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id uuid NOT NULL REFERENCES public.sessions(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  value int DEFAULT 0,
  recorded_at timestamptz DEFAULT now()
);

-- Scores
CREATE TABLE public.scores (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id uuid NOT NULL REFERENCES public.sessions(id),
  user_id uuid NOT NULL REFERENCES public.users(id),
  raw_score int DEFAULT 0,
  autonomy_score int DEFAULT 0,
  blur_penalty int DEFAULT 0,
  paste_penalty int DEFAULT 0,
  breakdown jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Auto-create user profile on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

---

### 4.4 Row-Level Security (RLS) Policies

```sql
-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.telemetry_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

-- Users: can only read/update their own profile
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Sessions: users own their sessions
CREATE POLICY "Users own their sessions" ON public.sessions
  FOR ALL USING (auth.uid() = user_id);

-- Telemetry: access via session ownership
CREATE POLICY "Users access own telemetry" ON public.telemetry_events
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.sessions s
      WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

-- Scores: users own their scores
CREATE POLICY "Users own their scores" ON public.scores
  FOR ALL USING (auth.uid() = user_id);

-- Assessments: publicly readable (no auth required to view challenges)
CREATE POLICY "Assessments are public" ON public.assessments
  FOR SELECT USING (true);
```

---

## 5. Judge0 Integration

### 5.1 How It Works

Judge0 is a hosted, open-source code execution engine. We send it code + test input, it runs it in an isolated sandbox and returns stdout and pass/fail status.

**API Endpoint**: `https://judge0-ce.p.rapidapi.com` (RapidAPI free tier)  
**Key Headers**:
```
X-RapidAPI-Key: YOUR_KEY
X-RapidAPI-Host: judge0-ce.p.rapidapi.com
```

### 5.2 Language IDs (MVP — JavaScript only)

| Language | Judge0 ID |
|---|---|
| JavaScript (Node.js 18) | `93` |
| Python 3 | `71` |

### 5.3 Submission Payload

```json
{
  "source_code": "// User's code here",
  "language_id": 93,
  "stdin": "input for the problem",
  "expected_output": "expected output string",
  "cpu_time_limit": 5,
  "memory_limit": 131072
}
```

### 5.4 Response

```json
{
  "token": "abc123",
  "status": { "id": 3, "description": "Accepted" },
  "stdout": "your output\n",
  "stderr": null,
  "time": "0.012",
  "memory": 5120
}
```

**Status IDs that matter:**
| ID | Meaning |
|---|---|
| `3` | Accepted (test passed ✅) |
| `4` | Wrong Answer (test failed ❌) |
| `5` | Time Limit Exceeded |
| `6` | Compilation Error |

### 5.5 MVP Evaluation Logic (Client-side, then write to DB)

```javascript
// src/utils/evaluator.js (updated for MVP)

export const evaluateWithJudge0 = async (code, testCases, metrics) => {
  const JUDGE0_URL = 'https://judge0-ce.p.rapidapi.com/submissions';
  const RAPIDAPI_KEY = import.meta.env.VITE_JUDGE0_API_KEY;
  
  let passedTests = 0;
  const breakdown = [];

  for (const testCase of testCases) {
    const response = await fetch(`${JUDGE0_URL}?base64_encoded=false&wait=true`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
      },
      body: JSON.stringify({
        source_code: code,
        language_id: 93,
        stdin: testCase.input,
        expected_output: testCase.expected_output,
        cpu_time_limit: 5
      })
    });
    const result = await response.json();
    const passed = result.status.id === 3;
    if (passed) passedTests++;
    breakdown.push({ input: testCase.input, passed, stdout: result.stdout });
  }

  const rawScore = Math.round((passedTests / testCases.length) * 100);

  // Apply telemetry penalties
  const blurPenalty  = Math.min(metrics.blurCount  * 15, 45);
  const pastePenalty = Math.min(metrics.pasteCount * 10, 30);
  const totalPenalty = blurPenalty + pastePenalty;
  const autonomyScore = Math.max(0, rawScore - totalPenalty);

  return { rawScore, autonomyScore, blurPenalty, pastePenalty, breakdown };
};
```

---

## 6. Frontend Integration Plan

### 6.1 Install Supabase SDK

```bash
npm install @supabase/supabase-js
```

### 6.2 Supabase Client Setup

```javascript
// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### 6.3 Environment Variables

```bash
# .env.local
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_JUDGE0_API_KEY=your_rapidapi_key_here
```

### 6.4 Auth Integration (replacing simulated login)

```javascript
// Sign in with GitHub
await supabase.auth.signInWithOAuth({ provider: 'github' });

// Sign in with email
await supabase.auth.signInWithPassword({ email, password });

// Sign up
await supabase.auth.signUp({ email, password });

// Sign out
await supabase.auth.signOut();

// Get current user
const { data: { user } } = await supabase.auth.getUser();
```

### 6.5 Pages Requiring Updates

| Page | Change Required |
|---|---|
| `SignIn.jsx` | Replace `setTimeout` mock with real Supabase OAuth/email auth |
| `Onboarding.jsx` | On "Finalize Profile": `supabase.from('users').upsert(profile)` |
| `AssessmentEditor.jsx` | On Submit: create session → call Judge0 → write score to DB |
| `AnalyticsDashboard.jsx` | Replace `AppContext` mock data with `supabase.from('scores').select(...)` |
| `AppContext.jsx` | Add Supabase auth listener for `onAuthStateChange` |

---

## 7. End-to-End Flow (MVP)

```mermaid
sequenceDiagram
    actor User
    participant FE as React App
    participant SUPA as Supabase
    participant JUDGE as Judge0

    User->>FE: Click "Sign In with GitHub"
    FE->>SUPA: signInWithOAuth({ provider: 'github' })
    SUPA-->>FE: JWT token (stored in localStorage)
    SUPA->>SUPA: DB trigger creates users row

    User->>FE: Complete 3-step Onboarding
    FE->>SUPA: upsert users table with profile data
    SUPA-->>FE: OK

    User->>FE: Click "Begin Test"
    FE->>SUPA: INSERT into sessions (status: in_progress)
    SUPA-->>FE: { session_id }
    FE->>FE: Start telemetry tracking (existing useTelemetry hook)

    User->>FE: Writes code, tabs switch detected
    FE->>FE: blurCount++, pasteCount++ (AppContext)

    User->>FE: Click "Submit"
    FE->>JUDGE: POST /submissions (code + test_cases)
    JUDGE-->>FE: { passed, failed, breakdown }
    FE->>FE: Calculate autonomy_score from Judge0 result + telemetry
    FE->>SUPA: INSERT telemetry_events (bulk flush)
    FE->>SUPA: UPDATE sessions SET status=submitted, submitted_code=...
    FE->>SUPA: INSERT scores (raw_score, autonomy_score, penalties)
    SUPA-->>FE: Score ID

    FE->>User: Navigate to /dashboard (real data)

    User->>FE: Return next day, click "Sign In"
    FE->>SUPA: signInWithPassword(...)
    SUPA-->>FE: JWT
    FE->>SUPA: SELECT * FROM scores WHERE user_id = me
    SUPA-->>FE: Historical scores
    FE->>User: Dashboard shows real past results
```

---

## 8. Seeded Assessments (Launch with 3)

We need to manually insert at least 3 real challenges into the `assessments` table to launch.

```sql
INSERT INTO public.assessments (title, difficulty, challenge_type, instructions, starter_code, test_cases) VALUES
(
  'Fix the Async Race Condition',
  'medium',
  'debugging',
  'The following function fetches user data, but it has a race condition causing intermittent null values. Fix it without using any external libraries.',
  'async function fetchUserData(ids) {
  const results = [];
  for (const id of ids) {
    const data = await fetch(`/api/user/${id}`).then(r => r.json());
    results.push(data);
  }
  return results;
}',
  '[{"input": "1,2,3", "expected_output": "3 users"}]'
),
(
  'Implement a Rate Limiter',
  'hard',
  'recall',
  'Implement a token-bucket rate limiter class. It should allow N requests per window. No external libraries.',
  'class RateLimiter {
  constructor(limit, windowMs) {
    // implement
  }
  
  isAllowed(clientId) {
    // return true if allowed, false if rate limited
  }
}',
  '[{"input": "5 requests in 1s window", "expected_output": "true true true true true false"}]'
),
(
  'Reverse a Linked List',
  'easy',
  'recall',
  'Implement a function to reverse a singly linked list in-place. Return the new head.',
  'function reverseList(head) {
  // implement
}',
  '[{"input": "1->2->3->4->5", "expected_output": "5->4->3->2->1"}]'
);
```

---

## 9. Build Checklist (2 Weeks)

### Week 1: Foundation

- `[ ]` Create Supabase project (free tier)
- `[ ]` Enable GitHub + Google OAuth providers in Supabase Auth dashboard
- `[ ]` Run SQL setup scripts (tables + RLS + trigger)
- `[ ]` Seed 3 assessments into DB
- `[ ]` Add `supabase-js` to React project
- `[ ]` Create `src/lib/supabase.js` client
- `[ ]` Add `.env.local` with Supabase + Judge0 keys
- `[ ]` Update `SignIn.jsx` — real GitHub/Google OAuth + Email auth
- `[ ]` Update `AppContext.jsx` — add `onAuthStateChange` listener to track real user
- `[ ]` Update `Onboarding.jsx` — write profile to `users` table on "Finalize"
- `[ ]` Protect routes — redirect to `/signin` if no auth session

### Week 2: Evaluation & Results

- `[ ]` Get Judge0 API key (RapidAPI free tier — 50 submissions/day is fine for MVP)
- `[ ]` Update `evaluator.js` — replace mock with real Judge0 calls
- `[ ]` Update `AssessmentEditor.jsx`:
  - On "Begin Test": create `sessions` row
  - On "Submit": call Judge0 → calculate score → write `telemetry_events` + `scores` to Supabase
- `[ ]` Update `AnalyticsDashboard.jsx` — query real scores from Supabase
- `[ ]` Update `ShareableResults.jsx` — query real score by session ID
- `[ ]` End-to-end test: Sign up → Onboard → Take test → See real score → Return as returning user
- `[ ]` Deploy frontend to Vercel

---

## 10. What We're Deliberately NOT Building in MVP

| Skipped Feature | When to Add |
|---|---|
| Custom Fastify API server | Phase 2 (when Supabase limits hit) |
| BullMQ job queue | Phase 2 |
| Redis cache | Phase 2 |
| Firecracker sandbox | Phase 2 |
| B2B org/invite system | Phase 3 |
| Stripe billing | Phase 3 |
| Recovery Plan personalization | Phase 2 (show static plan for now) |
| Multi-language support | Phase 2 (Python) |
| Email notifications | Phase 2 |
| Admin dashboard | Phase 3 |

---

## 11. Risk Register

| Risk | Likelihood | Mitigation |
|---|---|---|
| Judge0 free tier (50 req/day) exhausted during testing | High | Use local Judge0 CE instance via Docker during dev |
| Supabase anon key exposed in client | Low | Anon key is safe by design + RLS policies ensure isolation |
| Score calculation done client-side (hackable) | Medium | Acceptable for MVP. Move server-side in Phase 2 with Edge Functions |
| User loses session mid-assessment | Medium | Telemetry flushes on Submit only — warn user not to refresh |

---

*Document Version: 1.0 MVP | Status: Ready to Execute | CodeMind Technical Architecture*
