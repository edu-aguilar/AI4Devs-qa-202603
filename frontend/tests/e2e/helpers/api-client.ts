const API_BASE = 'http://localhost:3010';

export async function fetchPositions() {
  const res = await fetch(`${API_BASE}/positions`);
  if (!res.ok) throw new Error(`Failed to fetch positions: ${res.status}`);
  return res.json();
}

export async function fetchCandidatesByPosition(positionId: number) {
  const res = await fetch(`${API_BASE}/positions/${positionId}/candidates`);
  if (!res.ok) throw new Error(`Failed to fetch candidates: ${res.status}`);
  return res.json();
}

export async function fetchInterviewFlow(positionId: number) {
  const res = await fetch(`${API_BASE}/positions/${positionId}/interviewFlow`);
  if (!res.ok) throw new Error(`Failed to fetch interview flow: ${res.status}`);
  return res.json();
}

export async function createCandidate(candidateData: Record<string, unknown>) {
  const res = await fetch(`${API_BASE}/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(candidateData),
  });
  if (!res.ok) throw new Error(`Failed to create candidate: ${res.status}`);
  return res.json();
}

export async function waitForBackend(maxRetries = 30, interval = 2000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetch(`${API_BASE}/`);
      if (res.ok) return;
    } catch {
      // not ready yet
    }
    await new Promise(r => setTimeout(r, interval));
  }
  throw new Error('Backend did not become ready in time');
}
