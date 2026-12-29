# ToDo App

Applicazione web per gestire più liste di attività. I dati restano nel browser (`localStorage`): non servono registrazione né server.

**Demo:** <https://todo-app-davide-martinco.netlify.app>

![Una lista della spesa nell'app, con attività completate e da completare](docs/screenshot.png)

## Funzioni

- Più liste: creazione, rinomina ed eliminazione con conferma
- Attività: aggiunta, modifica, completamento ed eliminazione con conferma
- Contatore delle attività completate
- Ricerca, filtro per stato (tutte, in corso, fatte) e ordinamento per data o alfabetico
- Salvataggio automatico, con recupero dei dati validi se quelli salvati sono danneggiati
- Interfaccia adatta a mobile e utilizzabile da tastiera

## Stack

- Next.js 15.5 (App Router) e React 19.3
- TypeScript 5
- Tailwind CSS 3.4 e Heroicons 2
- Vitest 4 ed ESLint 9

## Avvio in locale

Serve Node.js 22 o successivo.

```bash
git clone https://github.com/davide017017/ToDo-App.git
cd ToDo-App
npm ci
npm run dev
```

L'app risponde su <http://localhost:3000>.

| Comando | Descrizione |
| --- | --- |
| `npm run dev` | Server di sviluppo |
| `npm run build` | Build di produzione |
| `npm start` | Avvio della build (richiede `npm run build`) |
| `npm run lint` | Controllo con ESLint |
| `npm run typecheck` | Controllo dei tipi |
| `npm test` | Test |

## Struttura

```text
app/
  components/   componenti dell'interfaccia
  styles/       stili globali
  utils/        stato, salvataggio, filtri e ordinamento
  layout.tsx    struttura della pagina e metadati
  page.tsx      pagina principale
public/         icone, manifest e anteprima social
tests/          test
```

## Licenza

[MIT](LICENSE)
