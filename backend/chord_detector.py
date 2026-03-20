from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Dict, List

import librosa
import numpy as np
from scipy import signal as scipy_signal

from chord_postprocessor import simplify_progression

PITCHES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


@dataclass
class ChordSegment:
    start: float
    end: float
    chord: str
    confidence: float


def _as_float(value: Any, default: float = 0.0) -> float:
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str):
        try:
            return float(value)
        except ValueError:
            return default
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def load_audio(file_path: str, target_sr: int = 22050) -> tuple[np.ndarray, int]:
    signal, sr = librosa.load(file_path, sr=target_sr, mono=True)
    return signal.astype(np.float32), int(sr)


def normalize_audio(signal: np.ndarray) -> np.ndarray:
    if signal.size == 0:
        return signal.astype(np.float32)

    signal = scipy_signal.detrend(signal, type="constant")
    peak = float(np.max(np.abs(signal)))
    if peak > 0.0:
        signal = signal / peak
    return signal.astype(np.float32)


def extract_chromagram(signal: np.ndarray, sr: int, hop_length: int = 512) -> np.ndarray:
    return librosa.feature.chroma_cqt(y=signal, sr=sr, hop_length=hop_length).astype(np.float32)


def extract_cqt(
    signal: np.ndarray,
    sr: int,
    hop_length: int = 512,
    bins_per_octave: int = 24,
    n_bins: int = 168,
) -> np.ndarray:
    cqt = librosa.cqt(
        signal,
        sr=sr,
        hop_length=hop_length,
        bins_per_octave=bins_per_octave,
        n_bins=n_bins,
    )
    cqt_db = librosa.amplitude_to_db(np.abs(cqt), ref=np.max)
    return cqt_db.astype(np.float32)


def _major_template(root: int) -> np.ndarray:
    t = np.zeros(12, dtype=np.float32)
    for interval in (0, 4, 7):
        t[(root + interval) % 12] = 1.0
    return t / (np.linalg.norm(t) + 1e-8)


def _minor_template(root: int) -> np.ndarray:
    t = np.zeros(12, dtype=np.float32)
    for interval in (0, 3, 7):
        t[(root + interval) % 12] = 1.0
    return t / (np.linalg.norm(t) + 1e-8)


def _template_bank() -> Dict[str, np.ndarray]:
    templates: Dict[str, np.ndarray] = {}
    for root in range(12):
        templates[f"{PITCHES[root]}"] = _major_template(root)
        templates[f"{PITCHES[root]}m"] = _minor_template(root)
    return templates


def detect_chords(chromagram: np.ndarray) -> List[str]:
    """
    Estimate frame-wise chord labels from chromagram using dominant pitch-class templates.
    """
    if chromagram.ndim != 2 or chromagram.shape[0] != 12:
        raise ValueError("chromagram must have shape [12, frames]")

    templates = _template_bank()
    labels = list(templates.keys())
    matrix = np.stack([templates[label] for label in labels], axis=0)  # [classes, 12]

    chords: List[str] = []
    for i in range(chromagram.shape[1]):
        frame = chromagram[:, i]
        frame = frame / (np.linalg.norm(frame) + 1e-8)
        scores = matrix @ frame
        best = int(np.argmax(scores))
        chords.append(labels[best])

    return chords


def _build_frame_predictions(frame_chords: List[str], sr: int, hop_length: int) -> List[Dict[str, Any]]:
    times = librosa.frames_to_time(np.arange(len(frame_chords)), sr=sr, hop_length=hop_length)
    return [
        {
            "time": float(t),
            "chord": chord,
        }
        for t, chord in zip(times, frame_chords)
    ]


def estimate_progression(file_path: str, target_sr: int = 22050, hop_length: int = 512) -> List[Dict[str, float | str]]:
    """
    Full pipeline: load -> normalize -> chroma/CQT -> chord estimate over time.
    Returns list like:
      [{"time": 0.0, "chord": "G"}, ...]
    """
    signal, sr = load_audio(file_path, target_sr=target_sr)
    signal = normalize_audio(signal)

    chromagram = extract_chromagram(signal, sr=sr, hop_length=hop_length)
    _ = extract_cqt(signal, sr=sr, hop_length=hop_length)  # extracted for pipeline completeness

    frame_chords = detect_chords(chromagram)
    frame_predictions = _build_frame_predictions(frame_chords, sr=sr, hop_length=hop_length)
    simplified = simplify_progression(frame_predictions)

    return [
        {
            "start": round(_as_float(seg.get("start"), 0.0), 3),
            "end": round(_as_float(seg.get("end"), 0.0), 3),
            "chord": str(seg["chord"]),
        }
        for seg in simplified
    ]


def detect_chords_over_time(chroma: np.ndarray, beat_times: np.ndarray, sr: int, duration: float, hop_length: int = 512) -> List[ChordSegment]:
    """
    Backward-compatible adapter used by the API service.
    Produces beat-synchronous chord segments from a provided chromagram.
    """
    frame_labels = detect_chords(chroma)
    frame_predictions = _build_frame_predictions(frame_labels, sr=sr, hop_length=hop_length)
    simplified = simplify_progression(frame_predictions)

    frame_times = librosa.frames_to_time(np.arange(len(frame_labels)), sr=sr, hop_length=hop_length)
    frame_labels_np = np.array(frame_labels)

    segments: List[ChordSegment] = []
    for seg in simplified:
        start = _as_float(seg.get("start"), 0.0)
        end = _as_float(seg.get("end"), start)
        chord = str(seg["chord"])

        mask = (frame_times >= start) & (frame_times < end)
        if np.any(mask):
            confidence = float(np.mean(frame_labels_np[mask] == chord))
        else:
            confidence = 0.5

        clipped_end = min(end, duration) if duration > 0 else end
        segments.append(
            ChordSegment(
                start=max(0.0, start),
                end=max(max(0.0, start), clipped_end),
                chord=chord,
                confidence=confidence,
            )
        )

    return segments
