# Website

This folder contains a separate Next.js website for the backend. It presents the system as technical
infrastructure rather than domain-specific product logic.

## Requirements

- Node.js 20+
- npm

## Local Install

From the `website/` directory:

```bash
npm install
```

## Environment

Set the public backend base URL before starting the site:

```bash
export NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Or create a local `.env.local` file in `website/` with:

```bash
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

## Run Locally

```bash
npm run dev
```

Then open:

```bash
http://localhost:3000
```

## Build For Production

```bash
npm run build
npm run start
```
