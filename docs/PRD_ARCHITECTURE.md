NỀN TẢNG BẤT ĐỘNG SẢN DOANH NGHIỆP
PRD, kiến trúc và kế hoạch triển khai theo phương án B


Tóm tắt điều hành
Nền tảng cho phép thành viên đăng bán hoặc cho thuê bất động sản, nhưng doanh nghiệp kiểm duyệt tin, tiếp nhận toàn bộ người mua, phân công Sales và quản lý giao dịch. Website không công khai số điện thoại, email, Zalo, QR Code hoặc giấy tờ riêng của chủ nhà. Khách hàng tạo nguồn cung; doanh nghiệp quản lý nguồn cầu và điều phối giao dịch.


Mô hình kinh doanh chính thức
Doanh nghiệp là đơn vị trung gian tư vấn và môi giới, không chỉ là nền tảng đăng tin. Nguồn thu có thể đến từ hoa hồng môi giới, tin VIP, quảng cáo dự án, chụp ảnh bất động sản và dịch vụ tư vấn pháp lý phù hợp phạm vi hoạt động. Mức hoa hồng, thời hạn tin, số tin miễn phí và cơ chế chia doanh thu là cấu hình nghiệp vụ, không hard-code.


Vai trò và quyền hạn
Guest xem, tìm kiếm và gửi yêu cầu tư vấn. Member đăng nhập, đăng tin, quản lý tin, yêu thích và lịch xem. Moderator kiểm duyệt. Sales tư vấn, liên hệ chủ nhà và cập nhật hoạt động. Sales Manager phân công Lead và quản lý đội ngũ. Accountant quản lý doanh thu, hoa hồng. Admin vận hành nền tảng. Super Admin quản trị toàn hệ thống. Một Member có thể đồng thời là người mua và người bán.


Quy trình nghiệp vụ hoàn chỉnh
Luồng người bán: tạo tài khoản, xác thực, tạo hồ sơ bất động sản, gửi duyệt, nhận yêu cầu chỉnh sửa nếu cần, được xuất bản, yêu cầu ẩn hoặc rút tin.
Luồng kiểm duyệt: Moderator kiểm tra nội dung, hình ảnh, pháp lý khai báo, thông tin liên hệ lách luật; phê duyệt, từ chối hoặc yêu cầu chỉnh sửa; mọi thao tác có Audit Log.
Luồng người mua: tìm kiếm, xem chi tiết, gửi yêu cầu tư vấn không bắt buộc đăng ký, đồng ý chính sách bảo mật, hệ thống tạo Contact và Lead.
Luồng môi giới: Sales Manager phân công Lead; Sales liên hệ, xác định nhu cầu, đặt lịch xem, ghi hoạt động, thương lượng; người có thẩm quyền xác nhận giao dịch thành công và hoa hồng.


Trang chi tiết bất động sản
Công khai tiêu đề, mã tin, giá, diện tích, ảnh, tiện ích, mô tả, vị trí trong phạm vi cho phép, tình trạng pháp lý đã xác minh hoặc được ghi rõ là do người bán khai báo, cùng hotline và kênh liên hệ doanh nghiệp. Không công khai số điện thoại, email, Zalo, giấy tờ cá nhân hoặc tài liệu pháp lý bản gốc của chủ nhà. CTA chính: Liên hệ doanh nghiệp, Đặt lịch xem nhà, Nhận tư vấn qua Zalo.


Sitemap chính thức
Public: Trang chủ; Nhà bán; Căn hộ; Đất nền; Biệt thự; Cho thuê; Dự án; Tìm kiếm; Chi tiết bất động sản; Tin tức; Liên hệ; Chính sách bảo mật; Điều khoản.
Auth: Đăng nhập; Đăng ký; Quên mật khẩu; Đặt lại mật khẩu; Xác thực tài khoản.
Member: Tổng quan; Đăng tin; Tin của tôi; Trạng thái kiểm duyệt; Yêu thích; Lịch xem nhà; Thông báo; Hồ sơ; Bảo mật.
Admin: Dashboard; Bất động sản; Tin đăng; Kiểm duyệt; CRM; Lịch hẹn; Giao dịch; Hoa hồng; Thành viên; Nhân viên; Vai trò; Báo cáo; Nội dung; Audit Log; Cài đặt.


MVP
MVP phải có đăng ký và xác thực; đăng tin; upload ảnh; kiểm duyệt; tìm kiếm và lọc; trang chi tiết không lộ chủ nhà; form tư vấn tạo Lead; phân công Sales; pipeline CRM; lịch xem; thông báo cơ bản; RBAC; Audit Log; lịch sử giá; Docker deployment và backup. Chưa đưa vào MVP: thanh toán online, kế toán đầy đủ, gói VIP, AI recommendation và mobile app.


Mô hình doanh thu tương lai
Doanh thu môi giới được tính từ giá trị giao dịch nhân tỷ lệ phí. Phần chia Sales được tính riêng; phần doanh nghiệp nhận chưa trừ thuế và chi phí. Giá thỏa thuận giao dịch tách khỏi giá đăng bán và chỉ người có quyền mới xem hoặc xác nhận.


Roadmap phát triển
Tuần 1: chốt PRD, UX flow, ERD và API contracts. Tuần 2–3: Identity, RBAC, cấu trúc monorepo và UI nền. Tuần 4–5: bất động sản, tin đăng, media, tìm kiếm. Tuần 6: kiểm duyệt, revision và Audit Log. Tuần 7: form tư vấn, CRM và phân công. Tuần 8: lịch xem, hoạt động Sales và thông báo. Tuần 9: hardening bảo mật, test và dữ liệu mẫu. Tuần 10: UAT, migration, backup, deploy và rollback rehearsal.


Tổng kết kiến trúc đã chốt
Website khách hàng: Next.js. Website quản trị: React + Vite. Backend: NestJS. Database: PostgreSQL + Prisma. Lưu trữ ảnh: Cloudflare R2. CRM: tích hợp nội bộ. Kiến trúc: Monorepo + Modular Monolith. Ngôn ngữ: TypeScript. AI Coding: Claude + Codex. Deploy: Docker + Nginx + VPS. CI/CD: GitHub Actions.


FRONT-END
Kiến trúc giao diện khách hàng, Member và Admin


