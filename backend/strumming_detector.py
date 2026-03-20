from __future__ import annotations

from typing import Dict, List, Tuple

import librosa
import numpy as np


def load_audio(file_path: str, target_sr: int = 22050) -> Tuple[np.ndarray, int]:
    signal, sr = librosa.load(file_path, sr=target_sr, mono=True)
    return signal.astype(np.float32), int(sr)


def detect_tempo(signal: np.ndarray, sr: int, hop_length: int = 512) -> float:
    onset_env = librosa.onset.onset_strength(y=signal, sr=sr, hop_length=hop_length)
    tempo, _ = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop_length)
    return float(tempo)


def detect_beats(signal: np.ndarray, sr: int, hop_length: int = 512) -> np.ndarray:
    onset_env = librosa.onset.onset_strength(y=signal, sr=sr, hop_length=hop_length)
    _, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop_length)
    return librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop_length)


def detect_onsets(signal: np.ndarray, sr: int, hop_length: int = 512) -> np.ndarray:
    onset_frames = librosa.onset.onset_detect(
        y=signal,
        sr=sr,
        hop_length=hop_length,
        backtrack=False,
        pre_max=3,
        post_max=3,
        pre_avg=3,
        post_avg=5,
        delta=0.2,
        wait=3,
    )
    return librosa.frames_to_time(onset_frames, sr=sr, hop_length=hop_length)


def infer_strumming_pattern(beats: np.ndarray, onsets: np.ndarray) -> Dict[str, object]:
    if len(beats) < 2:
        return {
            "tempo": 0,
            "pattern": ["Down", "Up", "Down", "Up"],
            "notation": "D U D U",
            "rhythmic_feel": "Unknown",
        }

    # Build 8th-note slots between beats.
    slots: List[Tuple[float, float, bool]] = []
    for i in range(len(beats) - 1):
        b0 = float(beats[i])
        b1 = float(beats[i + 1])
        mid = (b0 + b1) / 2.0
        slots.append((b0, mid, False))
        slots.append((mid, b1, True))

    # Accumulate onset counts per slot to estimate accents.
    slot_counts: List[int] = []
    for start, end, _ in slots:
        count = int(np.sum((onsets >= start) & (onsets < end)))
        slot_counts.append(count)

    pattern: List[str] = []
    for i, (_, _, is_offbeat) in enumerate(slots):
        if slot_counts[i] <= 0:
            continue

        if is_offbeat:
            pattern.append("Up")
        else:
            pattern.append("Down")

    if not pattern:
        pattern = ["Down", "Up", "Down", "Up"]

    # Keep a compact bar-style phrase.
    compact_pattern = pattern[:6]

    # Estimate tempo from beat intervals.
    beat_intervals = np.diff(beats)
    if len(beat_intervals) > 0 and np.mean(beat_intervals) > 0:
        tempo = float(60.0 / np.mean(beat_intervals))
    else:
        tempo = 0.0

    notation = " ".join("D" if p == "Down" else "U" for p in compact_pattern)

    on_energy = np.mean([slot_counts[i] for i in range(0, len(slot_counts), 2)]) if slot_counts else 0.0
    off_energy = np.mean([slot_counts[i] for i in range(1, len(slot_counts), 2)]) if len(slot_counts) > 1 else 0.0
    rhythmic_feel = "Straight" if off_energy <= on_energy * 0.95 else "Slight Swing"

    return {
        "tempo": int(round(tempo)),
        "pattern": compact_pattern,
        "notation": notation,
        "rhythmic_feel": rhythmic_feel,
    }


def analyze_strumming(file_path: str) -> Dict[str, object]:
    signal, sr = load_audio(file_path)
    tempo = detect_tempo(signal, sr)
    beats = detect_beats(signal, sr)
    onsets = detect_onsets(signal, sr)

    result = infer_strumming_pattern(beats, onsets)
    if result.get("tempo", 0) == 0 and tempo > 0:
        result["tempo"] = int(round(float(tempo)))
    return result


if __name__ == "__main__":
    # Example usage (replace with an actual file path):
    # print(analyze_strumming("example.wav"))
    pass
