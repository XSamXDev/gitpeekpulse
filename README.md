# GitPeekPulse

GitPeekPulse is a Vite + React application that fetches a GitHub user profile, renders it as a clean profile card, and generates a short AI-written summary with Google Gemini. The card can also be exported as an image, making the app useful both as a profile viewer and a quick social card generator.

## What it does

- Looks up any public GitHub user by username.
- Displays a profile card with avatar, display name, followers, following, and location.
- Sends the fetched GitHub profile to Gemini and renders a short “About” summary.
- Lets you download the rendered profile card as a PNG.
- Shows a friendly error message when a username cannot be found.

## Tech stack

- React 19
- Vite
- Context API for app state
- react-hook-form for the username form
- Axios for GitHub API requests
- @google/genai for Gemini content generation
- html-to-image for card export
- Tailwind CSS v4 and DaisyUI for styling
- Vercel Analytics and Speed Insights for usage monitoring

## Live demo

- Live app: https://gitpeekpulse.vercel.app/

## Project structure

The codebase is intentionally small, but each folder has a clear job. The structure below shows how data moves from the form, through shared state, into the profile card and helper services.

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── App.css
├── components/
│   ├── Form.jsx
│   └── ProfileCard.jsx
├── context/
│   ├── Context.js
│   └── ContextProvider.jsx
├── pages/
│   └── HomePage.jsx
└── services/
    ├── api.js
    ├── gemini.js
    └── imageDownload.js
```

### Responsibility map

- [src/main.jsx](src/main.jsx) boots the React application.
- [src/App.jsx](src/App.jsx) assembles the page and wraps it in the context provider.
- [src/context/Context.js](src/context/Context.js) creates the shared app context.
- [src/context/ContextProvider.jsx](src/context/ContextProvider.jsx) stores GitHub user data and error state.
- [src/components/Form.jsx](src/components/Form.jsx) collects the GitHub username and triggers the fetch.
- [src/pages/HomePage.jsx](src/pages/HomePage.jsx) decides whether to show the profile card or an error message.
- [src/components/ProfileCard.jsx](src/components/ProfileCard.jsx) renders the profile details, calls Gemini, and exposes image export.
- [src/services/api.js](src/services/api.js) handles the GitHub API request.
- [src/services/gemini.js](src/services/gemini.js) generates the AI summary from the profile payload.
- [src/services/imageDownload.js](src/services/imageDownload.js) converts the rendered card into a PNG download.

### Runtime flow

```mermaid
flowchart TD
  A[User enters GitHub username] --> B[Form.jsx]
  B --> C[api.js fetches GitHub profile]
  C --> D[ContextProvider stores data]
  D --> E[HomePage.jsx shows ProfileCard]
  E --> F[ProfileCard.jsx calls gemini.js]
  F --> G[AI summary appears on the card]
  E --> H[imageDownload.js exports PNG]
```

## How the flow works

1. The user enters a GitHub username in the form.
2. The app calls `https://api.github.com/users/:username` through Axios.
3. If the user exists, the response is stored in shared context.
4. The profile card becomes visible once `data.url` is available.
5. The profile card component sends the profile data to Gemini and displays the generated summary.
6. The download button captures the profile card DOM element as a PNG and saves it locally.

## Local setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment variables

Create a `.env` file in the project root and add your Gemini API key:

```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Important: Vite only exposes variables that start with `VITE_`, so the prefix is required.

### 3. Start the development server

```bash
npm run dev
```

## Available scripts

- `npm run dev` starts the Vite dev server.
- `npm run build` creates a production build.
- `npm run preview` previews the production build locally.
- `npm run lint` runs ESLint across the project.

## UI and behavior notes

- The app uses Tailwind CSS and DaisyUI utility classes directly in the components.
- The profile card is only rendered after a successful GitHub response.
- Gemini summaries are requested automatically whenever a new profile is loaded.
- If Gemini fails, the app falls back to a static profile-style description so the UI still shows content.
- The download action depends on a valid DOM reference, so it only works after the card has rendered.

## Configuration details

- GitHub API calls are public and do not require a token for basic usage, but rate limits still apply.
- Gemini access depends on a valid API key and the configured model in [src/services/gemini.js](src/services/gemini.js).
- The current summary prompt asks Gemini for a concise, professional, 25-word response that starts with “About:”.

## Troubleshooting

- If the form submits but no card appears, check the username spelling and confirm the GitHub user is public.
- If the summary never loads, verify that `VITE_GEMINI_API_KEY` is set and the API key is valid.
- If image export fails, make sure the profile card is visible before clicking download.
- If the UI looks unstyled, confirm that Tailwind and DaisyUI are installed correctly and that the Vite build is running from this project root.

## Contributing

Issues, improvements, and pull requests are welcome. If you add new features, update this README so the setup and usage steps stay accurate.


## Author

Sameer Ahmad - [GitHub profile](https://github.com/XSamXDev)