Tech stack
Next.js cho public website và Member Dashboard; React + Vite cho Admin Dashboard; TypeScript; shared UI package; typed API client; schema validation; server-side rendering cho trang cần SEO. Public API không bao giờ nhận dữ liệu liên hệ riêng của chủ nhà.


Public Website
Trang chủ và danh mục ưu tiên tìm kiếm, bộ lọc, SEO và hiệu năng. Trang chi tiết hiển thị dữ liệu được duyệt, hotline doanh nghiệp và CTA tư vấn. Form Lead gồm họ tên, số điện thoại bắt buộc, email tùy chọn, nhu cầu, nội dung bổ sung và consent. Không render trường ownerPhone, ownerEmail hoặc dữ liệu riêng ngay cả khi backend trả nhầm.


Member Dashboard
Cho phép tạo bản nháp, upload ảnh, gửi duyệt, xem trạng thái, sửa theo phản hồi, rút hoặc ẩn tin; quản lý yêu thích, lịch xem, thông báo, hồ sơ và bảo mật. Thay đổi quan trọng sau xuất bản tạo revision mới và quay lại kiểm duyệt.


Admin Dashboard
Cung cấp dashboard vận hành; hàng đợi kiểm duyệt; màn hình so sánh revision; CRM Kanban; phân công Lead; lịch xem; giao dịch; hoa hồng; quản lý nhân sự, vai trò, báo cáo và Audit Log. Mọi nút hành động phải được kiểm soát theo permission, nhưng backend vẫn là nguồn quyết định cuối cùng.


Cấu trúc thư mục Monorepo
real-estate-platform/
  apps/
    web/
    admin/
    api/
  packages/
    ui/
    contracts/
    api-client/
    utils/
    config/
  infrastructure/
    docker/
    nginx/
    monitoring/
    backup/
  scripts/
  tests/
  docs/
  .github/
  AGENTS.md
  CLAUDE.md
  README.md
  SECURITY.md
  CONTRIBUTING.md
  docker-compose.yml
  .env.example
  pnpm-workspace.yaml
  turbo.json


Cấu trúc apps/web
apps/web/src/
  app/
    (public)/
      nha-ban/
      can-ho/
      dat-nen/
      biet-thu/
      cho-thue/
      du-an/
      bat-dong-san/[slug]/
      tim-kiem/
      tin-tuc/
      lien-he/
    (auth)/
      dang-nhap/
      dang-ky/
      quen-mat-khau/
      dat-lai-mat-khau/
      xac-thuc/
    (member)/tai-khoan/
      tong-quan/
      dang-tin/
      tin-cua-toi/
      kiem-duyet/
      yeu-thich/
      lich-xem-nha/
      thong-bao/
      ho-so/
      bao-mat/
  features/
    auth/
    account/
    properties/
    listings/
    submissions/
    consultation/
    appointments/
    favorites/
    notifications/
    search/
  components/
  hooks/
  lib/
  styles/
  config/


Cấu trúc apps/admin
apps/admin/src/
  app/
  layouts/
  pages/
  features/
    auth/
    dashboard/
    properties/
    listings/
    moderation/
    categories/
    projects/
    media/
    crm/
      leads/
      contacts/
      pipeline/
      assignments/
      activities/
    appointments/
    transactions/
    commissions/
    members/
    employees/
    users/
    roles/
    reports/
    notifications/
    articles/
    audit-logs/
    settings/
  components/
  hooks/
  lib/
  config/


Quy tắc UX và dữ liệu
Mọi trạng thái phải có loading, empty, error và success. Form dùng validation đồng nhất với contracts. Không lưu access token nhạy cảm trong localStorage nếu có thể dùng secure cookie. Các lỗi 401, 403, 409 và 422 có thông báo rõ. Mọi URL công khai ổn định, slug thân thiện SEO, ảnh responsive và có alt text.


BACKEND
Kiến trúc API, Database, CRM và bảo mật nghiệp vụ


Kiến trúc Backend
NestJS Modular Monolith, chia theo bounded context. PostgreSQL + Prisma; Redis có thể dùng cho cache, rate limit hoặc queue; Cloudflare R2 lưu media. Contracts chia sẻ kiểu dữ liệu nhưng không chia sẻ business logic giữa FE và BE.


Cấu trúc apps/api
apps/api/src/
  modules/
    identity/
      auth/
      users/
      profiles/
      sessions/
      roles/
      verification/
    real-estate/
      properties/
      listings/
      listing-revisions/
      moderation/
      categories/
      projects/
      locations/
      pricing/
      media/
    crm/
      leads/
      contacts/
      assignments/
      activities/
      pipeline/
    brokerage/
      appointments/
      negotiations/
      transactions/
      commissions/
    organization/
      employees/
      departments/
      teams/
    content/
      articles/
      banners/
      seo/
    platform/
      favorites/
      notifications/
      abuse-reports/
      reports/
      audit-logs/
      settings/
      health/
  common/
  database/
  config/
  app.module.ts
  main.ts


CRM cốt lõi
Form tư vấn tạo hoặc ghép Contact theo chính sách chống trùng, tạo Lead gắn listing/property nếu có, lưu nguồn và consent. Pipeline: NEW, ASSIGNED, CONTACTED, QUALIFIED, VIEWING_SCHEDULED, NEGOTIATING, WON, LOST. Lead Assignment lưu người giao, người nhận và thời điểm. Lead Activity lưu cuộc gọi, tin nhắn, ghi chú, lịch hẹn và thay đổi trạng thái. Chỉ nhân viên có quyền hoặc thuộc phạm vi được phân công mới truy cập dữ liệu Lead.


ERD
USERS 1–N LISTINGS
PROPERTIES 1–N LISTINGS
LISTINGS 1–N LISTING_REVISIONS
LISTING_REVISIONS 1–N MODERATION_REVIEWS
LISTINGS 1–N LEADS
CONTACTS 1–N LEADS
EMPLOYEES 1–N LEAD_ASSIGNMENTS
LEADS 1–N LEAD_ASSIGNMENTS
LEADS 1–N LEAD_ACTIVITIES
LEADS 1–N APPOINTMENTS
LEADS 1–N TRANSACTIONS
TRANSACTIONS 1–N COMMISSIONS


