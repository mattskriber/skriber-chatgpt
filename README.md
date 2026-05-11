# Skriber ChatGPT Integration

Custom GPT + Actions for ChatGPT that lets providers generate structured medical notes using Skriber's template engine.

## Architecture

```
Provider → ChatGPT → Custom GPT Actions → Skriber API → Structured Note
                                                      ↓
                                              Provider's EHR (via existing integrations)
```

## Components

- **Custom GPT** — Configured in ChatGPT's GPT Builder with Actions pointing to our API
- **API Server** — Lightweight Express server exposing Actions endpoints
- **OpenAPI Schema** — Defines the actions ChatGPT can invoke
- **Auth** — API key based, maps to Skriber user accounts

## HIPAA Considerations

ChatGPT consumer tier is NOT HIPAA compliant. This integration:

1. Explicitly instructs providers NOT to include PHI (patient names, DOB, SSN, MRN)
2. Uses anonymized clinical descriptions only
3. Skriber's API is HIPAA compliant — PHI association happens on our side

See [HIPAA.md](./docs/HIPAA.md) for full analysis.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/dictate` | POST | Submit clinical dictation, get structured note |
| `/api/templates` | GET | List user's available templates |
| `/api/note/:id` | GET | Get note status/content |
| `/api/health` | GET | API health check |

## Project Structure

```
├── openapi.yaml          # OpenAPI 3.0 schema for GPT Actions
├── gpt-config/           # GPT Builder configuration
│   ├── instructions.md   # System prompt for the GPT
│   └── conversation-starters.md
├── src/
│   ├── index.ts          # Express server
│   ├── routes/
│   │   ├── dictate.ts    # Dictation → structured note
│   │   ├── templates.ts  # Template listing
│   │   └── notes.ts      # Note retrieval
│   ├── services/
│   │   ├── skriber-api.ts    # Client for Skriber backend
│   │   └── note-builder.ts   # Note structuring logic
│   ├── middleware/
│   │   ├── auth.ts       # API key validation
│   │   └── rate-limit.ts # Rate limiting
│   └── utils/
│       └── phi-scrub.ts  # PHI detection & scrubbing
├── docs/
│   ├── HIPAA.md
│   ├── DEPLOYMENT.md
│   └── GPT-BUILDER-GUIDE.md
└── tests/
```

## Deployment

Target: AWS Lambda + API Gateway (consistent with existing Skriber infra)

## Status

🚧 In development
