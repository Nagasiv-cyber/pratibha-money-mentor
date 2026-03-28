import re
import sys
import json

def convert_to_jsx(html):
    jsx = html.replace('class="', 'className="')
    jsx = re.sub(r'xmlns:xlink', 'xmlnsXlink', jsx)
    jsx = re.sub(r'xlink:href', 'xlinkHref', jsx)
    jsx = re.sub(r'stroke-width', 'strokeWidth', jsx)
    jsx = re.sub(r'stroke-dasharray', 'strokeDasharray', jsx)
    jsx = re.sub(r'stroke-dashoffset', 'strokeDashoffset', jsx)
    jsx = re.sub(r'stroke-linecap', 'strokeLinecap', jsx)
    jsx = re.sub(r'viewbox="', 'viewBox="', jsx)
    jsx = re.sub(r'fill-rule', 'fillRule', jsx)
    jsx = re.sub(r'clip-rule', 'clipRule', jsx)
    jsx = re.sub(r'stop-color', 'stopColor', jsx)
    jsx = re.sub(r'for="', 'htmlFor="', jsx)
    
    # Self close tags (make sure not to close already closed ones)
    jsx = re.sub(r'<(img|input|br|hr)([^>]*?)(?<!/)>', r'<\1\2/>', jsx)
    
    # Comments
    jsx = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', jsx, flags=re.DOTALL)
    
    # Style conversion
    def repl_style(match):
        style_str = match.group(1)
        props = style_str.split(';')
        jsx_props = []
        for prop in props:
            if ':' not in prop: continue
            k, v = prop.split(':', 1)
            k = k.strip()
            v = v.strip().replace("'", '"')
            k = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k) # camelCase
            jsx_props.append(f'{k}: "{v}"')
        return f"style={{{{{', '.join(jsx_props)}}}}}"
    
    jsx = re.sub(r'style="([^"]*)"', repl_style, jsx)
    return jsx

def extract_colors(html):
    match = re.search(r'colors:\s*({[^}]+})', html)
    if match:
        try:
            # simple parsing trick, since it's JS object string we might need to handle it safely
            pass
        except:
            pass
    return None

if __name__ == "__main__":
    filepath = sys.argv[1]
    comp_name = sys.argv[2]
    is_light = len(sys.argv) > 3 and sys.argv[3] == "light"
    
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # extract body
    body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL | re.IGNORECASE)
    if body_match:
        content = body_match.group(1)
        body_tag = re.search(r'<body([^>]*)>', html, re.IGNORECASE).group(1)
        body_class = re.search(r'class="([^"]+)"', body_tag)
        wrapper_class = body_class.group(1) if body_class else ""
    else:
        content = html
        wrapper_class = ""
        
    jsx = convert_to_jsx(content)
    
    if is_light:
        # prefix arbitrary light classes to avoid clashing if possible, or just wrap in 'light-theme' css scope
        # but for now, we just output it as is
        pass
    
    out = f"""import React from 'react';\n\nconst {comp_name} = () => {{\n  return (\n    <div className="{{`stitch-generated min-h-screen ${{'{wrapper_class}'}}`}}">\n      <style>{{`\n        .glass-panel {{ backdrop-filter: blur(20px); background: rgba(25, 37, 64, 0.6); }}\n        .glassmorphism {{ backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }}\n      `}}</style>\n      {jsx}\n    </div>\n  );\n}};\n\nexport default {comp_name};"""
    
    with open(f"src/pages/{comp_name}.tsx", 'w', encoding='utf-8') as f:
        f.write(out)
    print(f"Created {comp_name}.tsx")
