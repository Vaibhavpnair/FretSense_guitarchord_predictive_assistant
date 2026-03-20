# FretSense

FretSense is a full-stack AI-assisted guitar analysis app that accepts audio uploads and returns:

- chord progression timeline
- song key
- capo recommendation
- guitar-friendly open chord version
- strumming pattern estimate

## Tech Stack

### Backend
- Python
- FastAPI
- librosa
- PyTorch
- Essentia (optional, automatically used when installed)

### Frontend
- React
- Vite
- TailwindCSS

## Project Structure

```text
FretSense/
  backend/
    main.py
    audio_processor.py
    chord_detector.py
    key_detector.py
    capo_optimizer.py
    strumming_detector.py
    requirements.txt

  frontend/
    index.html
    package.json
    vite.config.js
    tailwind.config.js
    postcss.config.js
    src/
      main.jsx
      App.jsx
      Upload.jsx
      Results.jsx
      index.css

  models/
    chord_model.py

  README.md
```

## Backend Setup

1. Open a terminal in `FretSense/backend`.
2. Create and activate a virtual environment.

### Windows (PowerShell)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3. Install dependencies.

```powershell
pip install -r requirements.txt
```

4. Start the API.

```powershell
uvicorn main:app --reload --port 8000
```

The API will run at `http://127.0.0.1:8000`.

## Frontend Setup

1. Open another terminal in `FretSense/frontend`.
2. Install dependencies.

```powershell
npm install
```

3. Start development server.

```powershell
npm run dev
```

The frontend will run at `http://127.0.0.1:5173`.

## API Endpoint

### `POST /api/analyze`

Multipart form data:
- `file`: audio file (`.mp3`, `.wav`, `.flac`)

Response:

```json
{
  "song_key": { "name": "G Major", "confidence": 0.91 },
  "tempo_bpm": 96.2,
  "chord_timeline": [
    { "start": 0.0, "end": 2.4, "chord": "G", "confidence": 0.95 },
    { "start": 2.4, "end": 4.8, "chord": "D", "confidence": 0.88 }
  ],
  "guitar_version": {
    "capo": 2,
    "open_chords": ["G", "D", "Em", "C"],
    "alternatives": []
  },
  "strumming": {
    "pattern_text": "Down Down Up Up Down Up",
    "notation": "D D U U D U",
    "rhythmic_feel": "Straight"
  },
  "meta": { "duration_seconds": 128.4, "sample_rate": 22050 }
}
```

## Notes

- Current chord recognition uses a lightweight template + Viterbi approach for local runtime simplicity.
- `models/chord_model.py` contains a CRNN architecture for future training-based upgrades.
- If Essentia is installed and available, HPCP extraction automatically uses it.
