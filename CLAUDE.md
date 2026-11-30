# PROJECT GUIDE — ENTERPRISE REAL ESTATE PLATFORM (PHƯƠNG ÁN B)

## 1. Core Principles
- **Mô hình**: Doanh nghiệp trung gian điều phối giao dịch. Member tạo nguồn cung (đăng tin), Doanh nghiệp quản lý nguồn cầu (khách mua) và phân công Sales.
- **Bảo mật PII**: TUYỆT ĐỐI KHÔNG công khai số điện thoại, email, Zalo, QR code hay giấy tờ của chủ nhà trên giao diện công khai.
- **Backend là nguồn kiểm soát**: Quyền hạn, bảo mật và logic trạng thái được quyết định ở Backend NestJS.

## 2. Monorepo Architecture
- `apps/web`: Next.js (Khách hàng công khai + Member Dashboard)
- `apps/admin`: React + Vite (Admin Dashboard: Duyệt tin, CRM, phân công Lead, nhân sự, hoa hồng)
- `apps/api`: NestJS + PostgreSQL + Prisma (Modular Monolith)
- `packages/ui`: Shared UI Design System
- `packages/contracts`: Shared DTOs, Enums, API Contracts
- `packages/api-client`: Typed API client
- `packages/config`: Shared ESLint, TSConfig, Tailwind config

## 3. Mandatory AI Workflow
1. Luôn đọc PRD & Contracts trước khi code.
2. Giữ nguyên ranh giới module; không phá vỡ tính đúng đắn của nghiệp vụ.
3. Chạy typecheck, lint và test trước khi báo cáo hoàn tất.
