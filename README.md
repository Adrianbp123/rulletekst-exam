# Rulletekst

## Om Rulletekst

Rulletekst er en nettside for en fiktiv filmklubb hvor besøkende kan lese artikler, filmanmeldelser og melde seg på filmkvelder. Prosjektet er utviklet som en eksamensoppgave med Next.js, TypeScript, CSS Modules og Payload CMS.

## Funksjonalitet

- Forside med innhold som kan endres og flyttes på gjennom Payload CMS.
- Oversikt over artikler med tilhørende detaljsider.
- Oversikt over filmanmeldelser med tilhørende detaljsider.
- Paginering av artikler og filmanmeldelser.
- Oversikt over kommende filmkvelder.
- Påmelding til filmkvelder med validering og kontroll av dobbeltpåmelding.
- Administrasjon av innhold, brukere og påmeldinger gjennom Payload CMS.
- Responsivt design utviklet mobile-first.

## Teknologier

- Next.js
- React
- TypeScript
- CSS Modules
- Payload CMS
- PostgreSQL
- Docker
- Zustand
- Lucide React

## Installasjon og kjøring

For å kjøre prosjektet må Node.js, npm og Docker være installert.

1. Pakk ut ZIP-filen og åpne prosjektmappen i terminalen.

2. Installer prosjektets avhengigheter:

   ```bash
   npm install
   ```

3. Opprett en `.env`-fil basert på `.env.example` i prosjektets rotmappe.

   Fyll inn miljøvariablene. Følgende verdier kan brukes:

   ```env
   PAYLOAD_SECRET=valgfri-lang-hemmelig-nokkel
   POSTGRES_USER=rulletekst
   POSTGRES_PASSWORD=rulletekst123
   POSTGRES_DB=rulletekstdb

   DATABASE_URL=postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5432/${POSTGRES_DB}
   ```

4. Sørg for at Docker kjører og start databasen:

```bash
docker compose up -d
```

5. Vent til databasen har startet og importer databaseeksporten:

```bash
   docker compose exec -T postgres sh -c 'pg_restore --exit-on-error --no-owner --no-privileges -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < database/backup.dump
```

Dette skal kun gjøres en gang i en tom database.

6. Start utviklingsserveren:

```bash
   npm run dev
```

7. Åpne `http://localhost:3000`i nettleseren.

## Payload CMS og database

Rulletekst bruker Payload CMS til å administrere innholdet på nettsiden.

Adminpanelet er tilgjengelig på `http://localhost:3000/admin`.

Prosjektet bruker PostgreSQL som database, som kjøres gjennom Docker.

Databaseeksporten ligger i `database/backup.dump` og inneholder eksisterende innhold, databasestruktur og migrasjonshistorikk.

Opplastede bilder ligger i `media/`-mappen.

## Kilder og hjelpemidler

Prosjektet tar utgangspunkt i denne startmalen:

- https://github.com/vegarcodes/payload-cms-docker-starter

- Kodeeksempler fra Goxtad Akademiet
- https://developer.mozilla.org
- https://nextjs.org/docs
- https://payloadcms.com/docs
- https://lucide.dev
- https://fonts.google.com

AI har blitt brukt som sparringspartner og til hjelp med feilsøking, kodeeksempler og forståelse av kode.

Tekstinnholdet i artikler, filmanmeldelser og filmkvelder er AI generert.