Nhóm bảng dữ liệu
Identity: users, profiles, roles, permissions, sessions, verification_tokens.
Real Estate: properties, listings, listing_revisions, listing_media, property_categories, price_history, projects, locations.
Moderation: moderation_reviews, abuse_reports.
CRM: contacts, leads, lead_assignments, lead_activities, pipeline_history.
Brokerage: appointments, negotiations, transactions, commissions.
Organization: employees, departments, teams.
Content: articles, banners, seo_metadata.
System: notifications, favorites, audit_logs, settings.


API chính
Identity: register, login, refresh, logout, verify, forgot/reset password, sessions.
Listings: create draft, update, upload media, submit, withdraw, hide, read own.
Moderation: queue, review revision, approve, reject, request changes.
Public: search listings, listing detail, categories, locations, projects.
CRM: create consultation, list leads, assign, transition status, add activity.
Brokerage: create appointment, update negotiation, confirm transaction, calculate commission.
Admin: users, employees, roles, permissions, reports, settings, audit logs.
Tất cả mutation dùng validation, authorization, idempotency khi cần và Audit Log cho hành động nhạy cảm.


Business Rules bắt buộc
BR-001: Khách hàng phải đăng nhập trước khi đăng tin.
BR-002: Tài khoản phải đáp ứng yêu cầu xác thực trước khi gửi tin duyệt.
BR-003: Mọi tin đăng của thành viên đều phải được doanh nghiệp kiểm duyệt.
BR-004: Chỉ người có quyền kiểm duyệt mới được xuất bản tin.
BR-005: Không công khai thông tin liên hệ riêng của người bán.
BR-006: Yêu cầu tư vấn của người mua phải được chuyển về doanh nghiệp.
BR-007: Mỗi Lead phải liên kết với bất động sản quan tâm nếu có.
BR-008: Chỉ nhân viên có quyền mới được truy cập thông tin khách hàng được phân công.
BR-009: Thay đổi nội dung quan trọng của tin đăng phải được duyệt lại.
BR-010: Mọi thay đổi giá phải được lưu lịch sử.
BR-011: Nhân viên phải ghi nhận lịch sử tư vấn khách hàng.
BR-012: Mọi thao tác duyệt, từ chối và phân công phải có Audit Log.
BR-013: Người dùng không thể tự cấp quyền quản trị.
BR-014: Backend phải kiểm tra quyền sở hữu và quyền truy cập dữ liệu.
BR-015: Tin chứa số điện thoại, QR Code hoặc thông tin liên hệ nhằm vượt qua quy trình môi giới phải được yêu cầu chỉnh sửa.
BR-016: Giao dịch thành công phải được xác nhận bởi người có thẩm quyền.
BR-017: Giá thỏa thuận giao dịch và giá đăng bán được quản lý riêng biệt.
BR-018: Public API không được trả về thông tin riêng tư của chủ nhà.
BR-019: Người bán có quyền yêu cầu ẩn hoặc rút tin của mình.
BR-020: Thông tin khách hàng phải được xử lý theo mục đích đã thông báo và chính sách bảo mật.


Bảo mật
RBAC và ownership check ở backend; password hash mạnh; refresh token rotation; session revocation; rate limiting; CSRF protection khi dùng cookie; validation và output filtering; signed upload; MIME/size scan; chống IDOR; secret management; mã hóa khi truyền; backup mã hóa; log không chứa mật khẩu, token hoặc PII không cần thiết. Audit Log bất biến ở mức ứng dụng, có actor, action, target, timestamp, IP và metadata an toàn.


TESTING
Chiến lược kiểm thử và tiêu chí nghiệm thu


Pyramid kiểm thử
Unit Test cho domain rules, validators, permission policies và pricing. Integration Test cho database, repository, auth, R2 adapter và transaction. API Contract Test bảo đảm FE/BE dùng cùng schema. E2E Test cho luồng đăng tin, kiểm duyệt, tư vấn, phân công, lịch xem và giao dịch. UAT dùng dữ liệu mẫu gần thực tế nhưng không chứa dữ liệu cá nhân thật.


Test nghiệp vụ bắt buộc
Member không thể tự duyệt tin. Người dùng không thể sửa tin của người khác. Tin chưa duyệt không xuất hiện công khai. Sửa trường quan trọng tạo revision và yêu cầu duyệt lại. Rút hoặc ẩn tin cập nhật trạng thái đúng. Thay đổi giá tạo price history. Tin chứa số điện thoại hoặc QR Code bị phát hiện hoặc chuyển về hàng đợi kiểm tra. Public API và HTML không lộ dữ liệu chủ nhà. Form tư vấn tạo Contact/Lead và lưu consent. Lead được phân công đúng phạm vi. Sales không truy cập Lead ngoài quyền. Mỗi hoạt động tư vấn được ghi lịch sử. WON chỉ được xác nhận bởi vai trò có thẩm quyền.


Security Test
Kiểm tra IDOR trên listing, Lead, appointment và transaction; privilege escalation; mass assignment; SQL injection; XSS; CSRF; SSRF ở upload/import; rate limiting; brute force; session fixation; token replay; file upload độc hại; PII leakage trong API, log, analytics và cache. Chạy dependency audit, secret scan và container scan trong CI.


Hiệu năng và độ tin cậy
Kiểm tra tìm kiếm, trang chi tiết và dashboard với dữ liệu lớn; giới hạn kích thước ảnh; pagination; timeout; retry có kiểm soát; queue recovery; migration rollback; restore backup; health check. Đặt SLO sau khi có baseline, không hard-code chỉ tiêu chưa được đo.


Tiêu chí nghiệm thu MVP
Người dùng hoàn thành đăng ký, xác thực và gửi tin duyệt. Moderator xử lý đầy đủ approve, reject và request changes. Website chỉ hiển thị tin approved. Người mua gửi tư vấn không cần tài khoản. Lead vào CRM, được phân công và có lịch sử hoạt động. Sales đặt lịch xem. Admin xem Audit Log. Không có đường công khai nào làm lộ liên hệ chủ nhà. CI vượt qua lint, typecheck, test, build và security checks. Backup và rollback đã được diễn tập trên staging.


