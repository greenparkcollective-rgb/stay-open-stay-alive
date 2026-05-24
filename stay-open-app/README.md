# Stay Open, Stay Alive — Rally Action Tool

A web app for the Stay Open, Stay Alive rally. Attendees scan a QR code, fill in their name, email, and postal code, and the app generates a personalized letter to their Ontario MPP defending Supervised Consumption Sites.

## How it works

- Express server serves the frontend and proxies MPP lookups to the [Represent API](https://represent.opennorth.ca)
- Submissions are logged to a Google Sheet via Google Apps Script
- Deployed on Digital Ocean App Platform

## Setup

1. Install dependencies: `npm install`
2. Run locally: `npm start`
3. Visit `http://localhost:3000`
