/* eslint-disable no-console */
'use strict';

const http = require('http');

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(`http://localhost${req.url}`);
    const parts = url.pathname.split('/').filter(Boolean);
    const query = Object.fromEntries(url.searchParams);

    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ parts, query }));
  });
}

module.exports = {
  createServer,
};
