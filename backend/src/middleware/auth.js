// src/middleware/auth.js
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'password123';

module.exports = (req, res, next) => {
  // Get authorization header (try both 'authorization' and 'Authorization')
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  
  console.log('🔐 Auth Header:', authHeader); // DEBUG LOG
  
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    console.log('❌ No auth header or invalid format');
    res.setHeader('WWW-Authenticate', 'Basic realm="TaskManager"');
    return res.status(401).json({ 
      error: 'Unauthorized access. Please provide valid credentials.' 
    });
  }

  try {
    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
    const [username, password] = credentials.split(':');
    
    console.log('👤 Username:', username); // DEBUG LOG
    console.log('🔑 Password:', password); // DEBUG LOG

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      console.log('✅ Auth successful');
      return next();
    }

    console.log('❌ Invalid credentials');
    return res.status(401).json({ 
      error: 'Unauthorized access. Invalid credentials.' 
    });
  } catch (err) {
    console.error('❌ Auth error:', err);
    return res.status(401).json({ 
      error: 'Unauthorized access. Authentication failed.' 
    });
  }
};