# NỀN TẢNG BẤT ĐỘNG SẢN DOANH NGHIỆP (PHƯƠNG ÁN B)

Dự án phát triển nền tảng giao dịch và môi giới bất động sản doanh nghiệp theo mô hình Monorepo + Modular Monolith.

## Cấu trúc dự án
- `apps/web`: Website khách hàng công khai & Member Dashboard (Next.js)
- `apps/admin`: Quản trị vận hành, kiểm duyệt tin & CRM nội bộ (React + Vite)
- `apps/api`: Backend API, Modular Monolith (NestJS + PostgreSQL + Prisma)
- `packages/ui`: Hệ thống UI components dùng chung
- `packages/contracts`: Data transfer objects, API specs, Enums dùng chung
- `packages/api-client`: Typed client gọi API
- `packages/config`: Cấu hình dùng chung (TypeScript, ESLint, Tailwind)
- `infrastructure/`: Docker, Nginx, backup và monitoring scripts

## Hướng dẫn cài đặt & Khởi chạy
```bash
# 1. Cài đặt dependencies
pnpm install

# 2. Khởi chạy môi trường phát triển
pnpm dev

# 3. Build toàn bộ dự án
pnpm build
```

## Tài liệu quy chuẩn
- [PRD & Kiến trúc hệ thống](docs/PRD_ARCHITECTURE.md)
- [Quy tắc làm việc cho AI Agent](AGENTS.md)
