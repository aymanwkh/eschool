import sqlite3 from 'sqlite3';
import bcrypt from 'bcrypt';
import path from 'path';

const dbPath = path.resolve(__dirname, '../../database.sqlite');
export const db = new sqlite3.Database(dbPath);

export const initDatabase = (): void => {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
      )
    `);

    const defaultHash = bcrypt.hashSync('password123', 10);
    db.run(
      `INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)`,
      ['admin', defaultHash]
    );
  });
};
