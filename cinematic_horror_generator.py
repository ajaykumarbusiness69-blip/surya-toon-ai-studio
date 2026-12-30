# Original Python starter supplied for Surya Toon story project.
# This script analyzes/reformats a reference video and generates a scene prompt.
# It does not call an AI image/video generation service.
import os
import json
import subprocess

PROJECT_NAME = "Cinematic_Horror"
INPUT_VIDEO = "reference.mp4"
OUTPUT_VIDEO = "final_horror_video.mp4"
VIDEO_WIDTH = 1080
VIDEO_HEIGHT = 1920
FPS = 30

VISUAL_STYLE = {
    "rendering": ["High Quality 3D Cartoon Animation", "Physically Based Rendering (PBR)", "Global Illumination", "Ambient Occlusion", "Realistic Bouncing Light", "Subsurface Scattering", "Ray Traced Reflections where supported", "Realistic Contact Shadows"],
    "lighting": ["One Primary Directional Sun Light", "Cinematic Key Lighting", "Soft Fill Lighting", "Rim Lighting", "Volumetric Lighting", "Realistic Shadow Falloff"],
    "surface_details": ["Surface Imperfections", "Scratches", "Stains", "Dust", "Dirt", "Roughness Variation", "Worn Materials", "Realistic Textures"],
    "atmosphere": ["Volumetric Fog", "Ground Mist", "Floating Dust Particles", "Atmospheric Haze", "Cinematic Horror Shadows"],
    "camera": ["Cinematic Camera Angles", "Depth of Field", "Smooth Camera Movement", "Motion Blur", "Focus Pulling"],
    "post_processing": ["Cinematic Color Grading", "Filmic Contrast", "Film Grain", "Bloom", "Vignette", "Highlight Roll Off", "Professional Color Correction"]
}

def analyze_video():
    if not os.path.exists(INPUT_VIDEO):
        raise FileNotFoundError("Reference video not found!")
    command = ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_streams", "-show_format", INPUT_VIDEO]
    result = subprocess.run(command, capture_output=True, text=True, check=True)
    data = json.loads(result.stdout)
    print("REFERENCE VIDEO ANALYSIS")
    print(json.dumps(data, indent=2))
    return data

def generate_scene_prompt(scene_description):
    return f"""
Create a premium cinematic 3D cartoon horror animation.
SCENE: {scene_description}
VISUAL QUALITY: {', '.join(VISUAL_STYLE['rendering'])}
LIGHTING: {', '.join(VISUAL_STYLE['lighting'])}
SURFACE DETAILS: {', '.join(VISUAL_STYLE['surface_details'])}
ATMOSPHERE: {', '.join(VISUAL_STYLE['atmosphere'])}
CAMERA: {', '.join(VISUAL_STYLE['camera'])}
POST PROCESSING: {', '.join(VISUAL_STYLE['post_processing'])}
CHARACTER CONSISTENCY: Keep identical faces, clothing, hairstyles, proportions and appearance in every scene.
OUTPUT: Vertical 9:16, 1080x1920, 30 FPS, smooth animation, cinematic horror quality.
"""

def export_video():
    if not os.path.exists(INPUT_VIDEO):
        raise FileNotFoundError("Input video not found!")
    command = ["ffmpeg", "-y", "-i", INPUT_VIDEO, "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30", "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", OUTPUT_VIDEO]
    subprocess.run(command, check=True)
    print("Video exported successfully!")

if __name__ == "__main__":
    print("Starting Cinematic Horror Project...")
    video_info = analyze_video()
    scene_prompt = generate_scene_prompt("Describe the reference video scene here.")
    with open("scene_prompt.txt", "w", encoding="utf-8") as file:
        file.write(scene_prompt)
    print("Scene prompt generated!")
    print("Project analysis completed.")
    print("Connect an AI video generation API to generate new scenes.")
