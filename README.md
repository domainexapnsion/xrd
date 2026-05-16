# ButWhyGuy - AI Medical Flashcard Generator 🧠⚡

ButWhyGuy is a high-performance, first-principles medical education tool. It transforms complex medical topics and long-form PDF textbooks into active-recall flashcards, complete with mechanistic etymologies and AI-generated visual anchors.

## ✨ Key Features

- **Automated Generation:** Input a topic or upload a PDF to generate a full deck of medical flashcards in seconds.
- **First-Principles Learning:** Every card includes:
  - **Etymology:** Deep linguistic roots of medical terms.
  - **Mechanism:** How the process actually works, not just "what" it is.
  - **Clinical Anchor:** Real-world medical application.
- **Visual Anchors:** Automatically generates DALL-E 3 visual metaphors to help concepts "stick."
- **Viva Room:** An AI-powered oral exam simulator to practice explaining concepts out loud.
- **Offline-First:** All your decks and settings are stored locally in your browser using IndexedDB.
- **Universal AI Engine:** Supports OpenAI, Anthropic, DeepSeek, Groq, Ollama (Local), and OpenRouter.

## 🚀 Getting Started

### 1. Installation
Clone the repository and install the dependencies:

```bash
git clone https://github.com/yourusername/butwhyguy.git
cd butwhyguy/xrd
npm install
```

### 2. Launch the App
Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Configure the AI Engine
Before you can generate cards, you need to set up your AI provider:
1. Click the **"Engine"** button in the top navigation bar.
2. Select your provider (e.g., OpenAI, Groq, or Ollama).
3. Enter your **API Key** (keys are kept secure via a server-side proxy).
4. Save the configuration.

## 🛠 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Storage:** [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) (via `idb`)
- **PDF Processing:** [PDF.js](https://mozilla.github.io/pdf.js/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🧪 Testing the Product

To verify the functionality of the app, follow these manual test cases:

### Case 1: Topic-Based Generation
1. Navigate to **"New Deck"**.
2. Enter a topic like `"Action Potential in Cardiac Myocytes"`.
3. Click **"Generate Deck"**.
4. Verify that cards are generated with detailed mechanisms, etymologies, and visual prompts.

### Case 2: PDF Upload
1. Navigate to **"New Deck"**.
2. Click the **"Upload PDF"** area and select a medical PDF.
3. Wait for text extraction (progress bar will appear).
4. Click **"Generate Deck"** once the text is ready.
5. Verify the cards accurately reflect the PDF content.

### Case 3: Viva Room Simulation
1. From the Dashboard, select a deck and click the **"Viva Room"** button (microphone icon).
2. Click **"Start Viva Session"**.
3. Answer the AI's questions using the microphone or text.
4. Verify the AI provides feedback on your understanding of the mechanisms.

## 🛡 Security & Privacy
- **API Keys:** Your keys are stored only in your local browser's IndexedDB.
- **Data:** All flashcard data remains on your device.
- **Proxy:** Requests to AI providers are routed through a secure local API route (`/api/ai`) to prevent leaking keys in client-side headers.

---
*Built for medical students who refuse to just memorize.*
