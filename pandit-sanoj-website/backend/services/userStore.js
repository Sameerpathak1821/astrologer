// File-backed user store. Swap this module for MongoDB/Postgres later
// without touching routes: the interface stays the same.
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'data', 'users.json');

async function readAll() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeAll(users) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

export async function findByPhone(phone) {
  const users = await readAll();
  return users.find(u => u.phone === phone) || null;
}

export async function createUser(user) {
  const users = await readAll();
  if (users.some(u => u.phone === user.phone)) {
    const err = new Error('Phone already registered');
    err.code = 'DUPLICATE';
    throw err;
  }
  users.push(user);
  await writeAll(users);
  return user;
}

export async function listUsers() {
  const users = await readAll();
  // Never expose password hashes
  return users
    .map(({ passwordHash, ...rest }) => rest)
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}