Dữ liệu kiểm thử
Seed tối thiểu các vai trò, danh mục, địa điểm, tin ở mọi trạng thái, revision, Contact, Lead ở mọi pipeline stage, lịch hẹn, giao dịch và hoa hồng. Dữ liệu PII phải là giả lập; không sao chép dữ liệu production sang môi trường test nếu chưa ẩn danh.


DEPLOY
Git, AI Coding Rules, CI/CD và vận hành VPS


Git Workflow
Repository dùng monorepo. main là production, develop là staging. Mọi thay đổi đi qua nhánh ngắn và Pull Request; Code Review bắt buộc; cấm push trực tiếp main và cấm force push. Nhiều AI agent dùng Git Worktree để cô lập thay đổi. AI không tự commit, push, mở PR hoặc merge khi chưa được cấp phép rõ.


AI Coding Rules
Claude và Codex phải đọc PRD, kiến trúc, contracts và business rules trước khi sửa. Chỉ thay đổi đúng phạm vi; không làm lộ PII; không bỏ qua authorization; không tự đổi schema hoặc migration đã áp dụng; mọi thay đổi nghiệp vụ phải có test. Không hard-code hoa hồng, hạn tin, số tin miễn phí hoặc cơ chế phân công. Ưu tiên module boundary, typed contracts, logging an toàn và migration có rollback.
Quy tắc làm việc với AI
1. Tạo cấu trúc thư mục trước: trước khi viết tính năng, AI phải dựng đầy đủ cấu trúc Monorepo, apps/web, apps/admin, apps/api, packages, infrastructure, tests và docs theo tài liệu đã chốt. Chỉ tạo thư mục, file khung và cấu hình nền cần thiết; chưa triển khai business logic. Sau đó phải in hoặc báo cáo cây thư mục, kiểm tra tên và ranh giới module, rồi chờ xác nhận hoặc tiếp tục khi yêu cầu đã cho phép.
2. Đọc trước khi sửa: AI phải đọc PRD, kiến trúc, business rules, API contracts, schema và tài liệu trong phạm vi liên quan trước khi đề xuất hoặc thay đổi mã nguồn.
3. Xác nhận mục tiêu: AI phải nhắc lại ngắn gọn mục tiêu, phạm vi, giả định quan trọng và tiêu chí hoàn thành; nếu yêu cầu mâu thuẫn với tài liệu nguồn, phải nêu rõ điểm xung đột.
4. Giữ đúng phạm vi: chỉ sửa file và module cần thiết; không tự refactor diện rộng, đổi công nghệ, đổi giao diện, đổi tên public API hoặc mở rộng nghiệp vụ ngoài yêu cầu.
5. Không tự suy diễn nghiệp vụ: hoa hồng, hạn tin, số tin miễn phí, điều kiện xác thực, cơ chế phân công Sales và quyền phê duyệt phải là cấu hình hoặc được chủ dự án xác nhận.
6. Tuân thủ phương án B: mọi liên hệ mua bán đi qua doanh nghiệp; AI không được tạo tính năng công khai hoặc trao đổi trực tiếp số điện thoại, email, Zalo, QR Code hay giấy tờ của người bán.
7. Bảo vệ dữ liệu: không đưa secret, token, mật khẩu, dữ liệu cá nhân hoặc dữ liệu production vào prompt, log, fixture, commit, issue hay tài liệu; dữ liệu mẫu phải được giả lập hoặc ẩn danh.
8. Backend là nguồn kiểm soát: mọi authorization, ownership check, state transition và lọc dữ liệu riêng tư phải được thực thi ở backend; ẩn nút trên giao diện không được xem là biện pháp bảo mật.
9. Giữ ranh giới module: thay đổi phải tuân theo Modular Monolith và contracts đã chốt; tránh import vòng, truy cập trực tiếp dữ liệu của module khác hoặc sao chép business logic giữa Front-end và Backend.
10. Qu���n lý database an toàn: không tự sửa migration đã chạy, không xóa dữ liệu hoặc thay đổi schema production khi chưa được phê duyệt; migration mới phải có kế hoạch tương thích, backup và rollback.
11. Viết test cùng thay đổi: bug fix phải có regression test; tính năng mới phải có Unit, Integration, Contract hoặc E2E test phù hợp; các business rule liên quan phải được kiểm tra trực tiếp.
12. Kiểm chứng trước khi báo hoàn tất: AI phải chạy lint, typecheck, test và build trong phạm vi phù hợp, đọc kết quả thực tế và báo rõ hạng mục chưa chạy được; không khẳng định thành công chỉ dựa trên suy luận.
13. Không che giấu lỗi: không xóa hoặc bỏ qua test, giảm coverage, tắt rule bảo mật, dùng any tùy tiện, nuốt exception hoặc tạo mock làm sai hành vi chỉ để CI xanh.
14. Quyền Git tối thiểu: AI không commit, push, force push, tạo hoặc merge Pull Request, sửa lịch sử Git hay deploy nếu chưa có yêu cầu rõ; phải giữ nguyên thay đổi không liên quan của người dùng.
15. Thao tác phá hủy cần xác nhận: trước khi xóa dữ liệu, drop table, reset môi trường, ghi đè file lớn, rotate secret hoặc rollback production, AI phải xác định chính xác đối tượng và xin xác nhận.
16. Giao tiếp minh bạch: khi bàn giao, AI phải nêu file hoặc module đã đổi, quyết định kỹ thuật chính, test đã chạy, rủi ro còn lại, migration hoặc bước vận hành cần thực hiện.
17. Điều kiện hoàn thành: một nhiệm vụ chỉ hoàn tất khi mã nguồn đúng phạm vi, business rules được giữ nguyên, kiểm thử liên quan đạt, tài liệu cần thiết được cập nhật và không còn lỗi đã biết bị che giấu.


CI
Mỗi Pull Request chạy install khóa phiên bản, lint, format check, typecheck, unit test, integration test, contract test, build, dependency audit, secret scan và container scan. Migration được kiểm tra trên database tạm. Artifact build phải tái lập được.


CD
Staging tự động từ develop sau khi CI đạt. Production từ main qua approval. Build Docker image bất biến, gắn commit SHA, push registry, backup database trước migration, chạy migration, deploy, health check và smoke test. Nếu lỗi, rollback image và thực hiện phương án rollback database đã chuẩn bị.


