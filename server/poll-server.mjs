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

  if (req.method === 'GET') {
    const cookies = parseCookies(req.headers.cookie);
    res.writeHead(200, { ...cors, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ...resultsFor(pollId), voted: Boolean(cookies[cookieName]) }));
    return;
  }

  if (req.method === 'POST') {
    const cookies = parseCookies(req.headers.cookie);
    if (cookies[cookieName]) {
      res.writeHead(409, { ...cors, 'Content-Type': 'application/json' }).end(JSON.stringify({ error: 'already voted', ...resultsFor(pollId) }));
      return;
    }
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
      for (const q of def.questions) {
        const chosen = answers[q.id];
        if (!chosen || !q.options.some((o) => o.key === chosen)) continue; // skip unanswered/invalid, don't reject the whole submission
        votes[pollId][q.id] = votes[pollId][q.id] || {};
        votes[pollId][q.id][chosen] = (votes[pollId][q.id][chosen] || 0) + 1;
      }
      saveVotes(votes);
      res.writeHead(200, {
        ...cors,
        'Content-Type': 'application/json',
        'Set-Cookie': `${cookieName}=1; Max-Age=31536000; Path=/; SameSite=Lax`,
      });
      res.end(JSON.stringify({ ...resultsFor(pollId), voted: true }));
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
