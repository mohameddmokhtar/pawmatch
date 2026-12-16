# 🐾 PawMatch — Pet Adoption & Care Hub

**BINF 301 – Information & Communication Architecture | German International University (GIU)**
**Instructor:** Dr. Nourhan Hamdi

PawMatch is a multi-page web app that guides families in Egypt through adopting a pet: explore breeds with live photos, apply to adopt, book the first vet visit, and budget for the pet's monthly care.

## The problem
Pet adoption in Egypt happens through scattered social-media posts. There are no breed details, no structured application and no way to estimate the cost of care, so many adopted pets are returned. PawMatch puts the whole journey in one place.

## Target users
- Families and university students who want to adopt a pet
- Small rescue shelters that need clean, complete applications

## Team & features

| Member | Student ID | Feature | Files |
|---|---|---|---|
| Mohamed Mokhtar | 16008281 | Home page + **Breed Explorer** (live Dog CEO API) | `index.html`, `breeds.html`, `breeds.js` |
| Youssef Essam | 16001942 | **Adoption Application** (validated form) | `adopt.html`, `adopt.js` |
| Youssef Mohamed | 13005454 | **Vet Visit Booker** (book / list / cancel) | `vet.html`, `vet.js` |
| Youssef Yasser | — | **Care Cost Calculator** (monthly & yearly cost) | `cost.html`, `cost.js` |

`style.css` is shared by every page; each section is labelled with its owner.

## Live API
**Dog CEO API** — free, no API key.
- `GET https://dog.ceo/api/breeds/list/all` → all breed names (fills the search suggestions)
- `GET https://dog.ceo/api/breed/{breed}/images/random/{n}` → `n` random photos of that breed

## Tech stack
Pure **HTML5, CSS3 and vanilla JavaScript**. No frameworks or templates.

## Project structure
```
pawmatch/
├── index.html    Home (links to all features)
├── style.css     One shared, responsive stylesheet
├── breeds.html   Breed Explorer      ─┐
├── breeds.js                          │ Mohamed Mokhtar
├── adopt.html    Adoption Application ─┐
├── adopt.js                            │ Youssef Essam
├── vet.html      Vet Visit Booker     ─┐
├── vet.js                              │ Youssef Mohamed
├── cost.html     Care Cost Calculator ─┐
├── cost.js                             │ Youssef Yasser
└── README.md
```

## How to run
1. Clone or download the repository.
2. Open `index.html` in Google Chrome. No installation is needed.
3. The Breed Explorer needs an internet connection for the live API.

## Deliverables
- **PD1:** App idea, user stories & acceptance criteria, low-fidelity wireframes
- **PD2:** Clickable Figma prototype with a shared design system
- **PD3:** This multi-page website with a live API
