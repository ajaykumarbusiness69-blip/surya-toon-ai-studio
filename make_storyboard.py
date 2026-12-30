#!/usr/bin/env python3
"""Create a starter Markdown storyboard from a short horror premise. Python stdlib only."""
import argparse
from pathlib import Path

TEMPLATE = '''# Surya Toon AI Studio — Storyboard

## Project settings
- Title: {title}
- Duration target: {duration} seconds
- Format: 9:16 vertical, 1080×1920, 30 FPS
- Style: cinematic 3D cartoon horror, suspenseful and non-graphic

## Story premise
{premise}

## Character bible
Fill in fixed face, hair, clothing, proportions, and signature props. Repeat these details in every relevant scene prompt.

## Scene plan
Create enough scenes to cover the target duration. For each scene include:
- Time and duration
- Hindi voiceover/dialogue
- Visual action and environment
- Image prompt (include character bible details, 3D cartoon style, 9:16, no text)
- Video prompt (describe subject movement, camera movement, and environmental motion)
- Lighting, camera, and atmosphere
- Sound effects and transition

## Global negative prompt
text, subtitles, watermark, logo, blurry subject, low detail, inconsistent character face, changing clothes, extra fingers, deformed hands, gore

## Audio and edit plan
Hindi voiceover, suspense ambience, restrained impact sounds, music mood, scene cuts, H.264 MP4, 1080×1920, 30 FPS.

## Final checklist
- [ ] Story fits the target duration
- [ ] Character appearance is consistent
- [ ] Every scene has image and motion prompts
- [ ] Voiceover and sound cues are included
- [ ] No unsupported claim that media has already been generated
'''

def main():
    p = argparse.ArgumentParser()
    p.add_argument('--title', default='Aadhi Raat Ka Bhoot')
    p.add_argument('--premise', default='A young villager hears footsteps outside an old house at midnight.')
    p.add_argument('--duration', type=int, default=55)
    p.add_argument('--out', default='storyboard.md')
    a = p.parse_args()
    Path(a.out).write_text(TEMPLATE.format(title=a.title, premise=a.premise, duration=a.duration), encoding='utf-8')
    print(f'Created {a.out}')

if __name__ == '__main__':
    main()
