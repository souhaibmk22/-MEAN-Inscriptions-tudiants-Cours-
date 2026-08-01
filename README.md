# Exo 3 - MEAN Inscriptions

Application MEAN pour gerer:

- les etudiants (`nom`, `email`)
- les cours (`intitule`, `capacite`)
- les inscriptions (`etudiant`, `cours`, `date`)

L'application couvre les 4 demandes de l'exercice:

1. lister les etudiants avec leurs cours
2. lister les cours avec le nombre d'etudiants
3. lister les etudiants non inscrits
4. supprimer un etudiant avec toutes ses inscriptions

## Structure

- `backend/`: API Express + Mongoose
- `frontend/`: interface Angular
- `docker-compose.yml`: MongoDB + Mongo Express

## Demarrer MongoDB

```bash
cd "exo 3"
docker compose up -d
```

Mongo Express:

- URL: `http://localhost:8083`
- login: `admin`
- password: `admin123`

## Demarrer le backend

```bash
cd "exo 3/backend"
cp .env.example .env
npm install
npm run dev
```

API:

- `http://localhost:3003/api/health`
- `http://localhost:3003/api/dashboard/students-with-courses`

## Demarrer le frontend

```bash
cd "exo 3/frontend"
npm install
npm start
```

Interface:

- `http://localhost:4203`

## Donnees de demo

Le backend insere automatiquement quelques donnees de demonstration au premier demarrage si la base est vide.
