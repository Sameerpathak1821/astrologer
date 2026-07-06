import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRY, ADMIN_PHONE } from '../config.js';
import * as store from './userStore.js';

const cleanPhone = p => (p || '').replace(/\D/g, '').slice(-10);

export async function signup({ name, phone, email, service, password }) {
  phone = cleanPhone(phone);
  if (!name || !name.trim()) throw badRequest('Name is required');
  if (phone.length !== 10) throw badRequest('A valid 10-digit phone number is required');
  if (!password || password.length < 4) throw badRequest('Password must be at least 4 characters');

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    name: name.trim(),
    phone,
    email: (email || '').trim(),
    service: service || 'General consultation',
    passwordHash,
    createdAt: new Date().toISOString()
  };
  await store.createUser(user);
  return issueToken(user);
}

export async function login({ phone, password }) {
  phone = cleanPhone(phone);
  const user = await store.findByPhone(phone);
  if (!user) throw unauthorized('No account found with this number');
  const ok = await bcrypt.compare(password || '', user.passwordHash);
  if (!ok) throw unauthorized('Incorrect password');
  return issueToken(user);
}

function issueToken(user) {
  const isAdmin = user.phone === ADMIN_PHONE;
  const token = jwt.sign({ phone: user.phone, name: user.name, isAdmin }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
  return { token, user: { name: user.name, phone: user.phone, isAdmin } };
}

function badRequest(msg) { const e = new Error(msg); e.status = 400; return e; }
function unauthorized(msg) { const e = new Error(msg); e.status = 401; return e; }
