"""Choices of the voice of one video: videos/VIDEO/04_audio/choices.json; 014 keeps the file beside this one. No file: every choice is automatic."""
import json
from pathlib import Path
H = Path(__file__).resolve().parent
def choices(video):
    f = H.parents[2] / f'videos/{video}/04_audio/choices.json'
    if not f.exists() and video.startswith('014'): f = H / 'choices.json'
    return {'take': {}, 'gap': {}, 'pause': {}} | (json.loads(f.read_text()) if f.exists() else {})
