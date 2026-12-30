# Horror Grow Skill for Surya Toon AI Studio

A prompt/workflow skill that prepares short 3D cartoon horror videos for production. It does **not** itself generate images, video, or audio; connect a provider/API or use external tools for those steps.

## Contents
- `SKILL.md` — skill instructions and production workflow
- `scripts/make_storyboard.py` — standard-library storyboard starter generator
- `templates/scene_prompt_template.md` — reusable scene prompt template
- `examples/` — sample storyboard output

## Quick test
Requires Python 3.8+; no third-party packages are needed.

```bash
python scripts/make_storyboard.py --title "Aadhi Raat Ka Bhoot" --premise "A boy hears a knock at midnight." --duration 55 --out test_storyboard.md
```

Then check that `test_storyboard.md` exists and contains the title. This tests the helper script, not an AI media provider.

## Use with the website
Upload the skill folder to your project repository. A static website cannot securely run Python or keep API secrets. To add real AI generation later, create a backend/serverless endpoint and store provider keys as server-side environment variables. Never put secret API keys in `app.js`.
