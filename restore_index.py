import json

transcript_path = '/home/arvya/.gemini/antigravity-cli/brain/a2a0bfed-3c40-464b-a4cc-e45267dfcf27/.system_generated/logs/transcript_full.jsonl'

content_lines = []
found = False

with open(transcript_path, 'r') as f:
    for line in f:
        data = json.loads(line)
        if data.get('type') == 'VIEW_FILE':
            output = data.get('content', '')
            if 'File Path: `file:///mnt/d/BIG/FOLDER-WEB/web-laundry/src/pages/index.astro`' in output:
                is_code = False
                for l in output.split('\n'):
                    if is_code:
                        if l.strip() == 'The above content shows the entire, complete file contents of the requested file.' or l.strip() == 'The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.':
                            break
                        if ': ' in l:
                            content_lines.append(l.split(': ', 1)[1])
                    elif 'The following code has been modified' in l:
                        is_code = True
                
                if content_lines:
                    with open('/mnt/d/BIG/FOLDER-WEB/web-laundry/src/pages/index.astro', 'w') as out_f:
                        out_f.write('\n'.join(content_lines))
                    print("Restored index.astro")
                    found = True
                    break

if not found:
    print("Not found")
