from __future__ import annotations

from typing import Dict, List, Tuple

PITCHES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
FLAT_TO_SHARP = {
    "Db": "C#",
    "Eb": "D#",
    "Gb": "F#",
    "Ab": "G#",
    "Bb": "A#",
}

OPEN_CHORDS = {"C", "D", "E", "G", "A", "Am", "Em", "Dm"}


def _split_chord(chord: str) -> Tuple[str, str]:
    if not chord:
        return "C", ""

    if len(chord) >= 2 and chord[1] in {"#", "b"}:
        root = chord[:2]
        suffix = chord[2:]
    else:
        root = chord[:1]
        suffix = chord[1:]

    root = FLAT_TO_SHARP.get(root, root)
    return root, suffix


def transpose_chord(chord: str, semitones: int) -> str:
    root, suffix = _split_chord(chord)

    if root not in PITCHES:
        return chord

    idx = PITCHES.index(root)
    transposed_root = PITCHES[(idx + semitones) % 12]
    return f"{transposed_root}{suffix}"


def transpose_progression(progression: List[str], semitones: int) -> List[str]:
    return [transpose_chord(chord, semitones) for chord in progression]


def score_open_chords(progression: List[str]) -> int:
    return sum(1 for chord in progression if chord in OPEN_CHORDS)


def find_best_capo(progression: List[str]) -> Dict[str, object]:
    if not progression:
        return {
            "capo_position": 0,
            "recommended_progression": [],
        }

    best_capo = 0
    best_progression = progression[:]
    best_score = -1

    for capo in range(0, 12):
        # With capo on fret N, playable chord shapes are N semitones lower.
        candidate = transpose_progression(progression, -capo)
        score = score_open_chords(candidate)

        if score > best_score:
            best_score = score
            best_capo = capo
            best_progression = candidate

    return {
        "capo_position": best_capo,
        "recommended_progression": best_progression,
    }
