# Next.js + Supabase Starter

Ein vollständig konfiguriertes Next.js-Projekt mit Supabase Backend-Integration.

## Features

- Next.js 15 mit App Router
- TypeScript
- Tailwind CSS
- Supabase Client konfiguriert
- Server- und Client-seitige Supabase-Integration

## Setup

### 1. Supabase-Projekt erstellen

1. Besuche [supabase.com](https://supabase.com) und erstelle ein kostenloses Konto
2. Erstelle ein neues Projekt
3. Warte, bis das Projekt vollständig eingerichtet ist

### 2. Umgebungsvariablen konfigurieren

1. Gehe zu deinem Supabase-Projekt
2. Navigiere zu Settings → API
3. Kopiere die Project URL und den anon/public API Key
4. Öffne `.env.local` und füge deine Werte ein:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dein-projekt.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=dein-anon-key
```

### 3. Entwicklungsserver starten

```bash
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000) im Browser.

## Supabase nutzen

### Server-Komponenten (empfohlen)

```typescript
import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function Page() {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('deine_tabelle')
    .select('*')

  return <div>{/* Deine UI */}</div>
}
```

### Client-Komponenten

```typescript
'use client'

import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function ClientComponent() {
  const [data, setData] = useState(null)

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase
        .from('deine_tabelle')
        .select('*')
      setData(data)
    }
    fetchData()
  }, [])

  return <div>{/* Deine UI */}</div>
}
```

## Projektstruktur

```
my-supabase-app/
├── app/
│   ├── page.tsx          # Hauptseite mit Supabase-Integration
│   └── layout.tsx        # Root Layout
├── lib/
│   ├── supabase.ts       # Client-seitiger Supabase Client
│   └── supabase-server.ts # Server-seitiger Supabase Client
├── .env.local            # Umgebungsvariablen (nicht committen!)
└── .env.example          # Beispiel für Umgebungsvariablen
```

## Nächste Schritte

1. Erstelle Tabellen in deiner Supabase-Datenbank über das Dashboard
2. Aktiviere Row Level Security (RLS) für deine Tabellen
3. Implementiere Authentication (optional):
   ```bash
   npm install @supabase/auth-helpers-nextjs
   ```

## Dokumentation

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Supabase + Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
