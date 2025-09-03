# 🐳 מדריך Docker מקיף

ברוכים הבאים למסלול הלמידה המקיף של Docker! קורס זה יקח אותך ממתחיל מוחלט למומחה Docker.

## 📋 סקירת הקורס

Docker הוא פלטפורמת קונטיינריזציה המאפשרת לך לארוז אפליקציות ותלותיהן לתוך קונטיינרים קלים וניידים. הקורס הזה מכסה את כל מה שאתה צריך לדעת כדי לשלוט ב-Docker.

### 🎯 מה תלמד:
- יסודות Docker וארכיטקטורה
- עבודה עם קונטיינרים ו-Images
- רשתות Docker ואחסון
- אפליקציות רב-קונטיינר עם Docker Compose
- אסטרטגיות פריסה בייצור
- שיטות עבודה מומלצות ואבטחה

## 🚀 דרישות מוקדמות

- ידע בסיסי בשורת פקודה
- הבנה של קונספטים פיתוח תוכנה
- מחשב עם Docker מותקן

## 📚 מודולי הקורס

### [🏗️ מודול 1: יסודות Docker](modules/fundamentals.md)
**משך זמן: 2-3 שעות**
- מה זה Docker ולמה הוא חשוב?
- התקנה והגדרה ראשונית
- ההבדל בין Docker למכונות וירטואליות
- ארכיטקטורת Docker

### [📦 מודול 2: עבודה עם קונטיינרים](modules/containers.md)
**משך זמן: 3-4 שעות**
- פקודות Docker בסיסיות
- הרצה וניהול קונטיינרים
- מעבר נתונים וחיבור פורטים
- ניטור קונטיינרים

### [🖼️ מודול 3: Docker Images](modules/images.md)
**משך זמן: 4-5 שעות**
- הבנת Docker Images
- יצירת Images מותאמים אישית
- כתיבת Dockerfile יעיל
- ניהול ושיתוף Images

### [🌐 מודול 4: רשתות Docker](modules/networking.md)
**משך זמן: 2-3 שעות**
- סוגי רשתות ב-Docker
- יצירת רשתות מותאמות אישית
- תקשורת בין קונטיינרים
- חיבור לרשתות חיצוניות

### [💾 מודול 5: ניהול נתונים](modules/data-management.md)
**משך זמן: 3-4 שעות**
- Docker Volumes
- Bind Mounts
- גיבוי ושחזור נתונים
- אסטרטגיות אחסון

### [🎼 מודול 6: Docker Compose](modules/compose.md)
**משך זמן: 4-5 שעות**
- מבוא ל-Docker Compose
- כתיבת קובצי docker-compose.yml
- ניהול אפליקציות רב-קונטיינר
- סביבות פיתוח ובדיקות

### [🚀 מודול 7: פריסה בייצור](modules/production.md)
**משך זמן: 3-4 שעות**
- Multi-stage builds
- אופטימיזציה לייצור
- בדיקות בריאות (Health checks)
- ניטור ולוגים

### [🏪 מודול 8: Docker Registry](modules/registry.md)
**משך זמן: 2-3 שעות**
- עבודה עם Docker Hub
- הקמת Registry פרטי
- ניהול גרסאות Images
- אבטחת Registry

### [🔍 מודול 9: ניטור ופתרון בעיות](modules/monitoring.md)
**משך זמן: 2-3 שעות**
- כלי ניטור קונטיינרים
- איתור וחקירת בעיות
- אופטימיזציית ביצועים
- לוגים ומטריקות

### [⚙️ מודול 10: Docker ב-CI/CD](modules/cicd.md)
**משך זמן: 2-3 שעות**
- שילוב Docker ב-pipelines
- אוטומציה עם GitHub Actions
- בדיקות אוטומטיות בקונטיינרים
- פריסה אוטומטית

## 🎯 פרויקטים מעשיים

במהלך הקורס תבצע מספר פרויקטים מעשיים:

### 📝 **פרויקט 1: קונטיינריזציה של אפליקציית Web**
- יצירת Dockerfile לאפליקציה פשוטה
- הרצה וניטור הקונטיינר
- הגדרת משתני סביבה
- הוספת בדיקות בריאות

### 🏗️ **פרויקט 2: אפליקציה רב-שירותית**
- בניית stack מלא עם Docker Compose
- אפליקציית web + מסד נתונים + cache
- רשתות וחיבורים בין שירותים
- ניהול נתונים ו-volumes

### 🚀 **פרויקט 3: CI/CD Pipeline**
- הקמת pipeline מלא
- בדיקות אוטומטיות בקונטיינרים
- סריקת אבטחה של Images
- פריסה לסביבות שונות

## 🔧 מדריך פתרון בעיות

### בעיות נפוצות ופתרונות

**הקונטיינר לא מתחיל:**
```bash
# בדיקת לוגי הקונטיינר
docker logs <container_id>

# בדיקת הגדרות הקונטיינר
docker inspect <container_id>

# בדיקה אם הפורט תפוס
netstat -tulpn | grep :8080
```

**כשלים בבניית Image:**
```bash
# בניה ללא cache
docker build --no-cache -t my-app .

# בדיקת syntax של Dockerfile
docker build --dry-run -t my-app .

# שימוש ב-base image אחר
FROM python:3.9-alpine
```

**בעיות רשת:**
```bash
# בדיקת הגדרות רשת
docker network ls
docker network inspect bridge

# בדיקת קישוריות בין קונטיינרים
docker exec -it container1 ping container2
```

## 📖 משאבים נוספים

### תיעוד רשמי
- [תיעוד Docker](https://docs.docker.com/)
- [תיעוד Docker Compose](https://docs.docker.com/compose/)
- [מדריך Dockerfile](https://docs.docker.com/engine/reference/builder/)

### שיטות עבודה מומלצות
- [Docker Best Practices](https://docs.docker.com/develop/best-practices/)
- [שיטות אבטחה](https://docs.docker.com/engine/security/)

### כלים והרחבות
- Docker Desktop
- הרחבת VS Code ל-Docker
- Portainer (ממשק גרפי)
- Watchtower (עדכונים אוטומטיים)

## ✅ רשימת בדיקה להשלמת הקורס

- [ ] התקנת Docker במערכת שלך
- [ ] הרצת הקונטיינר הראשון שלך
- [ ] יצירת Dockerfile מותאם אישית
- [ ] בניה ופרסום Image ל-Docker Hub
- [ ] הקמת אפליקציה רב-קונטיינר עם Compose
- [ ] הטמעת רשתות ואחסון נכון
- [ ] הוספת ניטור ובדיקות בריאות
- [ ] השלמת כל הפרויקטים המעשיים
- [ ] הקמת CI/CD pipeline עם Docker

**מזל טוב!** 🎉 השלמת את קורס Docker. כעת יש לך את הכישורים לקונטיינר אפליקציות, לנהל תשתית Docker ולהטמיע Docker בסביבות ייצור.

## 🚀 הצעדים הבאים

- למד Kubernetes לתזמור קונטיינרים
- חקור Docker Swarm לקלסטרינג
- למד ארכיטקטורת microservices
- התמחה בשיטות אבטחה מתקדמות
- תרום לפרויקטי Docker בקוד פתוח

---

**בהצלחה בלמידה!** 🐳

התחל את המסע שלך בשליטה ב-Docker ותהפוך למומחה קונטיינריזציה!