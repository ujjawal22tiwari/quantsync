import os

replacements = {
    'ðŸ‘‹': '👋',
    'ðŸ“ž': '📞',
    'ðŸ“§': '📧',
    'ðŸ• ': '🕙',
    'ðŸ• ': '🕙',
    'ðŸŒ ': '🌍',
    'ðŸŒŽ': '🌍',
    'ðŸŽ‰': '🎉',
    'ðŸŽµ': '🎵',
    'ðŸ”•': '🔇',
    'ðŸ‘¤': '👤',
    'ðŸ“±': '📱',
    'ðŸ ª': '🕸️',
    'ðŸ–¼ï¸ ': '🖼️',
    'ðŸŽ¯': '🎯',
    'ðŸ¤–': '🤖',
    'ðŸ“ˆ': '📈',
    'ðŸ””': '🔔',
    'ðŸ’¬': '💬',
    'ðŸ“Š': '📊',
    'â€“': '—'
}

for root, _, files in os.walk('.'):
    for f in files:
        if f.endswith(('.html', '.js', '.css')) and 'video_ad' not in f:
            filepath = os.path.join(root, f)
            with open(filepath, 'r', encoding='utf-8') as file:
                content = file.read()
            
            for bad, good in replacements.items():
                content = content.replace(bad, good)
                
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(content)
