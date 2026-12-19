#!/usr/bin/env bash
# Instala el sitio de El Diablo de Río Sucio en un VPS con Nginx.
# Funciona en Ubuntu/Debian (apt) y AlmaLinux/Rocky/RHEL (dnf/yum).
# No borra otros sitios: solo agrega la configuración de eldiabloderiosucio.
#
# Uso (desde la carpeta que contiene index.html):
#   sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.duckdns.org
#   sudo bash tools/vps/instalar_vps.sh eldiabloderiosucio.com www.eldiabloderiosucio.com
#
# Después de que el DNS apunte al VPS, activar HTTPS:
#   sudo certbot --nginx -d eldiabloderiosucio.com -d www.eldiabloderiosucio.com --redirect -m diabloderiosucio@gmail.com --agree-tos --no-eff-email

set -euo pipefail

DOMINIO="${1:-}"
DOMINIO_ALT="${2:-}"
EMAIL="diabloderiosucio@gmail.com"
DESTINO="/var/www/eldiabloderiosucio"
ORIGEN="$(cd "$(dirname "$0")/../.." && pwd)"
NOMBRE_CONF="eldiabloderiosucio.conf"

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "ERROR: ejecuta el script con sudo."
  exit 1
fi
if [[ -z "$DOMINIO" ]]; then
  echo "Uso: sudo bash tools/vps/instalar_vps.sh dominio.com [www.dominio.com]"
  exit 1
fi
if [[ ! -f "$ORIGEN/index.html" ]]; then
  echo "ERROR: no encuentro $ORIGEN/index.html"
  exit 1
fi

# ---------- Detectar gestor de paquetes e instalar ----------
if command -v apt-get >/dev/null 2>&1; then
  GESTOR="apt"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update
  apt-get install -y nginx rsync unzip certbot python3-certbot-nginx
  CONF="/etc/nginx/sites-available/$NOMBRE_CONF"
  ENABLE="/etc/nginx/sites-enabled/$NOMBRE_CONF"
elif command -v dnf >/dev/null 2>&1 || command -v yum >/dev/null 2>&1; then
  GESTOR="dnf"
  DNF="$(command -v dnf || command -v yum)"
  "$DNF" install -y epel-release || true
  "$DNF" install -y nginx rsync unzip certbot python3-certbot-nginx
  CONF="/etc/nginx/conf.d/$NOMBRE_CONF"
  ENABLE=""
else
  echo "ERROR: no reconozco el gestor de paquetes (ni apt-get ni dnf/yum)."
  exit 1
fi

# ---------- Copiar el sitio ----------
mkdir -p "$DESTINO"
rsync -a --delete \
  --exclude '*.py' \
  --exclude '*.md' \
  --exclude '*.zip' \
  --exclude 'docs/' \
  --exclude 'tools/' \
  --exclude 'node_modules/' \
  --exclude '.shots/' \
  --exclude '.git/' \
  --exclude '.github/' \
  --exclude '.opencode/' \
  --exclude '.impeccable/' \
  --exclude 'vps/' \
  --exclude '__pycache__/' \
  "$ORIGEN/" "$DESTINO/"
chown -R www-data:www-data "$DESTINO" 2>/dev/null || chown -R nginx:nginx "$DESTINO"
if command -v restorecon >/dev/null 2>&1; then
  restorecon -R "$DESTINO" || true
fi

# ---------- Configuración de Nginx ----------
SERVER_NAMES="$DOMINIO"
if [[ -n "$DOMINIO_ALT" ]]; then
  SERVER_NAMES="$DOMINIO $DOMINIO_ALT"
fi

cat > "$CONF" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $SERVER_NAMES;

    root $DESTINO;
    index index.html;

    location / {
        try_files \$uri \$uri/ =404;
    }

    location ~* \.(?:css|js|jpg|jpeg|png|gif|webp|svg|ico|mp3|woff2?)\$ {
        expires 7d;
        add_header Cache-Control "public";
        try_files \$uri =404;
    }

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
}
EOF

if [[ -n "$ENABLE" ]]; then
  ln -sf "$CONF" "$ENABLE"
fi

nginx -t
systemctl enable nginx
systemctl reload nginx 2>/dev/null || systemctl restart nginx

# ---------- Abrir puertos si hay firewall local ----------
if command -v ufw >/dev/null 2>&1 && ufw status | grep -q "Status: active"; then
  ufw allow 'Nginx Full' >/dev/null || true
fi
if command -v firewall-cmd >/dev/null 2>&1 && systemctl is-active --quiet firewalld; then
  firewall-cmd --permanent --add-service=http >/dev/null || true
  firewall-cmd --permanent --add-service=https >/dev/null || true
  firewall-cmd --reload >/dev/null || true
fi

echo
echo "OK ($GESTOR): sitio copiado en $DESTINO y Nginx recargado."
echo "Siguiente paso, cuando el DNS ya apunte a este VPS:"
if [[ -n "$DOMINIO_ALT" ]]; then
  echo "  sudo certbot --nginx -d $DOMINIO -d $DOMINIO_ALT --redirect -m $EMAIL --agree-tos --no-eff-email"
else
  echo "  sudo certbot --nginx -d $DOMINIO --redirect -m $EMAIL --agree-tos --no-eff-email"
fi
