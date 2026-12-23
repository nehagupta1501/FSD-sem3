# Jivaka

Jivaka is a family health vault for families in India. This version is a full-stack JavaScript project: a Next.js (React) frontend, an Express API and a MongoDB database. It runs on your own computer. Use fictional data only.

## Requirements

- Node.js 22 or newer
- MongoDB, either installed locally (MongoDB Community Server, running on port 27017) or a free MongoDB Atlas cluster

## Run the project

1. Open this folder in VS Code and open a terminal (Ctrl + `).
2. If you use MongoDB Atlas, copy `.env.example` to `.env` and replace the connection string. Local MongoDB needs no setup.
3. Start everything:

       npm start

4. Open http://127.0.0.1:3000. The first run installs packages and takes a few minutes.
5. Go to **Log in** and enter a fictional number such as `+919876543210`. The login code is printed in the terminal as `Local development code`.
6. Press `Ctrl+C` to stop.

## Features

- Phone and code login with sessions stored in MongoDB
- Encrypted vault (AES-256-GCM) for profile, allergies, medicines, conditions, insurance and accounts
- Printable health passport
- Care tools: hospital shortlist ranked by insurance cover, listed service, distance and ownership, plus a diagnostic test finder
- Follow-up reminders (add, complete, remove)
- Large text mode

## Structure

| Path | Purpose |
|---|---|
| `app/` | Next.js pages and components |
| `server/index.js` | Express API routes |
| `server/models.js` | Mongoose models |
| `server/seed.js` | Sample hospitals, loaded when the collection is empty |
| `run.js` | Starts the API and the website together |

## Notes

- Hospital data is sample data. Replace `server/seed.js` records with verified data before real use.
- `.env.localkey` is the vault encryption key. If it is lost, saved vaults cannot be read. Never commit `.env` or `.env.localkey`.
- Some older documents (`PROJECT_ARCHITECTURE.md`, `API_DOCUMENTATION.md`) still describe the earlier Python API.
