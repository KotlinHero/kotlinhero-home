#!/usr/bin/env bash
# 把当前仓库构建并发布到 VPS（Cloudflare Tunnel 后面的静态服务）。
#
# 依赖：本机 pnpm、ssh，以及 ~/.ssh/config 里的 vps70（可用 DEPLOY_HOST 覆盖）。
# 服务器侧布局见 /opt/kotlinhero-home/README.md。
#
#   pnpm deploy            # 或 bash scripts/deploy.sh
set -euo pipefail

HOST="${DEPLOY_HOST:-vps70}"
REMOTE_DIR="${REMOTE_DIR:-/opt/kotlinhero-home}"
SITE_URL="${SITE_URL:-https://kotlinhero.tech/}"

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"

echo "==> 构建"
pnpm build

echo "==> 上传到 $HOST:$REMOTE_DIR/dist"
ssh "$HOST" "mkdir -p '$REMOTE_DIR/dist'"
tar -czf - -C dist . | ssh "$HOST" "tar -xzf - -C '$REMOTE_DIR/dist'"

# 清掉 7 天前的旧 hash 资源；当前版本刚解压，不受影响
ssh "$HOST" "find '$REMOTE_DIR/dist/assets' -type f -mtime +7 -delete 2>/dev/null || true"

echo "==> 健康检查"
code="$(curl -sS -o /dev/null -w '%{http_code}' -m 20 "$SITE_URL")"
echo "    $SITE_URL -> $code"
[ "$code" = "200" ]