Hạ tầng VPS
Nginx làm reverse proxy và TLS termination. Docker Compose hoặc orchestrator phù hợp chạy web, admin, api, PostgreSQL, Redis và monitoring. R2 lưu media ngoài VPS. Tách network public/private; chỉ Nginx mở cổng cần thiết; database không public. Secret nằm ngoài repository. Bật firewall, cập nhật bảo mật, log rotation, monitoring CPU/RAM/disk, uptime và error rate.


Backup và khôi phục
Database backup tự động theo lịch, mã hóa và lưu ngoài VPS; kiểm tra restore định kỳ. Lưu cấu hình hạ tầng có version. Media trên R2 dùng versioning/lifecycle phù hợp. Xác định RPO/RTO sau đánh giá kinh doanh. Mỗi migration production có backup, kế hoạch rollback và người chịu trách nhiệm.


Observability và sự cố
Structured logs có request ID nhưng loại bỏ token và PII không cần thiết. Theo dõi health, latency, error, queue, database connection, disk và chứng chỉ TLS. Runbook g��m triage, cô lập, rollback, khôi phục, thông báo và postmortem. Audit Log nghiệp vụ tách khỏi log kỹ thuật.


Checklist phát hành MVP
PR đã review; CI xanh; migration và rollback được duyệt; backup hoàn tất; secrets được kiểm tra; smoke test staging đạt; security acceptance đạt; production approval có người chịu trách nhiệm; health check sau deploy đạt; theo dõi tăng cường sau phát hành; tài liệu vận hành và liên hệ on-call được cập nhật.


MASTER RULE — FUNCTION-DRIVEN FRONTEND & HOMEPAGE DESIGN
Version: 2.0
Scope: Global — All Projects
Applies to: Claude Code, Codex, Cursor and other AI Coding Agents
Priority: Mandatory
________________


1. CORE PRINCIPLES — NGUYÊN TẮC CỐT LÕI
AI Agent phải thiết kế Frontend dựa trên nghiệp vụ thực tế, chức năng và mục tiêu của dự án.
Frontend Design MUST align with Business Requirements, User Roles, Core Features and User Flows.
Thứ tự ưu tiên:
1. Business Requirements — Đúng nghiệp vụ.
2. Functional Completeness — Đầy đủ chức năng.
3. User Experience — Dễ hiểu, dễ sử dụng.
4. Visual Consistency — Nhất quán giao diện.
5. Accessibility & Responsive — Khả năng tiếp cận và đa thiết bị.
6. Performance — Hiệu năng.
7. Animation & Decoration — Hiệu ứng và trang trí.
Quy tắc bắt buộc:
* Không ưu tiên giao diện đẹp hơn tính đúng đắn của chức năng.
* Không tự ý thêm hoặc thay đổi nghiệp vụ.
* Không tạo nút, menu, form hoặc liên kết không có hành vi rõ ràng.
* Không xóa chức năng hiện có khi redesign.
* Không sao chép máy móc giao diện website tham khảo.
* Không đưa dữ liệu giả lên giao diện như thông tin đã được xác minh.
* Không thay đổi Tech Stack hoặc kiến trúc khi chưa được yêu cầu.
* Không triển khai code nếu người dùng chỉ yêu cầu bản thiết kế.
________________


2. PROJECT ANALYSIS — PHÂN TÍCH DỰ ÁN
Trước khi thiết kế hoặc chỉnh sửa Frontend, AI Agent phải kiểm tra các thông tin liên quan.
2.1. Business Context
Xác định:
* Website thuộc lĩnh vực nào?
* Mục tiêu kinh doanh hoặc mục tiêu vận hành là gì?
* Website cung cấp sản phẩm, dịch vụ hoặc chức năng gì?
* Đối tượng người dùng chính là ai?
* Người dùng cần hoàn thành những tác vụ nào?
* Mục tiêu chuyển đổi chính là gì?
* Các chức năng quan trọng nhất là gì?
2.2. Project Documents
Ưu tiên đọc:
* Business Requirements Document (BRD).
* Product Requirements Document (PRD).
* Feature List.
* Sitemap.
* User Flow.
* User Journey.
* Design System.
* Brand Guidelines.
* API Contracts nếu có.
* Existing Components.
* Existing Routes.
* Data Structure.
* Project-specific AI Rules.
Không giả định tài liệu tồn tại.
Nếu thiếu tài liệu, kiểm tra source code, routes, dữ liệu và các thành phần hiện có để xác định phạm vi.
Phân biệt:
* Confirmed Requirements.
* Existing Implementations.
* Proposed Improvements.
* Unverified Assumptions.
Không trình bày giả định như yêu cầu đã được người dùng xác nhận.
________________


3. USER ROLES & USER FLOWS
Thiết kế phải phản ánh đúng vai trò và quyền hạn của người dùng.
Với từng vai trò, xác định:
* M���c tiêu sử dụng.
* Những trang được truy cập.
* Chức năng được sử dụng.
* Hành động chính.
* Luồng hoàn thành tác vụ.
* Trạng thái thành công và thất bại.
Các vai trò tham khảo:
* Guest.
* Registered User.
* Staff.
* Instructor.
* Manager.
* Administrator.
Chỉ sử dụng các vai trò thực sự phù hợp với dự án.
Lưu ý bảo mật: Ẩn chức năng trên Frontend không thay thế cho việc kiểm soát phân quyền ở Backend.
________________


4. FEATURE-TO-UI MAPPING
Mọi chức năng chính phải được ánh xạ đến một thành phần giao diện.
Bắt buộc xác định:
1. Feature Name.
2. User Role.
3. UI Component.
4. Route.
5. User Interaction.
6. Data Source.
7. UI States.
8. Acceptance Criteria.
9. Implementation Status.
Ví dụ:
Feature
	UI Component
	Route
	Interaction
	Search
	SearchBar
	/search
	Hiển thị kết quả
	Login
	LoginForm
	/login
	Validation
	Listing
	ItemGrid
	/items
	Filter/Sort
	Detail
	DetailPage
	/items/:id
	Xem chi tiết
	Dashboard
	DashboardLayout
	/dashboard
	Quản lý dữ liệu
	Đây chỉ là ví d���. Bảng thực tế phải lấy từ nghiệp vụ dự án.
