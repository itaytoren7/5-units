#!/bin/bash
# Builds the next video voices once a day, in script order, until Gemini's daily quota is used up,
# then runs the pronunciation check on every sub-chapter it finished. Run by launchd at 10:05
# (~/Library/LaunchAgents/com.5units.video-voices.plist); the log is tools/video/.cache/daily.log.
# The key is read from the podcast's .env at run time; it is never written anywhere else.
export PATH=/usr/local/bin:/usr/bin:/bin
cd "$(dirname "$0")/../.." || exit 1
LOG=tools/video/.cache/daily.log
mkdir -p tools/video/.cache
GEMINI_API_KEY=$(sed -n 's/^GEMINI_API_KEY=//p' "/Users/big_toren/5 Units/tools/podcast/.env" | tr -d "\"' ")
export GEMINI_API_KEY

missing() { npm run -s build:video "$1" -- --dry 2>&1 | grep -oE '[0-9]+ to synthesize' | grep -oE '^[0-9]+'; }

{
  echo "=== $(date '+%Y-%m-%d %H:%M')"
  done_today=()
  for s in 1a 1b 1c 1d 2a 2b 2c 3a 3b 3c 3d 4a 4b 5a 5b 5c 6a 6b 6c 6d 6e 6f 7a 7b 7c 8a 8b 8c 9a 9b 9c 9d 10a 10b; do
    [ "$(missing "$s")" = "0" ] && continue
    npm run -s build:video "$s" 2>&1 | grep -E '→|quota|rror|402|kept, listen' | grep -v '^\s*at ' | cut -c1-200
    if [ "$(missing "$s")" = "0" ]; then done_today+=("$s"); else echo "stopped at $s ($(missing "$s") lines left)"; break; fi
  done
  for s in "${done_today[@]}"; do
    echo "--- listen $s"
    npm run -s listen:video "$s" 2>&1 | grep -v ': ok$' | grep -vE '^\s+at |retrying in' | cut -c1-200 | tail -15
  done
  [ ${#done_today[@]} -eq 0 ] && echo "nothing finished today"
} >> "$LOG" 2>&1
