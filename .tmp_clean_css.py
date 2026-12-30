import re

path = "Front-end/css/style.css"
with open(path, "r", encoding="utf-8", newline="") as f:
    lines = f.readlines()

out = []
i = 0
removed = 0
while i < len(lines):
    s = lines[i].strip()
    if s.startswith('html[data-theme="dark"]') or s.startswith('.site-header #themeToggle'):
        # discard selector list until '{'
        j = i
        depth = 0
        started = False
        while j < len(lines):
            depth += lines[j].count('{') - lines[j].count('}')
            if '{' in lines[j]:
                started = True
            j += 1
            if started and depth == 0:
                break
        removed += 1
        i = j
        continue
    out.append(lines[i])
    i += 1

with open(path, "w", encoding="utf-8", newline="") as f:
    f.writelines(out)
print("removed blocks:", removed)
