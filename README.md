# Inventory API — CSC418 DevOps Final Lab

**Zain Ali — SP23-BSE-165**

Simple Node.js/Express Inventory API running on port 3000.

| Method | Endpoint  | Description |
|--------|-----------|-------------|
| GET    | /health   | Returns `{ "status": "ok" }` |
| POST   | /stock    | Body `{ "quantity": 50, "sold": 20 }` → `{ "remaining": 30 }` (400 on invalid input) |

```bash
npm install
npm test
docker build -t inventory-api .
docker run -p 3000:3000 inventory-api
```
