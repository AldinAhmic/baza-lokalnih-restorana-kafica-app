# Lokalni Vodič: Restorani i Kafići
Sveobuhvatna platforma za pregled i recenzije ugostiteljskih objekata.

## Podjela odgovornosti po oblastima
### Dizajn Web Sistema (DWS)
- **Aldin:** Projektovanje baze podataka (`db.json`) i definisanje strukture API endpointa.
- **Lamija:** Razvoj klijentske strane u React-u, upravljanje stanjima aplikacije i integracija sa backendom.
- **Tajra:** UI/UX dizajn interfejsa, kreiranje interaktivnog prototipa i vizuelna organizacija informacija.
### Operativni Sistemi i Računarsko Upravljanje Okruženjem (OSiRuO)
- **Aldin:** Kontejnerizacija aplikacije (Docker), pisanje `docker-compose` konfiguracije i automatizacija deploymenta.
- **Lamija:** Optimizacija performansi frontend kontejnera i rad sa okruženjskim varijablama unutar Docker okruženja.
- **Tajra:** Upravljanje resursima dizajna unutar repozitorija i dokumentacija sistemskih zahtjeva za korisnički interfejs.
# Napomena: Uloge su formalno dodjijeljene, sva tri člana radila su na svakom dijelu projekta zajedno.
  
## Tehnička Dokumentacija

### Tech Stack
- **Frontend:** React 18.2, Vite 5.1, React Router 6.22, React Toastify, React Icons, CSS Modules + Global CSS 
- **Backend:** Node.js 18.x, JSON Server 0.17.4, db.json 
- **Kontejnerizacija:** Docker 24.x
- **Infrastruktura:** Docker Compose, GitHub Actions
- **Cloud:** Google Cloud Platform (GCP Cloud Run), Vercel/RailWay

### Arhitektura Sistema

       [ Korisnik ]
            │
      ( HTTP/HTTPS )
            │
    ┌───────▼───────┐
    │  Cloud Run    │ <─── CI/CD (GitHub Actions)
    │  (Docker)     │
    └───────┬───────┘
            │
    ┌───────┴───────┐
    │  Frontend     │ <───> [ JSON Server ]
    │  (React)      │       (db.json)
    └───────────────┘

### Dizajn Identitet
Paleta boja: #FAF7F2, #FFFFFF, #2C1810, #5C3317, #8B5E3C, #C9A96E, #4A3728, #9E8878, #E0CFC0 
Fontovi:  Cormorant Garamond,  Jost

### Korisničke uloge i Pristup
Gost: Pregled lokala, pretraga i filtriranje.
Korisnik: Pregled lokala, pretraga, filtriranje i rezervacija termina
Administrator: Upravljanje listom lokala i moderacija recenzija.
## GCP Setup Procedura

### Korištene komande

# 1. Prijava i postavljanje projekta
gcloud auth login
gcloud config set project silicon-cell-497612-c2

# 2. Omogućavanje API-ja
gcloud services enable artifactregistry.googleapis.com \
  run.googleapis.com cloudbuild.googleapis.com

# 3. Kreiranje Artifact Registry repozitorija
gcloud artifacts repositories create food-guide \
  --repository-format=docker \
  --location=europe-west1 \
  --description="Zenica Food Guide"

# 4. Autentifikacija Dockera
gcloud auth configure-docker europe-west1-docker.pkg.dev

# 5. Build i push Docker image-a
docker build -t europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/backend ./backend
docker push europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/backend

docker build -t europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/frontend ./frontend
docker push europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/frontend

# 6. Deploy na Cloud Run
gcloud run deploy backend \
  --image europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/backend \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated \
  --port 3001

gcloud run deploy frontend \
  --image europe-west1-docker.pkg.dev/silicon-cell-497612-c2/food-guide/frontend \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated \
  --port 8080

# 7. Dodavanje IAM pristupa članovima tima
gcloud projects add-iam-policy-binding silicon-cell-497612-c2 \
  --member="user:tajra.havel.25@size.ba" --role="roles/editor"

gcloud projects add-iam-policy-binding silicon-cell-497612-c2 \
  --member="user:lamija.kozo.25@size.ba" --role="roles/editor"
  
### Napomena o javnom pristupu
Tokom deploymenta naišli smo na organizacijsku IAM politiku 
(`constraints/run.managed.requireInvokerIam`) koja je nametnuta 
na nivou fakultetske organizacije i onemogućava postavljanje 
javnog pristupa (allUsers) na Cloud Run servisima. Uspjeli smo riješiti IAP konfiguracijom,
ali problem je što NGNIX na GCP frontendu nema Google credentials da pristupi GCP backendu koji 
je zaštićen IAM politikom. Može se riješiti Service Account ključem u ngnixu ali iam.disableServiceAccountKeyCreation
bolkira Service account ključeve.
Kao alternativa, frontend je deployан na **Vercel**, 
a backend na **Railway** koji su javno dostupni.

## Upute za lokalno pokretanje
### Prerequisites
Instaliran Docker i Docker Desktop.
### Klonirajte repozitorij
git clone https://github.com/AldinAhmic/baza-lokalnih-restorana-kafica-app.git
### Pozicionirajte se u folder
cd baza-lokalnih-restorana-kafica-app
### Pokrenite sistem
docker-compose up --build
### Aplikacija je dostupna na
http://localhost
## Produkcija (GCP)
### Platforma
Google Cloud Run

##Produkcija 
Produkcijski URL (GCP): https://frontend-405319558552.europe-west1.run.app/ ( PROBLEM SA FAKULTETSKIM MAILOM - IAM PRAVA PRISTUPA) 
Produkcijski URL (Vercel/Railway): https://baza-lokalnih-restorana-kafica-app.vercel.app/

##Snimci ekrana (Screenshots)
### LandingPage
![Landing Page](./screenshots/LandingPage.png)
### Prijava korisnika
![Prijava](./screenshots/Prijava.png)
### Admin panel
![AdminPanel](./screenshots/AdminPanel.png)
### Mobilni prikaz
![MobilniPrikaz](./screenshots/MobilniPrikaz.png)
### GCP Cloud Run konzola
![GCP](./screenshots/GCP.png)
### GCP Image
![GCP](./screenshots/GCPimage.png)
### GCP IAM
![GCP](./screenshots/GCPIAM.png)
### GCP IAP
![GCP](./screenshots/GCPIAP.png)
### VMComputeEngine 
![VM](./screenshots/VM.png)
### HealthCheck
![HealthCheck](./screenshots/HealthCheck.png)









