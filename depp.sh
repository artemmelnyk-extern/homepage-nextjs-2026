#!/bin/bash

HOST="ftp.cluster129.hosting.ovh.net"
USER="melnyka"
LOCAL_DIR="./out"
REMOTE_DIR="/www"

# Prompt for the password
read -sp "Enter FTP password: " PASS
echo

if [ -z "$PASS" ]; then
    echo "Error: Password cannot be empty."
    exit 1
fi

lftp -e "mirror -R $LOCAL_DIR $REMOTE_DIR; quit" -u $USER,$PASS $HOST