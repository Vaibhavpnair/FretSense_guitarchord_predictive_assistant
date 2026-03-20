from __future__ import annotations

from collections import Counter
from typing import Any, Dict, List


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


def merge_consecutive_chords(predictions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    Merge adjacent frames with the same chord into coarse segments.

    Input frame format:
      {"time": float, "chord": str}

    Output segment format:
      {"start": float, "end": float, "chord": str}
    """
    if not predictions:
        return []

    sorted_preds = sorted(predictions, key=lambda p: _as_float(p.get("time", 0.0)))

    segments: List[Dict[str, Any]] = []
    current_chord = str(sorted_preds[0].get("chord", "N"))
    current_start = _as_float(sorted_preds[0].get("time", 0.0))

    for i in range(1, len(sorted_preds)):
        prev_time = _as_float(sorted_preds[i - 1].get("time", 0.0))
        curr_time = _as_float(sorted_preds[i].get("time", prev_time), default=prev_time)
        chord = str(sorted_preds[i].get("chord", "N"))

        if chord != current_chord:
            segments.append({
                "start": current_start,
                "end": curr_time,
                "chord": current_chord,
            })
            current_chord = chord
            current_start = curr_time

    # Estimate last segment end using median frame step when possible.
    if len(sorted_preds) > 1:
        deltas = [
            _as_float(sorted_preds[i].get("time", 0.0)) - _as_float(sorted_preds[i - 1].get("time", 0.0))
            for i in range(1, len(sorted_preds))
        ]
        positive_deltas = [d for d in deltas if d > 0]
        frame_step = sorted(positive_deltas)[len(positive_deltas) // 2] if positive_deltas else 0.5
    else:
        frame_step = 0.5

    final_time = _as_float(sorted_preds[-1].get("time", 0.0)) + _as_float(frame_step, 0.5)
    segments.append({
        "start": current_start,
        "end": final_time,
        "chord": current_chord,
    })

    return segments


def apply_majority_smoothing(predictions: List[Dict[str, Any]], window_size: int = 5) -> List[Dict[str, Any]]:
    """
    Smooth frame-level chord labels with majority voting over a sliding window.
    """
    if not predictions:
        return []

    if window_size < 1:
        window_size = 1
    if window_size % 2 == 0:
        window_size += 1

    sorted_preds = sorted(predictions, key=lambda p: _as_float(p.get("time", 0.0)))
    radius = window_size // 2

    smoothed: List[Dict[str, Any]] = []
    chords = [str(p.get("chord", "N")) for p in sorted_preds]

    for i, frame in enumerate(sorted_preds):
        start = max(0, i - radius)
        end = min(len(sorted_preds), i + radius + 1)
        window = chords[start:end]

        counts = Counter(window)
        best_count = max(counts.values())
        candidates = [c for c, n in counts.items() if n == best_count]

        if len(candidates) == 1:
            chosen = candidates[0]
        else:
            # Tie-break: keep original center label when tied.
            original = chords[i]
            chosen = original if original in candidates else candidates[0]

        smoothed.append({
            "time": _as_float(frame.get("time", 0.0)),
            "chord": chosen,
        })

    return smoothed


def remove_short_segments(chords: List[Dict[str, Any]], min_duration: float = 2.0) -> List[Dict[str, Any]]:
    """
    Replace short segments with previous chord and re-merge.

    Input segment format:
      {"start": float, "end": float, "chord": str}
    """
    if not chords:
        return []

    # Work on a copy.
    segments = [
        {
            "start": _as_float(seg.get("start", 0.0)),
            "end": _as_float(seg.get("end", 0.0)),
            "chord": str(seg.get("chord", "N")),
        }
        for seg in chords
    ]

    for i in range(len(segments)):
        duration = segments[i]["end"] - segments[i]["start"]
        if duration >= min_duration:
            continue

        if i > 0:
            segments[i]["chord"] = segments[i - 1]["chord"]
        elif len(segments) > 1:
            segments[i]["chord"] = segments[i + 1]["chord"]

    # Re-merge after replacements.
    merged: List[Dict[str, Any]] = []
    for seg in segments:
        if not merged or merged[-1]["chord"] != seg["chord"]:
            merged.append(seg.copy())
        else:
            merged[-1]["end"] = seg["end"]

    # Optional second pass to catch new short edge cases.
    if len(merged) > 1:
        stable: List[Dict[str, Any]] = []
        for i, seg in enumerate(merged):
            duration = seg["end"] - seg["start"]
            if duration >= min_duration or i == 0:
                stable.append(seg.copy())
            else:
                stable[-1]["end"] = seg["end"]
        merged = stable

    return merged


def simplify_progression(predictions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    End-to-end chord post-processing pipeline:
      1) majority smoothing
      2) merge consecutive identical chords
      3) remove short segments

    Returns simplified segments:
      [{"start": float, "end": float, "chord": str}, ...]
    """
    if not predictions:
        return []

    smoothed = apply_majority_smoothing(predictions, window_size=5)
    merged = merge_consecutive_chords(smoothed)
    simplified = remove_short_segments(merged, min_duration=2.0)
    return simplified


if __name__ == "__main__":
    sample = [
        {"time": 0.0, "chord": "G"},
        {"time": 0.5, "chord": "G"},
        {"time": 1.0, "chord": "Bm"},
        {"time": 1.5, "chord": "G"},
        {"time": 2.0, "chord": "G"},
        {"time": 2.5, "chord": "G"},
    ]

    print(simplify_progression(sample))
