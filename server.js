const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse form data (form submits as urlencoded by default)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve your existing site (index.html, assets/, css, js, images) as-is
app.use(express.static(path.join(__dirname)));

// Fixes "Cannot GET /login" — handles the login form submit
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt:', username);

  // TODO: replace with real check (DB, etc.) later
  if (username && password) {
    res.send('Login received for: ' + username + ' (backend is working)');
  } else {
    res.status(400).send('Username/password missing');
  }
});

// In case form still sends GET (no method set), avoid the same error
app.get('/login', (req, res) => {
  res.redirect('/');
});

// Fixes "Cannot GET /signup" — handles the signup form submit
app.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Signup attempt:', name, email);

  // TODO: replace with real save (DB, etc.) later
  if (name && email && password) {
    res.send('Account created for: ' + name + ' (backend is working)');
  } else {
    res.status(400).send('Name/email/password missing');
  }
});

app.get('/signup', (req, res) => {
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});