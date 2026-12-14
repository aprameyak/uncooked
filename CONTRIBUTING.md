# Contributing

## Setup

Use Node.js 22.13 or newer.

```bash
git clone https://github.com/aprameyak/Uncooked.git
cd Uncooked
npm ci
npm start
```

`npm run web` starts the web version. For a phone or simulator, use the options Expo prints.

Install the coach backend separately:

```bash
npm ci --prefix backend
```

Create `backend/.env.local` with a Gemini key from Google AI Studio:

```dotenv
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend from the repository root:

```bash
node --env-file=backend/.env.local backend/index.js
```

The coach calls `http://localhost:3001/coach`. Keep the API key in the backend env file and out of commits.

## Pull requests

Open a pull request against `main`. Keep the change focused, and run `npm run lint` before submitting.

Match the existing TypeScript and JavaScript style in the files you edit.
