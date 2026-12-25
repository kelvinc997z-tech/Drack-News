set -e
mkdir -p out
node_modules/.bin/remotion still src/index.ts Cover out/cover.jpg --browser-executable=/usr/bin/chromium --overwrite --log=error
convert out/cover.jpg -gravity Center -crop 1080x1440+0+0 +repage out/grid.jpg
node_modules/.bin/remotion render src/index.ts Film out/reel.mp4 --browser-executable=/usr/bin/chromium --concurrency=3 --crf=18 --log=warn
