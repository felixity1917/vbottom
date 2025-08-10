#!/bin/bash
set -e

EXTENSION_NAME="vbottom"
EXTENSION_VERSION="1.0"

# Ensure dist exists
mkdir -p dist

# Create the ZIP in dist/, excluding dist/ itself and package.sh
zip -r "dist/$EXTENSION_NAME-$EXTENSION_VERSION.zip" . -x "dist/*" "package.sh" ".git/*" ".gitignore"

echo "Dumped extension zip into dist/."
