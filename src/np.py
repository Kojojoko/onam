from PIL import Image
import os

INPUT_DIR = "assets"
OUTPUT_DIR = "output_images"

CANVAS_WIDTH = 600
CANVAS_HEIGHT = 900  # tall for full-body saree

os.makedirs(OUTPUT_DIR, exist_ok=True)

def crop_transparent(img):
    if img.mode != "RGBA":
        img = img.convert("RGBA")
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img

def normalize(img):
    # Resize while keeping aspect ratio
    scale = min(
        CANVAS_WIDTH / img.width,
        CANVAS_HEIGHT / img.height
    )

    new_w = int(img.width * scale)
    new_h = int(img.height * scale)

    img = img.resize((new_w, new_h), Image.LANCZOS)

    # Create transparent canvas
    canvas = Image.new("RGBA", (CANVAS_WIDTH, CANVAS_HEIGHT), (0, 0, 0, 0))

    # IMPORTANT: bottom-align image (feet on same line)
    x = (CANVAS_WIDTH - new_w) // 2
    y = CANVAS_HEIGHT - new_h

    canvas.paste(img, (x, y), img)
    return canvas

for file in os.listdir(INPUT_DIR):
    if not file.lower().endswith(".png"):
        continue

    img = Image.open(os.path.join(INPUT_DIR, file))
    img = crop_transparent(img)
    img = normalize(img)

    img.save(os.path.join(OUTPUT_DIR, file), "PNG", optimize=True)
    print(f"✔ {file}")

print("🎉 All images normalized perfectly")
