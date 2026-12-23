#!/bin/sh
# Publish a new version: bumps ?v=1 on every script in index.html, the offline cache name in sw.js,
# and version.json, which open apps check so they reload onto the new version by themselves.
# Run from the repo root after changing app files:   sh tools/bump.sh
set -e
V=$(grep -o '?v=1[0-9]*' index.html | head -1 | cut -d= -f2); N=$((V + 1))
sed -i "s/?v=1$V/?v=1$N/g" index.html
C=$(grep -o 'learn-greek-shell-v1[0-9]*' sw.js | grep -o '[0-9]*$')
sed -i "s/learn-greek-shell-v1$C/learn-greek-shell-v$((C + 1))/" sw.js
printf '{ "v": %s }\n' "$N" > version.json
echo "version $N"
