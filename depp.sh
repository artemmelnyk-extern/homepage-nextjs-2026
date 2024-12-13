#!/bin/bash
HOST="ftp.cluster029.hosting.ovh.net"
USER="melnyka"
OVHFTPPASS="ARTEMMELNYKOVH22031981rrefx"
LOCAL_DIR="./out"
REMOTE_DIR="/www"

lftp -e "mirror -R $LOCAL_DIR $REMOTE_DIR; quit" -u $USER,$OVHFTPPASS $HOST