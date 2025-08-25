@echo off
echo Refreshing Maven project...
call mvnw.cmd clean
call mvnw.cmd dependency:resolve
call mvnw.cmd compile
echo Project refresh complete!
pause 