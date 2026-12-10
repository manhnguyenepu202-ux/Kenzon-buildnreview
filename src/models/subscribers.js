import { all, get, run, now } from '../db/index.js';

// The first character must be a letter or digit, so an exported CSV cannot start a spreadsheet formula.
const EMAIL = /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/;

export const cleanEmail = (value) => {
  const email = String(value || '').trim().toLowerCase();
  return email.length <= 190 && EMAIL.test(email) ? email : null;
};

export async function addSubscriber(email, source) {
  if (await get('SELECT email FROM subscribers WHERE email = ?', [email])) return;
  try {
    await run('INSERT INTO subscribers (email, source, created_at) VALUES (?, ?, ?)', [email, source, now()]);
  } catch (err) {
    // Two submits at the same moment: fine if the address is now stored.
    if (!(await get('SELECT email FROM subscribers WHERE email = ?', [email]))) throw err;
  }
}

export const listSubscribers = () => all('SELECT email, source, created_at FROM subscribers ORDER BY id');
