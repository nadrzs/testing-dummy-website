const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Load users database
const usersFilePath = path.join(__dirname, 'users.json');
let users = [];
try {
  const data = fs.readFileSync(usersFilePath, 'utf8');
  users = JSON.parse(data).users || [];
  console.log('Loaded', users.length, 'user(s) from database');
} catch (err) {
  console.log('Warning: Could not load users database', err.message);
  users = [];
}

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Set view engine to serve static HTML
app.set('view engine', 'html');
app.engine('html', (filepath, options, callback) => {
  const fs = require('fs');
  fs.readFile(filepath, 'utf8', callback);
});
app.set('views', path.join(__dirname, 'public'));

// Routes
// redirect root to login page
app.get('/', (req, res) => {
  res.redirect('/login');
});

// serve login page
app.get('/login', (req, res) => {
  res.render('login');
});

// serve register page
app.get('/register', (req, res) => {
  res.render('register');
});

// serve failed info login page
app.get('/failed-info-login', (req, res) => {
  res.render('failed-info-login');
});

// Handle login form submission (root)
app.post('/', (req, res) => {
  handleLogin(req, res);
});

// Accept POST to /login as well (form on login page calls this)
app.post('/login', (req, res) => {
  handleLogin(req, res);
});

// common login handler
function handleLogin(req, res) {
  const { username, password, remember } = req.body;
  
  console.log('Login attempt:');
  console.log('Email:', username);
  console.log('Password:', password);
  console.log('Remember me:', remember ? 'Yes' : 'No');
  
  // Validate against stored credentials
  const user = users.find(u => u.email === username && u.password === password);
  
  if (user) {
    res.json({
      status: 'success',
      message: 'Login successful! Welcome back.',
      user: {
        email: username,
        rememberMe: remember ? true : false
      }
    });
  } else {
    res.status(401).json({
      status: 'error',
      message: 'Invalid email or password. Please try again.'
    });
  }
}

// forgot password endpoints
app.get('/forgot-password', (req, res) => {
  res.render('forgot-password');
});

app.post('/forgot-password', (req, res) => {
  const { username } = req.body;
  console.log('Password reset requested for', username);
  // TODO: integrate email/reset workflow
  res.json({
    status: 'success',
    message: `If an account exists for ${username}, reset instructions have been sent.`
  });
});

// Handle Google login
app.post('/auth/google', (req, res) => {
  console.log('Google login initiated');
  res.json({
    status: 'success',
    message: 'Google authentication started'
  });
});

// Handle registration submissions (not implemented)
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  console.log('Registration attempt:', username);
  res.json({
    status: 'success',
    message: 'Registration endpoint hit, not yet wired to a database',
    user: { email: username }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Page not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});
