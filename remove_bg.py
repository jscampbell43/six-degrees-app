from PIL import Image
import sys

def remove_white_background(input_path, output_path, threshold=250):
    """
    Remove ALL white pixels from an image (including inside the logo).
    Any pixel that is white or near-white will be made transparent.
    """
    # Open the image
    img = Image.open(input_path)
    
    # Convert to RGBA if not already
    if img.mode != 'RGBA':
        img = img.convert('RGBA')
    
    # Get pixel data
    pixels = img.load()
    width, height = img.size
    
    # Iterate through all pixels
    for x in range(width):
        for y in range(height):
            r, g, b, a = pixels[x, y]
            
            # Check if pixel is white or near-white
            if r >= threshold and g >= threshold and b >= threshold:
                # Make pixel transparent
                pixels[x, y] = (r, g, b, 0)
    
    # Save the result
    img.save(output_path)
    print(f"Background removed successfully! Saved to {output_path}")

if __name__ == "__main__":
    # Remove background from icon
    input_file = "public/Six_Degrees_icon.png"
    output_file = "public/Six_Degrees_icon_no_bg.png"
    
    remove_white_background(input_file, output_file)
    
    # Create favicon version (32x32)
    img = Image.open(output_file)
    favicon = img.resize((32, 32), Image.Resampling.LANCZOS)
    favicon.save("public/favicon.png")
    print(f"Favicon created successfully! Saved to public/favicon.png")
