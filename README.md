## Getting Started

The project has been created using Angular 22.x.x.

Prerequisites
Node.js: Version 22 or 24 is required.

Install the project dependencies and start the application:

```bash
npm install
npm start
```

`npm start` runs two things at once:

- **the app** at http://localhost:4200
- **a small fake API** at http://localhost:3000/entries, powered by [json-server](https://github.com/typicode/json-server) with data in `mock/db.json`

To run the tests execute `npm test`.

## Decisions

## Why I built it this way

**A fake API instead of hard-coded data.**
I wanted the app to behave like it would with a real backend: loading, errors, searching and sorting all go through real HTTP requests. If a real API comes along, only the URL in `src/environments/` needs to change.

**Each type gets its own preview.**
A table full of file names isn't very useful for media, so every type shows what makes sense for it:

- an image shows a thumbnail
- a video shows its poster and plays right in the row
- a text shows its first few lines
- a file shows a badge like "PDF" and downloads on click

The same previews are used in the table and in the cards.

**Cards on mobile instead of a squeezed table.**
Five columns on a small screen are hard to read. Below 600px, the app switches to cards with the same information, so it stays readable with one hand.

**Search that doesn't fire on every keystroke.**
The search looks in the title and the owner. It waits until you've typed at least three letters and paused briefly, so the API isn't asked a new question on every key press. Search and sorting work together: changing one keeps the other.

**Simple state, no extra library.**
All the data lives in one small service built with Angular signals. For a single list, a library like NgRx would add a lot of code without much benefit.

**Clear feedback.**
While loading, you see a spinner. If something goes wrong, you get a message and a "Try again" button. And the app tells you the difference between "there are no entries yet" and "your search found nothing".

**Modern Angular.**
I used the current Angular style throughout: standalone components, signals, the new `@if`/`@for` syntax, and Angular Material for the UI parts.

## What I left out, and what I'd do next

- **Creating, deleting and editing.** The Viewer/Editor switch is already in the header, but "Editor" is disabled for now. Next, I'd let editors select entries, edit and delete them, with a confirmation dialog first. In a real app, the server would also have to check who's allowed to do that; hiding a button isn't security. 
- **Pagination.** With twelve entries, scrolling is enough. With real data, I'd load the entries page by page from the server.
- **More tests.** Right now there are only the basic "it starts" tests. Next, I'd test the data service, the previews and the search.
- **Dark mode.** The theme already supports it; it just needs a toggle.
- **Searching.**
Right now the app loads all entries at the start, but that's only because there are twelve of them. With real data, I'd never send everything to the
browser: thousands of entries mean a slow first load, a lot of data over the
network, and a page that gets sluggish. Instead, the server does the
filtering and only sends back what matches. The search is already built that way, so the next step would be to load the entries page by page too.
