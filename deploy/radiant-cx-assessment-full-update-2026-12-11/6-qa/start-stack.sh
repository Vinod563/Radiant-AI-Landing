#!/bin/bash
S=/private/tmp/claude-502/s/253754393411/scratchpad
P=/Users/raimaghosh/Documents/Radiant-AI-Landing/deploy/radiant-cx-assessment-full-update-2026-12-11
python3 -I $P/6-qa/smtp_sink.py 2525 $S/qa/mail $S/qa/cert.pem $S/qa/key.pem > $S/qa/smtp.log 2>&1 &
cd $S/reltree/outputs/radiant-chat-api
env PORT=3001 GOOGLE_AI_API_KEY=qa-dummy-not-used ADMIN_USERNAME=qa \
  ADMIN_PASSWORD_HASH='$2a$10$qaqaqaqaqaqaqaqaqaqaqeqaqaqaqaqaqaqaqaqaqaqaqaqaqaqa' ADMIN_PATH=/qa-admin \
  JWT_SECRET=qa-only SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_USER=qa SMTP_PASS=qa \
  MAIL_FROM='Radiant Digital <connect@radiant.digital>' NODE_TLS_REJECT_UNAUTHORIZED=0 \
  FRONTEND_URL=http://127.0.0.1:8088 node index.js > $S/qa/api.log 2>&1 &
/usr/sbin/httpd -f $S/apache/httpd.conf -DFOREGROUND &
wait
