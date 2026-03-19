const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 数据库文件路径
const dbPath = path.join(__dirname, '../../../database/database.sqlite');

// 创建数据库连接
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('数据库连接失败:', err.message);
    } else {
        console.log('成功连接到SQLite数据库');
    }
});

// 初始化数据库表
const initDatabase = () => {
    const fs = require('fs');
    const schemaPath = path.join(__dirname, '../../../database/sqlite-schema.sql');

    const schema = fs.readFileSync(schemaPath, 'utf8');

    // 分割SQL语句并执行
    const statements = schema.split(';').filter(stmt => stmt.trim());

    statements.forEach(statement => {
        if (statement.trim() && !statement.trim().startsWith('--')) {
            db.exec(statement, (err) => {
                if (err) {
                    console.error('执行SQL错误:', err.message);
                }
            });
        }
    });

    console.log('数据库初始化完成');
};

module.exports = { db, initDatabase };