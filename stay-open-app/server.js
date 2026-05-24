const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (index.html)
app.use(express.static(path.join(__dirname, 'public')));

// MPP lookup proxy — keeps CORS issues away from the browser
app.get('/api/mpp', async (req, res) => {
  const postal = (req.query.postal || '').replace(/\s/g, '').toUpperCase();

  if (!postal) {
    return res.status(400).json({ error: 'No postal code provided' });
  }

  try {
    const url = `https://represent.opennorth.ca/postcodes/${postal}/?sets=provincial-electoral-districts`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Represent API error' });
    }

    const data = await response.json();
    const reps = data.representatives_centroid || [];
    const mpp = reps.find(r =>
      r.representative_set_name &&
      r.representative_set_name.toLowerCase().includes('ontario')
    );

    if (!mpp) {
      return res.status(404).json({ error: 'No Ontario MPP found for this postal code' });
    }

    return res.json({
      name: mpp.name,
      riding: mpp.district_name || '',
      email: mpp.email || '',
      party: mpp.party_name || '',
    });

  } catch (err) {
    console.error('MPP lookup error:', err);
    return res.status(500).json({ error: 'Server error: ' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Stay Open Stay Alive running on port ${PORT}`);
});