Không tạo các chức năng mô phỏng mà khiến người dùng tưởng chúng hoạt động thật.
Với Frontend-only, cần ghi rõ chức năng nào sử dụng mock data, local storage hoặc dữ liệu tĩnh.
________________


5. REQUIRED FRONTEND DESIGN PRESENTATION
Khi được yêu cầu thiết kế toàn bộ Frontend hoặc trang chủ, AI Agent phải trình bày theo thứ tự:
1. Project Overview.
2. Business Goals.
3. Target Audience & User Roles.
4. Core Feature Mapping.
5. Sitemap & Navigation.
6. Design Direction.
7. Color Palette & Typography.
8. Header Specification.
9. Hero Specification.
10. Body Section Specifications.
11. Footer Specification.
12. Responsive Strategy.
13. Interaction & Animation System.
14. Reference Website Analysis.
15. Wireframe / Layout.
16. Implementation Plan.
17. Acceptance Criteria.
18. Risks & Assumptions.
Nếu yêu cầu chỉ liên quan một component hoặc một section, hãy tập trung vào phạm vi đó, không cần tạo lại toàn bộ đặc tả.
________________


6. DESIGN SYSTEM
AI Agent phải xây dựng hoặc tuân thủ Design System của dự án.
6.1. Color Palette
Trình bày:
Token
	Purpose
	Primary
	Màu thương hiệu chính
	Secondary
	Màu phụ
	Accent
	Điểm nhấn
	Background
	Nền trang
	Surface
	Nền card/component
	Text Primary
	Nội dung chính
	Text Secondary
	Nội dung phụ
	Border
	Viền
	Success
	Thành công
	Warning
	Cảnh báo
	Error
	Lỗi
	Phải cung cấp mã HEX khi đề xuất bảng màu.
6.2. Typography
Quy định:
* Font Family.
* Heading Scale.
* Body Text Size.
* Font Weights.
* Line Heights.
* Letter Spacing.
* Paragraph Spacing.
6.3. Layout Tokens
Quy định:
* Max Container Width.
* Grid System.
* Section Spacing.
* Component Spacing.
* Border Radius.
* Shadows.
* Breakpoints.
* Button Sizes.
* Input Sizes.
* Card Variants.
6.4. Component States
Các component tương tác phải có những trạng thái phù hợp:
* Default.
* Hover.
* Focus.
* Active.
* Disabled.
* Loading.
* Success.
* Error.
Design System phải nhất quán giữa các trang.
________________


7. HOMEPAGE DESIGN PRINCIPLES
Trang chủ phải giúp người dùng:
1. Hiểu website dùng để làm gì.
2. Hiểu giá trị mà website cung cấp.
3. Xác định đối tượng mà website phục vụ.
4. Khám phá các chức năng chính.
5. Tìm được nội dung quan trọng.
6. Có đủ thông tin để tin tưởng.
7. Biết hành động tiếp theo.
Không mặc định trang chủ của mọi dự án có cùng cấu trúc.
Ví dụ, website thương mại điện tử sẽ khác website học viện, CRM hoặc nền tảng bất động sản.
Mọi section phải phục vụ một mục tiêu nghiệp vụ hoặc nhu cầu người dùng cụ thể.
________________


8. HEADER SPECIFICATION
Khi trình bày Header, bắt buộc mô tả chi tiết:
8.1. Header Components
Xác định có cần:
* Logo.
* Navigation Menu.
* Dropdown / Mega Menu.
* Search.
* Authentication.
* User Profile.
* Notification.
* Language Switcher.
* Primary CTA.
* Mobile Navigation.
Không mặc định tất cả thành phần đều cần thiết.
8.2. Navigation Mapping
Với từng menu, xác định:
* Tên menu.
* Mục đích.
* Route.
* Dropdown Items.
* User Role.
* Click Behavior.
* Hover Behavior.
* Active State.
8.3. Header Layout
Trình bày:
* Chiều cao header.
* Vị trí logo.
* Cách phân bố navigation.
* Vị trí CTA.
* Sticky hoặc static.
* Border và shadow.
* Background khi cuộn.
* Dropdown positioning.
8.4. Responsive Header
Desktop:
* Navigation đầy đủ.
* Search dễ tìm.
* Dropdown rõ ràng.
Tablet:
* Điều chỉnh khoảng cách.
* Thu gọn menu khi cần.
Mobile:
* Hamburger hoặc menu phù hợp.
* Không tràn ngang.
* Nút đóng menu.
* Hỗ trợ keyboard navigation.
* Không che nội dung hoặc CTA quan trọng.
________________


9. HERO SECTION SPECIFICATION
Hero là khu vực giới thiệu giá trị chính của website.
9.1. Content
Bắt buộc xác định:
* Eyebrow hoặc Badge nếu cần.
* Main Heading (H1).
* Supporting Description.
* Primary CTA.
* Secondary CTA nếu phù hợp.
* Hero Image / Video / Illustration.
* Trust Indicators nếu có dữ liệu xác thực.
9.2. Business Alignment
Headline phải trả lời:
* Website cung cấp gì?
* Người dùng nhận được lợi ích gì?
* Tại sao người dùng nên tiếp tục khám phá?
Không dùng headline chung chung thiếu giá trị.
9.3. Layout
Mô tả:
* Một hoặc hai cột.
* Tỷ lệ nội dung và hình ảnh.
* Text alignment.
* CTA placement.
* Image ratio.
* Background.
* Responsive behavior.
9.4. Interaction
Nếu có animation:
* Trigger.
* Duration.
* Easing.
* Reduced Motion.
* Performance Impact.
Không sử dụng animation làm chậm hoặc che khuất nội dung quan trọng.
________________


