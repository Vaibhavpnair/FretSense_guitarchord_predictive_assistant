from __future__ import annotations

import os
import tempfile
from typing import Any, Dict, List

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from audio_processor import analyze_audio
from capo_optimizer import find_best_capo
from chord_detector import detect_chords_over_time
from key_detector import detect_key_from_chroma
from strumming_detector import detect_onsets, infer_strumming_pattern

ALLOWED_EXTENSIONS = {".mp3", ".wav", ".flac"}

app = FastAPI(title="FretSense API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


LAST_ANALYSIS: Dict[str, Any] | None = None


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/upload")
async def upload(file: UploadFile = File(...)) -> Dict[str, Any]:
    global LAST_ANALYSIS

    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Unsupported file format. Use mp3, wav, or flac.")

    with tempfile.NamedTemporaryFile(delete=False, suffix=ext) as tmp:
        content = await file.read()
        tmp.write(content)
        tmp_path = tmp.name

    try:
        bundle = analyze_audio(tmp_path)

        chord_segments = detect_chords_over_time(
            chroma=bundle.chroma,
            beat_times=bundle.beat_times,
            sr=bundle.sr,
            duration=bundle.duration,
        )

        key_result = detect_key_from_chroma(bundle.chroma)

        timeline: List[Dict[str, Any]] = [
            {
                "start": round(seg.start, 3),
                "end": round(seg.end, 3),
                "chord": seg.chord,
                "confidence": round(seg.confidence, 3),
            }
            for seg in chord_segments
        ]

        chords_only = [entry["chord"] for entry in timeline]
        capo = find_best_capo(chords_only)
        onsets = detect_onsets(bundle.y_percussive, bundle.sr)
        strumming = infer_strumming_pattern(bundle.beat_times, onsets)

        strumming_pattern = strumming.get("pattern", [])
        strumming_pattern_text = " ".join(strumming_pattern) if isinstance(strumming_pattern, list) else str(strumming_pattern)
        strumming_notation = str(strumming.get("notation", ""))
        rhythmic_feel = str(strumming.get("rhythmic_feel", "Unknown"))

        LAST_ANALYSIS = {
            "key": key_result.key,
            "chords": chords_only,
            "capo": str(capo.get("capo_position", 0)),
            "strumming_pattern": strumming_pattern_text,
            # Optional diagnostic fields retained for UI/extended usage.
            "chord_timeline": timeline,
            "tempo_bpm": round(bundle.tempo, 2),
            "duration_seconds": round(bundle.duration, 3),
            "open_chords": capo.get("recommended_progression", []),
            "strumming_notation": strumming_notation,
            "rhythmic_feel": rhythmic_feel,
        }

        return {
            "message": "Upload and analysis completed successfully.",
            "analysis": LAST_ANALYSIS,
        }
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Analysis failed ({exc.__class__.__name__}): {exc}") from exc
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


@app.get("/analysis")
def get_analysis() -> Dict[str, Any]:
    if LAST_ANALYSIS is None:
        raise HTTPException(status_code=404, detail="No analysis available. Upload an audio file first.")

    return {
        "key": LAST_ANALYSIS.get("key", ""),
        "chords": LAST_ANALYSIS.get("chords", []),
        "capo": LAST_ANALYSIS.get("capo", ""),
        "strumming_pattern": LAST_ANALYSIS.get("strumming_pattern", ""),
    }
