import os

replacements = {
    'â†—': '↗',
    'âœ•': '✕',
    'âœ—': '✗',
    'â—ˆ': '◈',
    'â—Ž': '◎',
    'â†º': '↻',
    'â–¶': '▶',
    'âš ï¸ ': '⚠️',
    'â Œ': '❌',
    'â†‘': '↑',
    'âœ…': '✅',
    'ð • ': '𝕏',
    'â• ': '═'
}

for root, _, files in os.walk('.'):
    for f in files:
        if f.endswith(('.html', '.js', '.css')) and 'video_ad' not in f and 'fix_' not in f:
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            
            for bad, good in replacements.items():
                content = content.replace(bad, good)
                
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(content)
