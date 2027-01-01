#!/bin/bash
mkdir -p out
adb shell pm list packages | grep -i "chrome\|browser" > out/pk_$1.txt
sleep 15; adb install -r app.apk
adb shell 'echo "chrome --disable-fre --no-default-browser-check --no-first-run" > /data/local/tmp/chrome-command-line'; adb shell am set-debug-app --persistent com.android.chrome
adb logcat -c
for i in 1 2 3; do timeout 40 adb shell am start -W -n uz.lifechange.app/.LauncherActivity >> out/start_$1.txt 2>&1; sleep 25; adb exec-out screencap -p > out/s_$1_$i.png; done
adb logcat -d > /tmp/l.txt
grep -n -A60 "FATAL EXCEPTION" /tmp/l.txt | head -250 > out/crash_$1.txt
grep -i "lifechange\|TWA\|TrustedWeb" /tmp/l.txt | tail -150 > out/log_$1.txt
adb shell dumpsys package com.android.chrome | grep versionName >> out/pk_$1.txt
true
