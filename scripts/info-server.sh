#!/usr/bin/env bash
# info-server.sh — ringkasan kesehatan server Linux (EC2)
set -euo pipefail

LOG_FILE="${LOG_FILE:-$HOME/server-info.log}"

{
  echo "=== $(date '+%Y-%m-%d %H:%M:%S') ==="
  echo "Hostname : $(hostname)"
  echo "OS       : $(. /etc/os-release && echo "$PRETTY_NAME")"
  echo "Kernel   : $(uname -r)"
  echo "Uptime   : $(uptime -p)"
  echo "RAM      :"
  free -h | sed 's/^/  /'
  echo "Disk /   :"
  df -h / | sed 's/^/  /'
  if ss -ltn | grep -q ':80 '; then
    echo "Port 80  : LISTEN"
  else
    echo "Port 80  : tidak listen"
  fi
  echo
} | tee -a "$LOG_FILE"
