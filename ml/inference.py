import os
import cv2
import torch
import sys
from torchvision import transforms
from PIL import Image
from timm import create_model

# ==================================================
# CONFIGURATION
# ==================================================
VIDEO_PATH = sys.argv[1]
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CHECKPOINT_PATH = os.path.join(BASE_DIR, "models", "best_xception.pth")
FRAME_INTERVAL = 10                   # Process every Nth frame
DEVICE = torch.device("cpu")          # Force CPU for stable inference
CLASSES = ["fake", "real"]

# ==================================================
# BASIC FILE VALIDATION
# ==================================================
if not os.path.exists(VIDEO_PATH):
    raise FileNotFoundError(f"Video file not found: {VIDEO_PATH}")

if not os.path.exists(CHECKPOINT_PATH):
    raise FileNotFoundError(f"Model checkpoint not found: {CHECKPOINT_PATH}")

# ==================================================
# LOAD MODEL
# ==================================================
print("Loading model...")

model = create_model(
    "xception",
    pretrained=False,
    num_classes=len(CLASSES)
)

state_dict = torch.load(CHECKPOINT_PATH, map_location=DEVICE)
model.load_state_dict(state_dict)

model.to(DEVICE)
model.eval()

print("Model loaded successfully.")

# ==================================================
# IMAGE PREPROCESSING
# ==================================================
transform = transforms.Compose([
    transforms.Resize((299, 299)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.5, 0.5, 0.5],
        std=[0.5, 0.5, 0.5]
    )
])

# ==================================================
# VIDEO PROCESSING & INFERENCE
# ==================================================
cap = cv2.VideoCapture(VIDEO_PATH)
if not cap.isOpened():
    raise IOError(f"Cannot open video file: {VIDEO_PATH}")

frame_idx = 0
predictions = []

print("Starting inference...")

while True:
    ret, frame = cap.read()
    if not ret:
        break

    frame_idx += 1

    # Skip frames for efficiency
    if frame_idx % FRAME_INTERVAL != 0:
        continue

    # Convert BGR → RGB → PIL
    img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    pil_img = Image.fromarray(img_rgb)

    input_tensor = transform(pil_img).unsqueeze(0).to(DEVICE)

    with torch.no_grad():
        output = model(input_tensor)
        pred_index = output.argmax(dim=1).item()
        label = CLASSES[pred_index]
        predictions.append(label)

    print(f"Frame {frame_idx:04d}: {label}")

cap.release()

# ==================================================
# FINAL SUMMARY
# ==================================================
if len(predictions) == 0:
    print("No frames were processed.")
    exit(0)

real_count = predictions.count("real")
fake_count = predictions.count("fake")
total_frames = len(predictions)
fake_ratio = fake_count / total_frames

print("\n==== SUMMARY ====")
print(f"Total frames processed: {total_frames}")
print(f"Real frames: {real_count}")
print(f"Fake frames: {fake_count}")
print("FINAL VERDICT:", "FAKE" if fake_ratio >= 0.4 else "REAL")
