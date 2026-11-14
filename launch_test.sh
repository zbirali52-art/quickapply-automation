#!/bin/bash
# launch_test.sh - Launch Chrome with QuickApply extension and test form

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BROWSER=""

if command -v /usr/bin/google-chrome-stable &>/dev/null; then
  BROWSER="/usr/bin/google-chrome-stable"
elif command -v google-chrome &>/dev/null; then
  BROWSER="google-chrome"
elif command -v /usr/bin/brave-browser-stable &>/dev/null; then
  BROWSER="/usr/bin/brave-browser-stable"
else
  echo "No Chromium-based browser found."
  exit 1
fi

echo "Launching $BROWSER with QuickApply extension..."
"$BROWSER" --load-extension="$DIR" "file://$DIR/test-application.html" &
