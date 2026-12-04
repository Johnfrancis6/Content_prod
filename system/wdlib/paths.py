"""Repository locations used by every module."""
from pathlib import Path

SYSTEM = Path(__file__).resolve().parent.parent
REPO = SYSTEM.parent
SCHEMAS = SYSTEM / "schemas"
CONFIG = SYSTEM / "config"
RUBRICS = SYSTEM / "skills" / "wd-judge" / "rubrics"
STAGE_CARDS = REPO / "docs" / "system" / "stages"
EVALUATION_MD = REPO / "docs" / "system" / "evaluation.md"
FORMATS_MD = REPO / "docs" / "system" / "formats.md"
BIBLE_EN = REPO / "docs" / "system" / "bible.en.md"
BIBLE_COPY = SYSTEM / "bible.en.md"
VIDEOS = REPO / "videos"
CHANNEL = REPO / "channel"
