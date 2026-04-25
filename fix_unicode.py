import os

replacements = {
    'â‚¹': '₹',
    'Ã—': 'x',
    'â†’': '→',
    'â†“': '↓',
    'â— ': '●',
    'â˜…': '★',
    'â—†': '🌍',
    'Â·': '·'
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
