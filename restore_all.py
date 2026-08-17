import json

transcript_path = '/home/arvya/.gemini/antigravity-cli/brain/a2a0bfed-3c40-464b-a4cc-e45267dfcf27/.system_generated/logs/transcript_full.jsonl'

file_contents = {}

with open(transcript_path, 'r') as f:
    for line in f:
        data = json.loads(line)
        if data.get('type') == 'VIEW_FILE':
            output = data.get('content', '')
            if 'File Path: ' in output:
                path_line = [l for l in output.split('\n') if l.startswith('File Path: ')][0]
                try:
                    path = path_line.split('`')[1].replace('file:///mnt/d/BIG/FOLDER-WEB/web-laundry/', '')
                except:
                    continue
                
                if path not in file_contents:
                    # Extract lines
                    content_lines = []
                    is_code = False
                    for l in output.split('\n'):
                        if is_code:
                            if l.strip() == 'The above content shows the entire, complete file contents of the requested file.':
                                break
                            # Remove the line number prefix (e.g. "1: ")
                            if ': ' in l:
                                content_lines.append(l.split(': ', 1)[1])
                        elif 'The following code has been modified' in l:
                            is_code = True
                    
                    if content_lines:
                        file_contents[path] = '\n'.join(content_lines)

for path, content in file_contents.items():
    if content:
        print(f"Restored {path} from transcript.")
        with open(f'/mnt/d/BIG/FOLDER-WEB/web-laundry/{path}', 'w') as f:
            f.write(content)
