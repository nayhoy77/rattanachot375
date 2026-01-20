const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/demo', (req, res) => {
  res.json({
    git: { detail: 'Advanced Git Workflow' },
    docker: { detail: 'Advanced Docker Usage' }
  });
});

app.listen(3000, () => console.log('Server running'));
