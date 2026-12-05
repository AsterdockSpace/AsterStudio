#!/usr/bin/env bash
# 把官网部署到服务器：本地构建，rsync 传到 releases/<提交号>，把 Nginx 的站点根目录切过去并重新加载。
#
#   tool/deploy.sh             构建并部署当前提交
#   tool/deploy.sh --dry-run   只构建并列出要传的文件，不动服务器
#
# 配置写在环境变量里，或写在 tool/deploy.env（不进仓库）：
#   DEPLOY_HOST   登录服务器用的 用户@主机，必填
#   DEPLOY_KEY    SSH 私钥的路径；不填就按本机的 ssh 配置
#   DEPLOY_ROOT   服务器上放各个版本的目录，默认 /var/www/asterdock/releases
#   DEPLOY_CONF   Nginx 的站点配置，默认 /etc/nginx/conf.d/asterdock-site.conf
#
# 每个版本单独一个目录，旧版本留着：回退时把配置里的 root 改回旧目录再 `nginx -s reload`。
# 切换之前的配置另存一份在 /etc/nginx/asterdock-site.before-<提交号>.bak。服务器上要装有 rsync。
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
repo=$(cd "$here/.." && pwd)
[ -f "$here/deploy.env" ] && . "$here/deploy.env"

host=${DEPLOY_HOST:?请设置 DEPLOY_HOST（用户@主机），或写在 tool/deploy.env 里}
root=${DEPLOY_ROOT:-/var/www/asterdock/releases}
conf=${DEPLOY_CONF:-/etc/nginx/conf.d/asterdock-site.conf}
dry=""
[ "${1:-}" = "--dry-run" ] && dry=1

ssh_options=(-o BatchMode=yes -o ConnectTimeout=10 -o LogLevel=ERROR)
[ -n "${DEPLOY_KEY:-}" ] && ssh_options+=(-i "$DEPLOY_KEY" -o IdentitiesOnly=yes)

cd "$repo"
if [ -n "$(git status --porcelain -- apps/web LICENSE)" ]; then
  echo "apps/web 里有没提交的改动：版本目录按提交号命名，请先提交。" >&2
  exit 1
fi
release=$(git rev-parse --short HEAD)

echo "==> 构建 $release"
(cd apps/web && pnpm install --frozen-lockfile --silent && pnpm build)

# 按内容比对（构建每次都会刷新文件时间）：与线上版本内容相同的文件在服务器上直接硬链接，不重传
flags=(-rlpz --checksum --delete --chmod=D755,F644 --link-dest=../current)
if [ -n "$dry" ]; then
  echo "==> 试运行：以下文件会传到 $host:$root/$release/"
  rsync "${flags[@]}" --dry-run --itemize-changes -e "ssh ${ssh_options[*]}" apps/web/dist/ LICENSE "$host:$root/$release/"
  exit 0
fi

echo "==> 传到 $host:$root/$release/"
ssh "${ssh_options[@]}" "$host" "mkdir -p '$root'"
rsync "${flags[@]}" -e "ssh ${ssh_options[*]}" apps/web/dist/ LICENSE "$host:$root/$release/"

echo "==> 切换 Nginx"
ssh "${ssh_options[@]}" "$host" "set -e
  test -f '$root/$release/index.html'
  cp '$conf' /etc/nginx/asterdock-site.before-$release.bak
  sed -i 's#$root/[0-9a-zA-Z._-]*#$root/$release#g' '$conf'
  if ! nginx -t 2>/dev/null; then
    cp /etc/nginx/asterdock-site.before-$release.bak '$conf'
    echo 'Nginx 配置检查没过，已恢复原配置' >&2
    exit 1
  fi
  systemctl reload nginx
  ln -sfn '$release' '$root/current'
  grep -n '$root/' '$conf'"

echo "==> 已部署 $release"
