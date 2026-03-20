from __future__ import annotations

from typing import List, Sequence, Tuple

import numpy as np
import torch
import torch.nn as nn

# Supported chord qualities requested by specification.
ROOTS: List[str] = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
QUALITIES: List[str] = ["", "m", "7", "sus4"]
CHORD_VOCAB: List[str] = [f"{root}{quality}" for root in ROOTS for quality in QUALITIES]


def _build_index_maps() -> Tuple[dict, dict]:
    idx_to_label = {idx: label for idx, label in enumerate(CHORD_VOCAB)}
    label_to_idx = {label: idx for idx, label in idx_to_label.items()}
    return idx_to_label, label_to_idx


IDX_TO_LABEL, LABEL_TO_IDX = _build_index_maps()


class ChordCRNN(nn.Module):
    """
    CNN + BiLSTM chord recognition model.

    Input:
      CQT spectrogram tensor with shape [B, 1, F, T]

    Output:
      Chord logits over time with shape [B, T, C]
      where C = len(CHORD_VOCAB)
    """

    def __init__(self, in_channels: int = 1, hidden_size: int = 256, dropout: float = 0.2):
        super().__init__()
        n_classes = len(CHORD_VOCAB)

        self.conv_stack = nn.Sequential(
            nn.Conv2d(in_channels, 32, kernel_size=(5, 5), padding=(2, 2)),
            nn.BatchNorm2d(32),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=(2, 1)),  # reduce frequency, keep time resolution
            nn.Dropout(dropout),
            nn.Conv2d(32, 64, kernel_size=(3, 3), padding=(1, 1)),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=(2, 1)),
            nn.Dropout(dropout),
            nn.Conv2d(64, 128, kernel_size=(3, 3), padding=(1, 1)),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=(2, 1)),
            nn.Dropout(dropout),
        )

        # Collapse frequency axis and keep time axis.
        self.freq_pool = nn.AdaptiveAvgPool2d((1, None))

        self.bilstm = nn.LSTM(
            input_size=128,
            hidden_size=hidden_size,
            num_layers=2,
            bidirectional=True,
            batch_first=True,
            dropout=dropout,
        )

        self.classifier = nn.Linear(hidden_size * 2, n_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        """
        Args:
          x: [B, 1, F, T] CQT input

        Returns:
          logits: [B, T, C]
        """
        x = self.conv_stack(x)     # [B, 128, F', T]
        x = self.freq_pool(x)      # [B, 128, 1, T]
        x = x.squeeze(2)           # [B, 128, T]
        x = x.transpose(1, 2)      # [B, T, 128]

        x, _ = self.bilstm(x)      # [B, T, 2*hidden]
        logits = self.classifier(x)
        return logits


def _prepare_input(audio_features: np.ndarray | torch.Tensor) -> torch.Tensor:
    """
    Convert input CQT feature matrix to model input tensor.

    Supported input shapes:
      [F, T]            -> single example
      [B, F, T]         -> batch
      [B, 1, F, T]      -> already formatted
    """
    if isinstance(audio_features, np.ndarray):
        x = torch.from_numpy(audio_features).float()
    else:
        x = audio_features.float()

    if x.ndim == 2:            # [F, T]
        x = x.unsqueeze(0).unsqueeze(0)
    elif x.ndim == 3:          # [B, F, T]
        x = x.unsqueeze(1)
    elif x.ndim != 4:
        raise ValueError("audio_features must have shape [F,T], [B,F,T], or [B,1,F,T]")

    return x


def decode_logits(logits: torch.Tensor) -> List[List[str]]:
    """
    Decode time-step logits into chord labels.

    Args:
      logits: [B, T, C]

    Returns:
      List over batch, each containing chord label sequence over time.
    """
    probs = torch.softmax(logits, dim=-1)
    pred_idx = torch.argmax(probs, dim=-1)  # [B, T]

    batch_labels: List[List[str]] = []
    for seq in pred_idx.tolist():
        labels = [IDX_TO_LABEL[int(i)] for i in seq]
        batch_labels.append(labels)
    return batch_labels


def predict_chords(audio_features: np.ndarray | torch.Tensor, model: ChordCRNN | None = None) -> List[List[str]]:
    """
    Predict chord labels over time from CQT features.

    Args:
      audio_features:
        CQT features shaped [F,T], [B,F,T], or [B,1,F,T]
      model:
        Optional trained ChordCRNN instance. If None, a new model is created
        with random weights (for real usage, load trained weights).

    Returns:
      A list of chord-label sequences. One sequence per batch item.
    """
    if model is None:
        model = ChordCRNN()

    model.eval()
    x = _prepare_input(audio_features)

    with torch.no_grad():
        logits = model(x)

    return decode_logits(logits)


__all__ = [
    "ChordCRNN",
    "CHORD_VOCAB",
    "ROOTS",
    "QUALITIES",
    "LABEL_TO_IDX",
    "IDX_TO_LABEL",
    "predict_chords",
    "decode_logits",
]
