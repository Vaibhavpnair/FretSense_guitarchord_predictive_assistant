from __future__ import annotations

from dataclasses import dataclass
import os
import subprocess
import tempfile
from typing import Dict, Tuple

import librosa
import numpy as np
from scipy import signal as scipy_signal
import imageio_ffmpeg


@dataclass
class AudioAnalysisBundle:
    y: np.ndarray
    y_harmonic: np.ndarray
    y_percussive: np.ndarray
    sr: int
    duration: float
    tempo: float
    beat_times: np.ndarray
    chroma: np.ndarray
    cqt: np.ndarray
    mfcc: np.ndarray
    spectral_contrast: np.ndarray
    hpcp: np.ndarray


def load_audio(file_path: str, target_sr: int = 22050) -> Tuple[np.ndarray, int]:
    """Load an audio file and return waveform plus sample rate."""
    try:
        signal, sr = librosa.load(file_path, sr=target_sr, mono=False)
        return signal.astype(np.float32), int(sr)
    except Exception:
        pass

    # Fallback for files that libsndfile/audioread fail to decode (common with chat exports).
    ffmpeg_bin = imageio_ffmpeg.get_ffmpeg_exe()
    with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp_wav:
        wav_path = tmp_wav.name

    try:
        cmd = [
            ffmpeg_bin,
            "-y",
            "-i",
            file_path,
            "-ac",
            "1",
            "-ar",
            str(target_sr),
            wav_path,
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode != 0:
            stderr = (proc.stderr or "").strip()
            raise ValueError(f"Could not decode audio file. ffmpeg error: {stderr[:500]}")

        signal, sr = librosa.load(wav_path, sr=target_sr, mono=False)
        return signal.astype(np.float32), int(sr)
    finally:
        if os.path.exists(wav_path):
            os.remove(wav_path)


def to_mono(signal: np.ndarray) -> np.ndarray:
    """Convert multi-channel audio to mono."""
    if signal.ndim == 1:
        return signal.astype(np.float32)
    return librosa.to_mono(signal).astype(np.float32)


def normalize_audio(signal: np.ndarray) -> np.ndarray:
    """Remove DC offset and normalize to peak amplitude 1.0."""
    if signal.size == 0:
        return signal.astype(np.float32)

    signal = scipy_signal.detrend(signal, type="constant")
    peak = float(np.max(np.abs(signal)))
    if peak > 0:
        signal = signal / peak
    return signal.astype(np.float32)


def extract_chroma(signal: np.ndarray, sr: int, hop_length: int = 512) -> np.ndarray:
    """Extract CQT-based chromagram for harmonic analysis."""
    return librosa.feature.chroma_cqt(y=signal, sr=sr, hop_length=hop_length).astype(np.float32)


def extract_cqt(
    signal: np.ndarray,
    sr: int,
    hop_length: int = 512,
    bins_per_octave: int = 24,
    n_bins: int = 168,
) -> np.ndarray:
    """Extract log-amplitude Constant-Q Transform matrix."""
    cqt = librosa.cqt(
        signal,
        sr=sr,
        hop_length=hop_length,
        bins_per_octave=bins_per_octave,
        n_bins=n_bins,
    )
    cqt_db = librosa.amplitude_to_db(np.abs(cqt), ref=np.max)
    return cqt_db.astype(np.float32)


def extract_features(signal: np.ndarray, sr: int, hop_length: int = 512) -> Dict[str, np.ndarray]:
    """Extract matrices used for chord detection and music analysis."""
    chroma = extract_chroma(signal, sr=sr, hop_length=hop_length)
    cqt = extract_cqt(signal, sr=sr, hop_length=hop_length)
    mfcc = librosa.feature.mfcc(y=signal, sr=sr, n_mfcc=20, hop_length=hop_length).astype(np.float32)
    spectral_contrast = librosa.feature.spectral_contrast(y=signal, sr=sr, hop_length=hop_length).astype(np.float32)

    return {
        "chroma": chroma,
        "cqt": cqt,
        "mfcc": mfcc,
        "spectral_contrast": spectral_contrast,
    }


def analyze_audio(file_path: str, target_sr: int = 22050) -> AudioAnalysisBundle:
    """End-to-end analysis utility used by the API layer."""
    signal, sr = load_audio(file_path, target_sr=target_sr)
    y = normalize_audio(to_mono(signal))

    y_harmonic, y_percussive = librosa.effects.hpss(y)

    tempo, beat_frames = librosa.beat.beat_track(y=y_percussive, sr=sr, hop_length=512)
    beat_times = librosa.frames_to_time(beat_frames, sr=sr, hop_length=512)

    features = extract_features(y_harmonic, sr=sr, hop_length=512)
    chroma = features["chroma"]
    cqt = features["cqt"]
    mfcc = features["mfcc"]
    spectral_contrast = features["spectral_contrast"]

    # Lightweight HPCP proxy kept for compatibility with existing backend outputs.
    hpcp = chroma / (np.sum(chroma, axis=0, keepdims=True) + 1e-8)

    duration = float(librosa.get_duration(y=y, sr=sr))

    return AudioAnalysisBundle(
        y=y,
        y_harmonic=y_harmonic,
        y_percussive=y_percussive,
        sr=sr,
        duration=duration,
        tempo=float(tempo),
        beat_times=beat_times,
        chroma=chroma,
        cqt=cqt,
        mfcc=mfcc,
        spectral_contrast=spectral_contrast,
        hpcp=hpcp,
    )
