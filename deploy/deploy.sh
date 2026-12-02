#!/usr/bin/env bash
# Ships the current commit to the EC2 server, builds it there and restarts it.
#   deploy/deploy.sh            deploy HEAD
# Only committed code is sent (git archive), never local files such as .env.
set -euo pipefail
HOST=${DEPLOY_HOST:-ubuntu@13.203.4.33}
KEY=${DEPLOY_KEY:-$HOME/.ssh/theprintmemory-key.pem}
cd "$(dirname "$0")/.."
REV=$(git rev-parse --short HEAD)
[ -z "$(git status --porcelain --untracked-files=no)" ] || echo "note: uncommitted changes are not deployed"
SSH=(ssh -i "$KEY" -o ServerAliveInterval=15 "$HOST")

echo "→ uploading $REV"
git archive --format=tar.gz HEAD | "${SSH[@]}" 'cat > /tmp/app.tgz'
"${SSH[@]}" "REV=$REV bash -s" <<'REMOTE'
set -euo pipefail
NEW=/srv/theprintmemory/app.new
sudo rm -rf $NEW && sudo install -d -o tpm -g tpm $NEW
sudo -u tpm tar -xzf /tmp/app.tgz -C $NEW && rm /tmp/app.tgz
echo "$REV" | sudo -u tpm tee $NEW/REVISION >/dev/null
echo "→ installing and building on the server"
sudo -u tpm -H bash -c "cd $NEW && npm ci --no-audit --no-fund --loglevel=error && npm run build --silent >/dev/null 2>&1"

sudo test -f /etc/theprintmemory.env || { sudo install -m 640 -o root -g tpm /dev/null /etc/theprintmemory.env; }
sudo install -m 644 $NEW/deploy/theprintmemory.service /etc/systemd/system/theprintmemory.service
SITE=/etc/nginx/sites-available/theprintmemory
SNIP=/etc/nginx/snippets/theprintmemory-app.conf
# Keep the working nginx setup so a bad one can be put back.
sudo cp -a $SITE $SITE.bak 2>/dev/null || true; sudo cp -a $SNIP $SNIP.bak 2>/dev/null || true
sudo install -m 644 $NEW/deploy/nginx/app.conf $SNIP
if sudo test -f /etc/letsencrypt/live/theprintmemory.com/fullchain.pem; then
  sudo install -m 644 $NEW/deploy/nginx/site.conf $SITE
else
  sudo install -m 644 $NEW/deploy/nginx/bootstrap.conf $SITE
fi
sudo ln -sf $SITE /etc/nginx/sites-enabled/theprintmemory
sudo rm -f /etc/nginx/sites-enabled/default
if ! sudo nginx -t -q; then
  echo "✗ new nginx config is invalid; keeping the old one"
  sudo test -f $SITE.bak && sudo mv $SITE.bak $SITE; sudo test -f $SNIP.bak && sudo mv $SNIP.bak $SNIP
  exit 1
fi

echo "→ switching to $REV"
sudo rm -rf /srv/theprintmemory/app.prev
sudo test -d /srv/theprintmemory/app && sudo mv /srv/theprintmemory/app /srv/theprintmemory/app.prev
sudo mv $NEW /srv/theprintmemory/app
sudo systemctl daemon-reload
sudo systemctl enable -q theprintmemory
sudo systemctl restart theprintmemory
sudo systemctl reload nginx
for i in $(seq 1 30); do curl -fs -o /dev/null http://127.0.0.1:8787/api/health && break; sleep 1; done
curl -fs -o /dev/null http://127.0.0.1:8787/api/health && echo "✓ live: $REV" || { echo "✗ app did not start"; sudo journalctl -u theprintmemory -n 30 --no-pager; exit 1; }
REMOTE
