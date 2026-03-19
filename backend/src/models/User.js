const { db } = require('../config/database');

class User {
    static async create(userData) {
        const { username, email, password, nickname, role = 'reader' } = userData;
        return new Promise((resolve, reject) => {
            const stmt = db.prepare(`
                INSERT INTO users (username, email, password, nickname, role)
                VALUES (?, ?, ?, ?, ?)
            `);
            stmt.run([username, email, password, nickname, role], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.lastID);
                }
            });
            stmt.finalize();
        });
    }

    static async findByEmail(email) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async findByUsername(username) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async findById(id) {
        return new Promise((resolve, reject) => {
            db.get('SELECT id, username, email, nickname, avatar, role, created_at FROM users WHERE id = ?', [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async updateProfile(id, userData) {
        const { nickname, avatar } = userData;
        return new Promise((resolve, reject) => {
            db.run(
                'UPDATE users SET nickname = ?, avatar = ? WHERE id = ?',
                [nickname, avatar, id],
                function(err) {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(this.changes);
                    }
                }
            );
        });
    }
}

module.exports = User;
