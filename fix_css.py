from pathlib import Path

f = Path("src/index.css")
content = f.read_text()

# Ensure html, body don't artificially restrict the tree on desktop
css_addition = """
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
}
"""
if "body, html {" not in content:
    f.write_text(content + css_addition)

f2 = Path("src/App.css")
content2 = f2.read_text()
if 'max-width: 1280px;' in content2:
    content2 = content2.replace('max-width: 1280px;', 'width: 100%;\n  max-width: 100%;\n  min-width: 100vw;')
    content2 = content2.replace('margin: 0 auto;', '')
    content2 = content2.replace('padding: 2rem;', 'padding: 0;')
    f2.write_text(content2)

