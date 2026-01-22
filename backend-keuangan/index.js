const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// koneksi database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'mykeuangan'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected...');
});

app.get('/transactions', (req, res) => {
  db.query('SELECT * FROM transactions ORDER BY id DESC', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post('/transactions', (req, res) => {
  const data = req.body;
  db.query('INSERT INTO transactions SET ?', data, (err) => {
    if (err) throw err;
    res.json({ message: 'Data berhasil ditambahkan' });
  });
});

app.put('/transactions/:id', (req, res) => {
  const { id } = req.params;
  db.query(
    'UPDATE transactions SET ? WHERE id=?',
    [req.body, id],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data berhasil diupdate' });
    }
  );
});

app.delete('/transactions/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM transactions WHERE id=?', id, (err) => {
    if (err) throw err;
    res.json({ message: 'Data berhasil dihapus' });
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