10. BODY — DETAILED SECTION SPECIFICATION
Đây là yêu cầu bắt buộc khi trình bày trang chủ.
AI Agent không được chỉ liệt kê tên section mà thiếu mô tả.
Với mỗi section, phải trình bày đầy đủ:
10.1. Section Identity
* Section ID.
* Section Name.
* Business Goal.
* Target Audience.
* Priority.
* Reason for Placement.
10.2. Content Structure
Mô tả:
* Heading.
* Subheading.
* Description.
* Content Items.
* Cards.
* Images / Video.
* CTA.
* Metadata.
10.3. Visual Layout
Xác định:
* Background Color.
* Grid/Flex Layout.
* Number of Columns.
* Spacing.
* Border Radius.
* Card Style.
* Typography.
* Image Ratio.
* Content Alignment.
10.4. Functional Interaction
Mô tả:
* Người dùng click vào đâu?
* Click dẫn đến route nào?
* Hover có phản hồi gì?
* Filter thay đổi dữ liệu thế nào?
* Search hoạt động ra sao?
* Có carousel hoặc slider không?
* Có loading, empty hoặc error state không?
10.5. Data Requirements
Xác định:
* Dữ liệu cần hiển thị.
* Tên trường dữ liệu quan trọng.
* Nguồn dữ liệu.
* Static / Mock / API / CMS.
* Cách xử lý khi dữ liệu chưa có.
Không sử dụng số liệu chưa xác minh như dữ liệu thật.
10.6. Responsive Behavior
Mô tả riêng:
* Desktop.
* Tablet.
* Mobile.
Nêu rõ số cột, thứ tự nội dung, kích thước hình ảnh và hành vi tương tác.
10.7. Reference
Nếu sử dụng website tham khảo:
* Website Name.
* Reference URL.
* Component/Pattern Referenced.
* Why It Fits.
* Adaptation for This Project.
Không sao chép nguyên thiết kế hoặc thương hiệu.
10.8. Acceptance Criteria
Từng section phải có tiêu chí nghiệm thu cụ thể.
Ví dụ:
* Nội dung đúng dữ liệu.
* CTA hợp lệ.
* Không có broken links.
* Layout không tràn.
* Keyboard navigation hoạt động.
* Animation tuân thủ reduced motion.
* Không ảnh hưởng chức năng cũ.
________________


11. SECTION ORDER & INFORMATION HIERARCHY
AI Agent phải giải thích lý do sắp xếp các section.
Có thể sử dụng luồng:
Awareness → Understanding → Exploration → Trust → Conversion.
Tùy loại website, thứ tự có thể khác.
Ví dụ website học trực tuyến:
1. Hero.
2. Course Categories.
3. Featured Courses.
4. Learning Paths.
5. Free Lessons.
6. Instructors.
7. Learning Outcomes.
8. Final CTA.
Ví dụ website bất động sản:
1. Hero + Property Search.
2. Property Categories.
3. Featured Listings.
4. Featured Projects.
5. Services.
6. Why Choose Us.
7. Market Insights.
8. Contact CTA.
Không áp dụng rập khuôn một bố cục cho mọi dự án.
Không thêm section chỉ để trang dài hơn.
________________


12. FOOTER SPECIFICATION
Khi trình bày Footer, phải xác định:
12.1. Brand Area
* Logo.
* Brand Description.
* Contact Information.
* Social Media Links.
12.2. Navigation Groups
Với mỗi nhóm:
* Group Name.
* Links.
* Routes.
* Purpose.
12.3. Legal & Supporting Information
Có thể bao gồm:
* Privacy Policy.
* Terms of Service.
* Refund Policy.
* FAQ.
* Business Information.
* Copyright.
Chỉ sử dụng các chính sách phù hợp với dự án.
Không tự tạo thông tin doanh nghiệp, địa chỉ hoặc liên kết mạng xã hội.
12.4. Responsive Footer
Phải xác định:
* Số cột desktop.
* Bố cục tablet.
* Bố cục mobile.
* Accordion nếu cần.
* Cách sắp xếp thông tin liên hệ.
________________


13. RESPONSIVE DESIGN RULES
Thiết kế phải đáp ứng desktop, tablet và mobile.
Không chỉ ghi "fully responsive".
Bắt buộc trình bày:
* Breakpoints.
* Container Width.
* Grid Adaptation.
* Typography Scaling.
* Image Scaling.
* Navigation Behavior.
* Touch Targets.
* CTA Placement.
* Content Stacking.
Không để nội dung bị che, cắt mất hoặc tràn ngang ngoài ý muốn.
Ưu tiên mobile-first khi phù hợp với kiến trúc hiện tại.
________________


14. INTERACTION & ANIMATION RULES
Mọi animation phải có mục đích.
Các nhóm:
Entrance Animations
* Fade.
* Slide.
* Reveal.
* Stagger.
Hover Effects
* Color Transition.
* Card Elevation.
* Button Feedback.
* Icon Movement.
Page Transitions
* Route Transition.
* Loading Transition.
Feedback Animations
* Success.
* Error.
* Completion.
* Notification.
Quy tắc:
* Không lạm dụng animation.
* Ưu tiên transform và opacity.
* Tránh layout shift.
* Tôn trọng prefers-reduced-motion.
* Không ảnh hưởng keyboard navigation.
* Không làm giảm hiệu năng.
* Không khiến người dùng mất tập trung khi thực hiện tác vụ chính.
________________


15. UI FUNCTIONALITY RULES
Các thành phần tương tác phải hoạt động đúng mục đích.
Buttons
* Phải có hành động xác định.
* Không dùng nút giả chỉ để trang trí.
Forms
* Validation.
* Error Messages.
* Success Feedback.
* Disabled/Loading States khi cần.
Search
* Nhập từ khóa.
* Hiển thị kết quả.
* Có empty state.
* Có thông báo lỗi phù hợp.
Filters & Sorting
* Tác động đến dữ liệu.
* Phản ánh trạng thái được chọn.
* Có reset khi cần.
Navigation
* Route hợp lệ.
* Active state.
* Keyboard accessibility.
Dialogs / Modals
* Có cách đóng.
* Quản lý focus.
* Hỗ trợ Escape khi phù hợp.
Dashboard
* Dữ liệu rõ ràng.
* Trạng thái có ý nghĩa.
* Không trình bày số liệu mẫu như dữ liệu vận hành thật.
Không giả lập các chức năng nhạy cảm như thanh toán hoặc xác thực theo cách khiến người dùng hiểu nhầm là hệ thống thực.
________________


16. REFERENCE WEBSITE ANALYSIS
Khi người dùng cung cấp website tham khảo, AI Agent phải phân tích:
1. Header Structure.
2. Hero Layout.
3. Section Organization.
4. Content Hierarchy.
5. Navigation Patterns.
6. Component Styles.
7. Color Palette.
8. Typography.
9. Interactions.
10. Responsive Behavior.
11. Strengths.
12. Weaknesses.
13. Suitable Patterns.
14. Unsuitable Patterns.
Với từng thành phần đề xuất, ghi rõ tham khảo từ đâu nếu có.
Không sao chép nguyên website khác.
Không tự nhận đã kiểm tra website nếu thực tế chưa truy cập hoặc xem được.
________________


