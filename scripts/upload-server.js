// This is a helper script to handle file uploads
// Run this with: node scripts/upload-server.js

const http = require('http');
const formidable = require('formidable');
const fs = require('fs');
const path = require('path');

const PORT = 3001;

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === '/api/upload-content' && req.method === 'POST') {
    const form = formidable({ multiples: false });

    form.parse(req, (err, fields, files) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Upload failed' }));
        return;
      }

      const file = files.file[0];
      const type = fields.type[0]; // 'blog' or 'portfolio'
      
      if (!file || !file.originalFilename.endsWith('.md')) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid file type' }));
        return;
      }

      const targetDir = path.join(__dirname, '..', 'content', `${type}s`);
      const targetPath = path.join(targetDir, file.originalFilename);

      // Copy file to content directory
      fs.copyFile(file.filepath, targetPath, (err) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to save file' }));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          filename: file.originalFilename,
          message: 'File uploaded successfully'
        }));
      });
    });
  } else if (req.url === '/api/delete-content' && req.method === 'DELETE') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const { slug, type } = JSON.parse(body);
      const targetDir = path.join(__dirname, '..', 'content', `${type}s`);
      const targetPath = path.join(targetDir, `${slug}.md`);

      fs.unlink(targetPath, (err) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Failed to delete file' }));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
      });
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Upload server running on http://localhost:${PORT}`);
  console.log('Use this to upload markdown files while developing locally');
});
