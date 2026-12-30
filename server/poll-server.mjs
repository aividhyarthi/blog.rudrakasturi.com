// Tiny first-party reader-poll backend. No dependencies, no database — just a JSON
// file of vote counts. Runs alongside nginx inside the same container (see
// docker-start.sh and the /api/ proxy in nginx.conf.template).
//
// Persistence: votes are written to VOTES_FILE, which should point at a Railway
// Volume (e.g. /data/poll-votes.json) so counts survive the frequent redeploys this
// site does (every scheduled post publish triggers one). Without a volume mounted,
// this still works, it just resets on each deploy — ask Rudra to add a Railway
// Volume with mount path /data if that matters.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.POLL_PORT || 8081;
const VOTES_FILE = process.env.VOTES_FILE || '/data/poll-votes.json';
const polls = JSON.parse(fs.readFileSync(path.join(__dirname, 'polls.json'), 'utf8'));

function loadVotes() {
  try {
    return JSON.parse(fs.readFileSync(VOTES_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function saveVotes(votes) {
  try {
    fs.mkdirSync(path.dirname(VOTES_FILE), { recursive: true });
    fs.writeFileSync(VOTES_FILE, JSON.stringify(votes));
  } catch (err) {
    console.error('poll-server: could not persist votes:', err.message);
  }
}

let votes = loadVotes(); // { [pollId]: { [questionId]: { [optionKey]: count } } }

function resultsFor(pollId) {
  const def = polls[pollId];
  if (!def) return null;
  const pollVotes = votes[pollId] || {};
  return {
    title: def.title,
    note: def.note,
    questions: def.questions.map((q) => {
      const counts = pollVotes[q.id] || {};
      const options = q.options.map((o) => ({ ...o, count: counts[o.key] || 0 }));
      const total = options.reduce((sum, o) => sum + o.count, 0);
      return { id: q.id, text: q.text, total, options };
    }),
  };
}

function parseCookies(header) {
  const out = {};
  (header || '').split(';').forEach((p) => {
    const i = p.indexOf('=');
    if (i > -1) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim());
  });
  return out;
}

// The cookie lists the questions this reader has answered ("q1.q2"). The older value "1" means all of them.
function answeredBy(def, value) {
  if (value === '1') return def.questions.map((q) => q.id);
  return (value || '').split('.').filter(Boolean);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://internal');
  const parts = url.pathname.split('/').filter(Boolean); // ['api', 'poll', ':pollId']
  const cors = { 'Access-Control-Allow-Origin': '*' };

  if (parts[0] !== 'api' || parts[1] !== 'poll' || !parts[2]) {
    res.writeHead(404, cors).end('not found');
    return;
  }
  const pollId = parts[2];
  const def = polls[pollId];
  if (!def) {
    res.writeHead(404, cors).end('unknown poll');
    return;
  }
  const cookieName = `voted_${pollId}`;

  const done = answeredBy(def, parseCookies(req.headers.cookie)[cookieName]);
  const reply = (status, answered, headers = {}) => {
    res.writeHead(status, { ...cors, 'Content-Type': 'application/json', ...headers });
    res.end(JSON.stringify({ ...resultsFor(pollId), answered, voted: def.questions.every((q) => answered.includes(q.id)) }));
  };

  if (req.method === 'GET') {
    reply(200, done);
    return;
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; if (body.length > 10_000) req.destroy(); });
    req.on('end', () => {
      let answers;
      try { answers = JSON.parse(body).answers; } catch { answers = null; }
      if (!answers || typeof answers !== 'object') {
        res.writeHead(400, cors).end('bad request');
        return;
      }
      votes[pollId] = votes[pollId] || {};
      const fresh = def.questions.filter((q) => !done.includes(q.id) && q.options.some((o) => o.key === answers[q.id]));
      if (!fresh.length) {
        reply(409, done);
        return;
      }
      for (const q of fresh) {
        votes[pollId][q.id] = votes[pollId][q.id] || {};
        votes[pollId][q.id][answers[q.id]] = (votes[pollId][q.id][answers[q.id]] || 0) + 1;
      }
      saveVotes(votes);
      const answered = [...done, ...fresh.map((q) => q.id)];
      reply(200, answered, { 'Set-Cookie': `${cookieName}=${answered.join('.')}; Max-Age=31536000; Path=/; SameSite=Lax` });
    });
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, { ...cors, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' }).end();
    return;
  }

  res.writeHead(405, cors).end('method not allowed');
});

server.listen(PORT, '127.0.0.1', () => console.log(`poll-server listening on 127.0.0.1:${PORT}`));
