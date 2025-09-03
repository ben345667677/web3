@echo off
echo Deploying Enhanced DevLearn Hub Database...

echo Copying enhanced database schema...
docker cp database/enhanced_init.sql ss-db-1:/tmp/enhanced_init.sql

echo Running enhanced database initialization...
docker exec ss-db-1 mysql -u root -proot_password devlearn_db -e "source /tmp/enhanced_init.sql"

echo Enhanced database deployed successfully!
pause
