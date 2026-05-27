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
- **Cloud:** Google Cloud Platform (GCP Cloud Run)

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
Korisnik: Ostavljanje recenzija i ocjenjivanje lokala.
Administrator: Upravljanje listom lokala i moderacija recenzija.

## Upute za lokalno pokretanje
### Prerequisites
Instaliran Docker i Docker Desktop.
### Klonirajte repozitorij
git clone [URL_REPOZITORIJA]
### Pozicionirajte se u folder
cd [naziv-foldera]
### Pokrenite sistem
docker-compose up --build
### Aplikacija je dostupna na
http://localhost
## Produkcija (GCP)
Produkcijski URL: [Link će biti dostupan nakon deploymenta]
### Platforma
Google Cloud Run

##Produkcija (GCP)
Produkcijski URL: [Link će biti dostupan nakon deploymenta]
###Platforma: Google Cloud Run

##Snimci ekrana (Screenshots)
(Slijedi nakon implementacije faza:)
[ ] Landing page

[ ] Prijava korisnika

[ ] Admin panel

[ ] Mobilni prikaz

[ ] GCP Cloud Run konzola










