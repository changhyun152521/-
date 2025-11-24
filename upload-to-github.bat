@echo off
chcp 65001 >nul
echo GitHub에 업로드 중...

git init
git add .
git commit -m "Initial commit: 이창현수학 홈페이지"
git branch -M main
git remote add origin https://github.com/changhyun152521/-.git
git push -u origin main

pause


