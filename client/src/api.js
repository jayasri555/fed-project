const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export function api(role) {
  const headers = { 'Content-Type': 'application/json', 'X-Role': role };
  return {
    async listLessons() {
      const r = await fetch(`${BASE}/api/lessons`);
      return r.json();
    },
    async listProjects() {
      const r = await fetch(`${BASE}/api/projects`);
      return r.json();
    },
    async listResources() {
      const r = await fetch(`${BASE}/api/resources`);
      return r.json();
    },
    async listProgress(userName) {
      const r = await fetch(`${BASE}/api/progress?user=${encodeURIComponent(userName)}`);
      return r.json();
    },
    async addProgress(entry) {
      const r = await fetch(`${BASE}/api/progress`, { method: 'POST', headers, body: JSON.stringify(entry) });
      return r.json();
    },
    // Admin
    async createLesson(payload) {
      const r = await fetch(`${BASE}/api/lessons`, { method: 'POST', headers, body: JSON.stringify(payload) });
      return r.json();
    },
    async createProject(payload) {
      const r = await fetch(`${BASE}/api/projects`, { method: 'POST', headers, body: JSON.stringify(payload) });
      return r.json();
    },
    async createResource(payload) {
      const r = await fetch(`${BASE}/api/resources`, { method: 'POST', headers, body: JSON.stringify(payload) });
      return r.json();
    }
  };
}


