from __future__ import annotations

from typing import Dict, List, Optional, Tuple

import cv2
import mediapipe as mp
import numpy as np


mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils

_hand_tracker: Optional[mp_hands.Hands] = None

# Fingertip landmark IDs in MediaPipe Hands.
FINGERTIP_IDS = {
    "thumb": 4,
    "index": 8,
    "middle": 12,
    "ring": 16,
    "pinky": 20,
}


def initialize_hand_tracker(
    static_image_mode: bool = False,
    max_num_hands: int = 2,
    min_detection_confidence: float = 0.5,
    min_tracking_confidence: float = 0.5,
) -> mp_hands.Hands:
    global _hand_tracker

    _hand_tracker = mp_hands.Hands(
        static_image_mode=static_image_mode,
        max_num_hands=max_num_hands,
        min_detection_confidence=min_detection_confidence,
        min_tracking_confidence=min_tracking_confidence,
    )
    return _hand_tracker


def detect_hand_landmarks(frame: np.ndarray) -> List[Tuple[mp.framework.formats.landmark_pb2.NormalizedLandmarkList, Tuple[int, int]]]:
    if _hand_tracker is None:
        initialize_hand_tracker()

    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = _hand_tracker.process(rgb)

    if not results.multi_hand_landmarks:
        return []

    h, w = frame.shape[:2]
    detections: List[Tuple[mp.framework.formats.landmark_pb2.NormalizedLandmarkList, Tuple[int, int]]] = []

    for hand_landmarks in results.multi_hand_landmarks:
        detections.append((hand_landmarks, (w, h)))

    return detections


def map_fingers_to_coordinates(
    landmarks: mp.framework.formats.landmark_pb2.NormalizedLandmarkList,
    frame_size: Tuple[int, int],
) -> Dict[str, List[int]]:
    width, height = frame_size
    coords: Dict[str, List[int]] = {}

    for finger_name, idx in FINGERTIP_IDS.items():
        lm = landmarks.landmark[idx]
        x = int(np.clip(lm.x * width, 0, width - 1))
        y = int(np.clip(lm.y * height, 0, height - 1))
        coords[finger_name] = [x, y]

    return coords


def start_camera_tracking(camera_index: int = 0) -> None:
    initialize_hand_tracker()

    cap = cv2.VideoCapture(camera_index)
    if not cap.isOpened():
        raise RuntimeError("Unable to open webcam.")

    try:
        while True:
            ok, frame = cap.read()
            if not ok:
                break

            detections = detect_hand_landmarks(frame)
            output_data: Dict[str, List[int]] = {}

            for hand_landmarks, frame_size in detections:
                mp_drawing.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)
                finger_coords = map_fingers_to_coordinates(hand_landmarks, frame_size)
                output_data = finger_coords

                for finger_name, (x, y) in finger_coords.items():
                    cv2.circle(frame, (x, y), 6, (0, 255, 0), -1)
                    cv2.putText(
                        frame,
                        finger_name,
                        (x + 6, y - 6),
                        cv2.FONT_HERSHEY_SIMPLEX,
                        0.45,
                        (255, 255, 255),
                        1,
                        cv2.LINE_AA,
                    )

            if output_data:
                print(output_data)

            cv2.imshow("FretSense Hand Tracker", frame)
            key = cv2.waitKey(1) & 0xFF
            if key == ord("q"):
                break
    finally:
        cap.release()
        cv2.destroyAllWindows()
        if _hand_tracker is not None:
            _hand_tracker.close()


if __name__ == "__main__":
    start_camera_tracking()
