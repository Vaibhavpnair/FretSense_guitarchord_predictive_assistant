from __future__ import annotations

from dataclasses import dataclass
from typing import Dict

import numpy as np

PITCHES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]


@dataclass
class KeyResult:
    key: str
    confidence: float


def _key_profiles() -> tuple[np.ndarray, np.ndarray]:
    # Krumhansl-Schmuckler key profiles.
    major_profile = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], dtype=np.float32)
    minor_profile = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17], dtype=np.float32)
    return major_profile, minor_profile


def _normalize(vec: np.ndarray) -> np.ndarray:
    return vec / (np.linalg.norm(vec) + 1e-8)


def detect_key(chromagram: np.ndarray) -> Dict[str, str]:
    """
    Detect musical key using Krumhansl-Schmuckler correlation matching.

    Args:
      chromagram: np.ndarray of shape [12, frames]

    Returns:
      dict like {"key": "G Major"}
    """
    if chromagram.ndim != 2 or chromagram.shape[0] != 12:
        raise ValueError("chromagram must have shape [12, frames]")

    major_profile, minor_profile = _key_profiles()

    chroma_mean = _normalize(np.mean(chromagram, axis=1))

    scores = []
    labels = []

    for i in range(12):
        maj = _normalize(np.roll(major_profile, i))
        minp = _normalize(np.roll(minor_profile, i))

        scores.append(float(np.dot(chroma_mean, maj)))
        labels.append(f"{PITCHES[i]} Major")
        scores.append(float(np.dot(chroma_mean, minp)))
        labels.append(f"{PITCHES[i]} Minor")

    scores_np = np.array(scores, dtype=np.float32)
    best_idx = int(np.argmax(scores_np))

    return {"key": labels[best_idx]}


def detect_key_from_chroma(chroma: np.ndarray) -> KeyResult:
    """
    Backward-compatible helper used by the existing API layer.
    """
    if chroma.ndim != 2 or chroma.shape[0] != 12:
        raise ValueError("chroma must have shape [12, frames]")

    major_profile, minor_profile = _key_profiles()
    chroma_mean = _normalize(np.mean(chroma, axis=1))

    scores = []
    labels = []

    for i in range(12):
        maj = _normalize(np.roll(major_profile, i))
        minp = _normalize(np.roll(minor_profile, i))

        scores.append(float(np.dot(chroma_mean, maj)))
        labels.append(f"{PITCHES[i]} Major")
        scores.append(float(np.dot(chroma_mean, minp)))
        labels.append(f"{PITCHES[i]} Minor")

    scores_np = np.array(scores, dtype=np.float32)
    best_idx = int(np.argmax(scores_np))

    probs = np.exp(scores_np - np.max(scores_np))
    probs = probs / (np.sum(probs) + 1e-8)

    return KeyResult(key=labels[best_idx], confidence=float(probs[best_idx]))
