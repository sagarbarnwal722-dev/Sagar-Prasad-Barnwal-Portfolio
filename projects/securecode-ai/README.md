# SecureCode AI

SecureCode AI is an agentic coding hackathon project for reviewing uploaded source archives and public GitHub repositories for common security risks. It combines a modular static-analysis engine with an AI-agent boundary that can later use the OpenAI Responses API to explain findings and propose safer implementations.

## Features

- ZIP upload and public GitHub repository scanning
- Rules for SQL injection, XSS, command injection, embedded secrets, weak cryptography, unsafe dynamic execution, dangerous subprocesses, path traversal, weak randomness, and missing input validation
- Severity-ranked findings with filename, line number, explanation, and recommendation
- Asynchronous scan progress and SQLite scan history
- Markdown, JSON, and PDF reports with executive summary and remediation guidance
- Provider-agnostic AI agent interface with a safe local fallback

## Architecture

```text
React + TypeScript UI
        │ REST / polling
FastAPI routers → scan services → modular scanner rules
        │                │
     SQLite history    AI-agent adapter
        │                │
        └── reports / future OpenAI Responses API
```

## Installation

Prerequisites: Python 3.11+ and Git (needed for GitHub scans).

```bash
cd backend
python -m venv .venv
.venv\\Scripts\\activate     # Windows PowerShell
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

Open [http://localhost:8000/docs](http://localhost:8000/docs) to use the interactive API. The API accepts a ZIP archive at `POST /upload`, then queues it with `POST /analyze`.

## Screenshots

_Dashboard and scan-result UI screenshots will be added once the frontend is implemented._

## Folder Structure

```text
securecode-ai/
├── backend/
│   └── app/
│       ├── agent/       # AI provider boundary and local fallback
│       ├── core/        # settings
│       ├── routers/     # HTTP controllers
│       ├── scanner/     # independent detection rules and engine
│       └── services/    # upload, git, scans, reports
├── frontend/            # reserved for React + TypeScript + Tailwind UI
├── docs/
├── reports/             # generated reports at runtime
└── README.md
```

## API Documentation

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/upload` | Safely extract a ZIP source archive and return `upload_id` |
| `POST` | `/analyze` | Queue analysis for an uploaded archive |
| `POST` | `/github` | Clone and queue analysis for a public GitHub URL |
| `GET` | `/results/{scan_id}` | Read progress, score, and findings |
| `GET` | `/history` | Read persisted scan history |
| `GET` | `/report/{scan_id}?format=pdf|markdown|json` | Download a professional report |

All finding objects return `severity`, `title`, `description`, `filename`, `line`, `explanation`, and `recommendation`, with optional AI analysis.

## Future Scope

- React dashboard using Tailwind, Framer Motion, and Recharts
- AST and data-flow rules to complement regex detection
- OpenAI Responses API implementation of the `AIAgent` adapter
- Authentication, role-based workspaces, GitHub App integration, and CI checks
- Queue workers and object storage for large repository deployments

## License

MIT. See [LICENSE](LICENSE).

## Contributors

Built for the SecureCode AI hackathon project. Contributions are welcome via issues and pull requests.
