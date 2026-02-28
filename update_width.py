import re
from pathlib import Path

f = Path("src/App.jsx")
content = f.read_text()

# 1. Update root to completely avoid shrinking too early and utilize larger screens.
content = content.replace('maxWidth: 1024,', 'width: "100%",\n      maxWidth: 1200,')
# Remove any small fixed width left over, change padding on root
content = content.replace('padding: "24px 16px 48px",', 'padding: "32px 32px 64px",')

f.write_text(content)

