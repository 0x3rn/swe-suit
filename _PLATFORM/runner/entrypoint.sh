#!/bin/bash
# Unpack starter files from LAB_FILES (base64 JSON {path: content}) then open a shell.
cd /home/learner
if [ -n "$LAB_FILES" ]; then
  echo "$LAB_FILES" | base64 -d | python3 -c '
import json,sys,os
for p,c in json.load(sys.stdin).items():
    p=os.path.normpath(p)
    if p.startswith("..") or os.path.isabs(p): continue
    os.makedirs(os.path.dirname(p) or ".",exist_ok=True)
    open(p,"w").write(c)'
fi
[ -f README.txt ] && cat README.txt
exec bash
