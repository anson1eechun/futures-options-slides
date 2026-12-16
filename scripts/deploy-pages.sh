#!/bin/sh
# 把兩份簡報部署到 GitHub Pages（gh-pages 分支）。
# 用法：sh scripts/deploy-pages.sh
set -e
cd "$(dirname "$0")/.."

BASE=/futures-options-slides/
DECKS="trading-report stock-radar-report"
REMOTE=$(git remote get-url origin)
NAME=$(git config user.name)
EMAIL=$(git config user.email)
OUT=$(mktemp -d)

# 線上版不放學號：空字串會蓋過 .env.local
(cd trading-slides && VITE_STUDENT_ID= OPEN_SLIDE_BASE=$BASE npx open-slide build --out-dir "$OUT/site")

ID=$(sed -n 's/^VITE_STUDENT_ID=//p' trading-slides/.env.local 2>/dev/null || true)
if [ -n "$ID" ] && grep -rqF "$ID" "$OUT/site"; then
  echo "網站檔案裡有學號，停止部署。" >&2
  exit 1
fi

cd "$OUT/site"
cp index.html 404.html
for d in $DECKS; do
  for p in "s/$d" "s/$d/presenter" "s/$d/embed"; do
    mkdir -p "$p"
    cp index.html "$p/index.html"
  done
done
touch .nojekyll

if git ls-remote --exit-code --heads "$REMOTE" gh-pages >/dev/null; then
  git clone -q --no-checkout --single-branch --branch gh-pages "$REMOTE" "$OUT/pages"
else
  git init -q -b gh-pages "$OUT/pages"
  git -C "$OUT/pages" remote add origin "$REMOTE"
fi
export GIT_DIR="$OUT/pages/.git" GIT_WORK_TREE="$OUT/site"
git add -A
if git rev-parse -q --verify HEAD >/dev/null && git diff --cached --quiet HEAD; then
  echo "內容沒有變，不用部署。"
  exit 0
fi
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date +%Y-%m-%d)"
git push origin gh-pages
