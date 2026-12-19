#!/bin/bash
# vim: sw=2 ts=2 sts=2 et ai

source /assets/config.env

if MYSQL_PWD="$MYSQL_PASSWORD" mariadb --host="$NET_DOJO_MYSQL_IPV4" \
  --user="$MYSQL_USER" --database="$MYSQL_DATABASE" --execute='SELECT 1' >/dev/null 2>&1; then
  # Online
  exit 0
fi

# Starting
exit 60