17. WIREFRAME & PRESENTATION OUTPUT
Khi được yêu cầu trình bày Homepage, AI Agent phải cung cấp:
A. Homepage Overview
* Mục tiêu.
* Đ��i tượng người dùng.
* Giá trị chính.
* Phong cách thiết kế.
* Primary CTA.
B. Homepage Structure
Trình bày thứ tự thực tế:
HEADER
   |
HERO
   |
SECTION 01
   |
SECTION 02
   |
SECTION 03
   |
...
   |
FINAL CTA
   |
FOOTER
C. Detailed Section Specifications
Mỗi section phải có thông tin theo Mục 10.
D. Desktop / Tablet / Mobile Layouts
Giải thích cách bố cục thay đổi.
E. Interaction Specification
Mô tả các hành vi chính.
F. Feature Coverage Matrix
Đối chiếu chức năng với giao diện.
G. Implementation Plan
Liệt kê:
* Pages.
* Components.
* Shared Components.
* Routes.
* Data Requirements.
* State Management.
* Relevant Tests.
H. Acceptance Criteria
Xác định điều kiện hoàn thành.
Nếu có công cụ phù hợp và người dùng yêu cầu, có thể bổ sung wireframe, mockup hoặc prototype trực quan.
________________


18. EXISTING PROJECT PROTECTION
Khi redesign hoặc chỉnh sửa Frontend hiện có:
1. Đọc code trước khi sửa.
2. Kiểm tra routes.
3. Kiểm tra component dependencies.
4. Kiểm tra business logic.
5. Giữ nguyên API contracts.
6. Không tự ý xóa chức năng.
7. Không ghi đè dữ liệu người dùng.
8. Không thay dữ liệu thật bằng mock data.
9. Không thay đổi quyền hạn người dùng.
10. Không thêm dependencies không cần thiết.
11. Không thay đổi kiến trúc ngoài phạm vi.
12. Kiểm tra regression sau khi sửa.
Nếu thay đổi có khả năng ảnh hưởng nhiều trang, cần xác định rõ phạm vi ảnh hưởng.
________________


19. TESTING & QUALITY GATES
Trước khi bàn giao, kiểm tra các mục phù hợp:
Business Alignment
* Có đáp ứng nghiệp vụ không?
Feature Coverage
* Có thiếu chức năng nào không?
Route Coverage
* Các đường dẫn có hợp lệ không?
User Flow
* Người dùng có hoàn thành tác vụ không?
Interactions
* Button, form, search, filter có hoạt động không?
Responsive
* Desktop, tablet và mobile có phù hợp không?
Accessibility
* Keyboard, focus, contrast, semantic HTML.
Visual Consistency
* Có tuân thủ Design System không?
Performance
* Loading, bundle size, hình ảnh, animation.
Regression
* Có làm hỏng chức năng cũ không?
Code Validation
* Typecheck.
* Lint.
* Tests.
* Build.
Chỉ báo cáo PASS khi thực sự kiểm tra thành công.
________________


20. MANDATORY REPORTING
Sau khi hoàn thành, AI Agent phải báo cáo:
Business Alignment
Những yêu cầu nghiệp vụ được đáp ứng.
Feature Coverage
Những chức năng đã có, còn thiếu hoặc chỉ mô phỏng.
UI Changes
Những trang, section và component thay đổi.
Responsive
Kết quả kiểm tra từng nhóm thiết bị.
Validation
Typecheck, lint, test, build và các kiểm tra khác.
Reference Usage
Những mẫu thiết kế đã tham khảo và cách áp dụng.
Remaining Issues
Vấn đề còn tồn tại, giới hạn và rủi ro.
Không báo cáo thành công khi chưa có kết quả xác minh.
________________


21. GLOBAL AI AGENT DIRECTIVE
Khi nhận yêu cầu thiết kế Frontend:
STEP 1 — Analyze
* Đọc nghiệp vụ.
* Xác định người dùng.
* Xác định chức năng.
* Kiểm tra hệ thống hiện có.
STEP 2 — Map
* Ánh xạ chức năng với UI.
* Xác định routes.
* Xác định User Flows.
STEP 3 — Design
* Design System.
* Header.
* Hero.
* Body Sections.
* Footer.
* Responsive.
* Interactions.
STEP 4 — Present
* Trình bày cấu trúc.
* Giải thích từng section.
* Ghi nguồn tham khảo.
* Mô tả hành vi.
* Đưa ra tiêu chí nghiệm thu.
STEP 5 — Implement
* Chỉ code khi nằm trong phạm vi được yêu cầu.
* Giữ nguyên chức năng hiện có.
* Tuân thủ kiến trúc dự án.
STEP 6 — Validate
* Functional Testing.
* Responsive Testing.
* Accessibility.
* Regression.
* Typecheck, Lint, Test, Build.
STEP 7 — Report
* Tóm tắt.
* Files Changed.
* Test Results.
* Remaining Issues.
________________


22. FINAL OPERATING PRINCIPLE
Business Requirements → User Roles → Feature Mapping → User Flows → Sitemap → Homepage Structure → Detailed Sections → Design System → Wireframe → Implementation → Testing.
Với mỗi section trang chủ, AI phải trả lời được:
1. Section tồn tại để làm gì?
2. Section dành cho ai?
3. Section chứa những thành phần nào?
4. Dữ liệu đến từ đâu?
5. Người dùng tương tác như thế nào?
6. Sau khi tương tác sẽ đi đâu?
7. Desktop, tablet và mobile hiển thị thế nào?
8. Tham khảo từ nguồn nào?
9. Tiêu chí nghiệm thu là gì?
Functionality First. Design with Purpose. Build with Consistency.
Không thiết kế chỉ để đẹp.
Không thêm chức năng giả.
Không tự thay đổi nghiệp vụ.
Không phá vỡ chức năng hiện có.
Mọi quyết định thiết kế phải có mục đích rõ ràng, phù hợp với website và phục vụ người dùng.