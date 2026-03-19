const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// 数据库文件路径
const defaultDbPath = path.join(__dirname, '../../../database/database.sqlite');
const dbPath = process.env.DB_PATH || defaultDbPath;

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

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
    const schemaPath = path.join(__dirname, '../../../database/sqlite-schema.sql');

    const schema = fs.readFileSync(schemaPath, 'utf8');

    db.exec('PRAGMA foreign_keys = ON;', (pragmaError) => {
        if (pragmaError) {
            console.error('启用外键约束失败:', pragmaError.message);
        }
    });

    // 直接执行完整schema，避免按分号拆分时跳过带注释的SQL块
    db.exec(schema, (err) => {
        if (err) {
            console.error('执行数据库初始化脚本错误:', err.message);
        }
    });

    console.log('数据库初始化完成');
};

module.exports = { db, initDatabase };
