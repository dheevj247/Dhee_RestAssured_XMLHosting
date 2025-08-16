// const express = require('express');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const PORT = 3000;

// app.get('/travel', (req, res) => {
//   const xmlPath = path.join(__dirname, 'travel.xml');
//   fs.readFile(xmlPath, 'utf8', (err, data) => {
//     if (err) {
//       return res.status(500).send('Error reading XML file');
//     }
//     res.set('Content-Type', 'application/xml');
//     res.send(data);
//   });
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server is running at http://localhost:${PORT}/travel`);
// });

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/travel', (req, res) => {
  let page = req.query.page || '1';  // Default page = 1
  if (!['1', '2', '3'].includes(page)) {
    page = '1';  // fallback to 1 if invalid page requested
  }

  const xmlFile = path.join(__dirname, `page${page}.xml`);
  fs.readFile(xmlFile, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading XML file');
      return;
    }
    res.set('Content-Type', 'application/xml');
    res.send(data);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/travel`);
});

