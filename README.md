# TyrePlex Full-Stack Developer Assignment

This repo contains:
- `backend-nestjs/` (NestJS + Redis OTP + MySQL + Kafka logging)
- `frontend-nextjs/` (Next.js UI: Login, Create Order, Order History)
- `legacy-php/` (Bonus PHP order summary page)

## Quick Start (Local)
### Requirements
- Node 18+
- Redis 6+
- MySQL 8+ (db: `tyreplex`)
- Kafka (broker reachable at `localhost:9092`)
- (Optional) PHP 8+

### 1) Backend
```
cd backend-nestjs
cp .env.example .env
npm install
npm run start:dev
```

### 2) Frontend
```
cd frontend-nextjs
cp .env.example .env.local
npm install
npm run dev
```

### 3) Optional PHP
```
cd legacy-php
php -S localhost:8080
# open http://localhost:8080/order_summary.php?order_id=1&token=YOUR_JWT
```

## Kafka
Topic: `orders`
Sample message:
```json
{ "order_id": 101, "timestamp": 1725345600000 }
```

## Notes
- **Redis** is used for OTP storage with TTL=300s.
- **JWT** required for `/orders` APIs. Use the OTP flow to get a token.
- **TypeORM** `synchronize=true` creates the `orders` table automatically.


## IF kafka not connect then order creation take time because on order creation it first tries to connect with kafka to store data in it.