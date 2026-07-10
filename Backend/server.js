const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'your_super_secret_key';
let db;


const delay = ms => new Promise(res => setTimeout(res, ms));

(async function connectWithRetry() {
  try {
    db = await mysql.createConnection({
      host: 'mysql',       
      user: 'root',        
      password: 'password',
      database: 'auth_db'  
    });

    console.log('Connected to MySQL Database.');

    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `);

   
    await db.query(`
      CREATE TABLE IF NOT EXISTS tokens (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        token VARCHAR(255) UNIQUE NOT NULL,
        expires_at DATETIME NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    console.log('MySQL Tables configured for Opaque Tokens.');
  } catch (err) {
    console.error('MySQL connection failed, retrying in 5 seconds...', err.message);
    await delay(5000); 
    return connectWithRetry(); 
  }
})();


app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await db.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword]);
    res.json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(400).json({ message: 'User not found.' });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const opaqueToken = crypto.randomBytes(32).toString('hex');

    const expiresInHours = 1;
    const expiresAt = new Date(Date.now() + expiresInHours * 60 * 60 * 1000);

    await db.query(
      'INSERT INTO tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
      [user.id, opaqueToken, expiresAt]
    );

    res.json({ token: opaqueToken, message: 'Login successful!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login.' });
  }
});
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const [rows] = await db.query(`
      SELECT tokens.token, tokens.expires_at, users.id, users.email 
      FROM tokens 
      JOIN users ON tokens.user_id = users.id 
      WHERE tokens.token = ?
    `, [token]);

    if (rows.length === 0) {
      return res.status(403).json({ message: 'Invalid session. Token not found in DB.' });
    }

    const tokenData = rows[0];

    const now = new Date();
    if (now > new Date(tokenData.expires_at)) {
      await db.query('DELETE FROM tokens WHERE token = ?', [token]);
      return res.status(403).json({ message: 'Token has expired.' });
    }

    req.user = { id: tokenData.id, email: tokenData.email };
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Authentication error.' });
  }
};

app.get('/api/protected', authenticateToken, (req, res) => {
  res.json({ message: `Secure data accessed! Hello User ID: ${req.user.id} (${req.user.email})` });
});

app.listen(5000, () => console.log('Server running on port 5000'));
