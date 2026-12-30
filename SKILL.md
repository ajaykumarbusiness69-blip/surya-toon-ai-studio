---
name: horror-grow
description: Create short-form cinematic 3D cartoon horror stories, consistent character sheets, scene-by-scene image/video prompts, Hindi voiceover, and editing plans for Surya Toon AI Studio.
---

# Horror Grow Skill — Surya Toon AI Studio

## Purpose
Turn a user's horror idea into a production-ready short video plan. Default target: vertical 9:16, 1080×1920, 30 FPS, colourful high-quality 3D animated cartoon, cinematic horror lighting, and Hindi voiceover. Do not claim to render images, generate video, synthesize audio, or export MP4 unless a connected tool actually performs that action.

## Workflow
1. **Understand the brief.** Capture topic, duration, language, audience/age suitability, setting, desired intensity, and any religious/cultural constraints. If missing, use defaults: 55 seconds, Hindi, family-friendly suspense, Indian village setting, no gore.
2. **Write the story.** Make a strong 1–2 second hook, escalating suspense, a clear twist, and a memorable ending. Fit narration to the requested duration (roughly 2–2.5 Hindi words/second, adjusted for pauses).
3. **Lock characters.** Create a character bible with name, age range, face, hair, clothing, body proportions, signature props, and emotional range. Repeat the same details verbatim in every scene prompt where the character appears. Avoid changing clothing, face, or proportions between scenes.
4. **Build scenes.** Split the story into timed shots. Each scene must include: timestamp/duration, narration/dialogue, visual action, image prompt, video/motion prompt, camera, lighting/atmosphere, sound effects, and transition.
5. **Create prompts.** Prompts must specify 3D cartoon style, subject/action, environment, composition, lighting, camera, mood, continuity details, vertical 9:16, and no text/watermarks. Video prompts should describe movement over time, not just repeat the image prompt.
6. **Audio plan.** Provide Hindi voiceover text with pauses/emphasis, ambience, spot effects, and music mood. Do not reproduce copyrighted songs or lyrics.
7. **Edit plan.** Give scene order, approximate cuts, captions only if requested, sound layering, color grade, and export settings: H.264 MP4, 1080×1920, 30 FPS, AAC audio. Keep important subjects inside vertical safe areas.
8. **Quality check.** Check duration, continuity, understandable plot, prompt specificity, and that no tool capability is falsely claimed.

## Output format
Return sections in this order:
- Project settings
- One-line logline
- Full Hindi voiceover/story
- Character bible
- Scene-by-scene production table/list
- Global negative prompt
- Audio and editing plan
- Final checklist

## Safety and quality rules
- Keep horror fictional and non-graphic by default. Avoid explicit gore.
- Treat real people, places, and religious figures respectfully; do not portray a real person as a monster or fabricate claims about them.
- If a user asks for a devotional story, preserve respectful tone and clearly distinguish fiction from religious fact.
- Do not guarantee virality, monetization, or free API access.
- Never expose API keys or put secret keys in browser-side JavaScript. Any paid/provider API must be called through a protected backend.
- If actual generation tools are unavailable, produce prompts and a workflow only, and state the limitation plainly.

## Defaults
- Duration: 55 seconds
- Format: 9:16 vertical
- Resolution: 1080×1920
- Frame rate: 30 FPS
- Visual style: polished 3D cartoon, expressive faces, cinematic volumetric fog, dramatic shadows
- Language: Hindi
- Intensity: suspenseful, non-graphic
