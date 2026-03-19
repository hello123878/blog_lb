const { db } = require('../config/database');

class Article {
    static async create(articleData) {
        const { title, content, summary, cover_image, author_id, category_id, status, is_featured = false } = articleData;
        return new Promise((resolve, reject) => {
            const stmt = db.prepare(`
                INSERT INTO articles (title, content, summary, cover_image, author_id, category_id, status, is_featured)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `);
            stmt.run([title, content, summary, cover_image, author_id, category_id, status, is_featured ? 1 : 0], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.lastID);
                }
            });
            stmt.finalize();
        });
    }

    static async findAll(limit = 10, offset = 0, status = 'published') {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT a.*, u.username, u.nickname, c.name as category_name
                FROM articles a
                JOIN users u ON a.author_id = u.id
                LEFT JOIN categories c ON a.category_id = c.id
                WHERE a.status = ?
                ORDER BY a.created_at DESC
                LIMIT ? OFFSET ?
            `;
            db.all(query, [status, limit, offset], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async findById(id) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT a.*, u.username, u.nickname, c.name as category_name
                FROM articles a
                JOIN users u ON a.author_id = u.id
                LEFT JOIN categories c ON a.category_id = c.id
                WHERE a.id = ?
            `;
            db.get(query, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async updateViews(id) {
        return new Promise((resolve, reject) => {
            db.run(
                'UPDATE articles SET view_count = view_count + 1 WHERE id = ?',
                [id],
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

    static async update(id, articleData) {
        const { title, content, summary, cover_image, category_id, status, is_featured = false } = articleData;
        return new Promise((resolve, reject) => {
            db.run(
                `UPDATE articles
                 SET title = ?, content = ?, summary = ?, cover_image = ?,
                     category_id = ?, status = ?, is_featured = ?, updated_at = CURRENT_TIMESTAMP
                 WHERE id = ?`,
                [title, content, summary, cover_image, category_id, status, is_featured ? 1 : 0, id],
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

    static async delete(id) {
        return new Promise((resolve, reject) => {
            db.run('DELETE FROM articles WHERE id = ?', [id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve(this.changes);
                }
            });
        });
    }

    static async getByCategory(categoryId, limit = 10, offset = 0) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT a.*, u.username, u.nickname, c.name as category_name
                FROM articles a
                JOIN users u ON a.author_id = u.id
                JOIN categories c ON a.category_id = c.id
                WHERE a.category_id = ? AND a.status = 'published'
                ORDER BY a.created_at DESC
                LIMIT ? OFFSET ?
            `;
            db.all(query, [categoryId, limit, offset], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async search(keyword, limit = 10, offset = 0) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT a.*, u.username, u.nickname, c.name as category_name
                FROM articles a
                JOIN users u ON a.author_id = u.id
                LEFT JOIN categories c ON a.category_id = c.id
                WHERE a.status = 'published'
                AND (a.title LIKE ? OR a.content LIKE ? OR a.summary LIKE ?)
                ORDER BY a.created_at DESC
                LIMIT ? OFFSET ?
            `;
            const searchTerm = `%${keyword}%`;
            db.all(query, [searchTerm, searchTerm, searchTerm, limit, offset], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async findByAuthor(authorId) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT a.*, u.username, u.nickname, c.name as category_name
                FROM articles a
                JOIN users u ON a.author_id = u.id
                LEFT JOIN categories c ON a.category_id = c.id
                WHERE a.author_id = ?
                ORDER BY a.created_at DESC
            `;
            db.all(query, [authorId], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }
}

module.exports = Article;
