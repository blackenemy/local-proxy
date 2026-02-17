# Local API Proxy

API Proxy Server ที่ใช้สำหรับ Development ด้วย PM2 (ไม่ใช้ Docker)

## 📋 Requirements

- Node.js v18+
- PM2 global installation

## 🚀 Quick Start

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. เริ่มต้น Proxy ด้วย PM2

```bash
pm2 start ecosystem.config.cjs --only local-proxy
```

### 3. ตรวจสอบสถานะ

```bash
pm2 status
pm2 logs local-proxy
```

## 📝 Environment Variables

### Development (.env)

```
NODE_ENV=development
PORT=8080
AUTH_SERVICE=http://host.docker.internal:5001/auth/v1
STORAGE_SERVICE=http://host.docker.internal:4002/storage/v1
... (อื่นๆ)
```

### Production (.env.production)

```
NODE_ENV=production
PORT=8080
AUTH_SERVICE=http://localhost:5001/auth/v1
... (ใช้ localhost แทน host.docker.internal)
```

## 🔄 PM2 Commands

| คำสั่ง                            | คำอธิบาย            |
| --------------------------------- | ------------------- |
| `pm2 start ecosystem.config.cjs`  | เริ่มต้น proxy      |
| `pm2 restart local-proxy`         | รีสตาร์ท proxy      |
| `pm2 stop local-proxy`            | หยุด proxy          |
| `pm2 delete local-proxy`          | ลบ process          |
| `pm2 logs local-proxy`            | ดู logs             |
| `pm2 logs local-proxy --lines 50` | ดู 50 บรรทัดล่าสุด  |
| `pm2 startup`                     | ตั้ง auto-start บูต |
| `pm2 save`                        | บันทึก config       |

## 🐳 ไม่ใช้ Docker แล้ว

หากต้องการลบ Docker files:

```bash
rm docker-compose.yml Dockerfile
```

## 🔗 Endpoints

- `/auth/v1` → http://host.docker.internal:5001/auth/v1
- `/storage/v1` → http://host.docker.internal:4002/storage/v1
- `/appointment-bc/v1` → http://host.docker.internal:6003/appointment-bc/v1
- `/system-admin-bc/v1` → http://host.docker.internal:4008/system-admin-bc/v1
- `/opd-bc/v1` → http://host.docker.internal:4001/opd-bc/v1
- `/iam/v1` → http://host.docker.internal:5003/iam/v1
- `/emr-bc/v1` → http://host.docker.internal:4000/emr-bc/v1
- `/masters/v1` → http://host.docker.internal:6001/masters/v1
- `/admission-center-bc/v1` → http://host.docker.internal:4012/admission-center-bc/v1

## 📊 Architecture

```
Client Request (localhost:8080)
        ↓
   Express + PM2
        ↓
  Proxy Middleware
        ↓
Backend Services (host.docker.internal)
```

## 🛠️ Troubleshooting

### Port 8080 ถูกใช้งาน

```bash
lsof -i :8080
kill -9 <PID>
```

### เปลี่ยน environment variables

1. แก้ไข `.env` หรือ `.env.production`
2. รันคำสั่ง: `pm2 restart local-proxy --update-env`

### ดู error logs

```bash
pm2 logs local-proxy --err
```

---

**Created**: Feb 17, 2026
**Updated**: Using PM2 instead of Docker
