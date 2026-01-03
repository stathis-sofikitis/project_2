require('dotenv').config();
const express = require('express');
const { getComments } = require('./config/db');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', async (req, res) => {
  try {
    const comments = await getComments();
    let html = '<html><head><title>Comments</title></head><body><h1>Comments</h1><ul>';
    if (comments.length === 0) {
      html += '<li>No comments found</li>';
    } else {
      comments.forEach(comment => {
        const text = comment.text || comment.comment || 'No text';
        const name = comment.name || 'Anonymous';
        html += `<li><strong>${name}:</strong> ${text}</li>`;
      });
    }
    html += '</ul><p>test refresh lsdjhfshjfhsdfhsdiuhfiuhfiushdiusdhfuihfiusdhsfdiufhdiu </p></body></html>';
    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send('<html><body><h1>Error</h1><p>Failed to fetch comments</p></body></html>');
  }
});

app.get('/test', (req, res) => {
  res.send('<html><head><title>Test Page</title></head><body><h1>This is the test page</h1></body></html>');
});

module.exports = app;