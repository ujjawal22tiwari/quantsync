import os

replacements = {
    'ðŸ• ' : '🕙',
    'ðŸŒ ' : '🌍',
    'ðŸ ª' : '🕸️',
    'ðŸ–¼ï¸ ' : '🖼️',
}

for f in ['contact.html', 'ad.html']:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    for bad, good in replacements.items():
        content = content.replace(bad, good)
        
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
