import { ProfileData } from '../models/profile.model';

export const PROFILE_DATA: ProfileData = {
  navItems: [
    { id: 'trang-chu', label: 'Trang chủ' },
    { id: 'gioi-thieu', label: 'Giới thiệu' },
    { id: 'ky-nang', label: 'Kỹ năng' },
    { id: 'du-an', label: 'Dự án' },
    { id: 'lien-he', label: 'Liên hệ' },
  ],
  personal: {
    brandName: 'HuuNghia',
    greeting: 'Xin chào, Tôi là',
    firstNameLine: 'NGUYỄN',
    lastNameLine: 'HỮU NGHĨA',
    fullName: 'Nguyễn Hữu Nghĩa',
    rolePrefix: 'Thực tập sinh',
    roleHighlight: 'Lập trình viên',
    roleSecondary: 'Full-Stack & Software Engineer',
    dob: '30/05/2004',
    location: 'Nhà Bè, TP. Hồ Chí Minh',
    email: 'nghia30052004@gmail.com',
    phone: '0989660017',
    githubUrl: 'https://github.com/HuuNghia71',
    githubDisplay: 'github.com/HuuNghia71',
    portraitUrl: 'images/avatar_nghia.jpg',
    portraitAlt: 'Ảnh chân dung Nguyễn Hữu Nghĩa',
    cvUrl: 'cv/CV_NguyenHuuNghia.pdf',
    cvFileName: 'CV_NguyenHuuNghia.pdf',
    availabilityLabel: 'Sẵn sàng thực tập',
    heroSummary:
      'Kỹ sư Phần mềm tốt nghiệp ĐH Công nghệ Sài Gòn (STU) 12/2026, xây dựng ứng dụng web toàn diện với C# / ASP.NET Core 8.0, Angular, Microservices, SignalR Real-time và tích hợp AI.',
  },
  aboutTagline: 'Biến yêu cầu nghiệp vụ thành sản phẩm phần mềm ổn định và bảo mật.',
  codeProfile: [
    { line: '02', key: 'Name', value: 'Nguyễn Hữu Nghĩa', hasComma: true },
    { line: '03', key: 'Role', value: 'Thực tập sinh lập trình viên', hasComma: true },
    { line: '04', key: 'Major', value: 'Công nghệ phần mềm', hasComma: true },
    { line: '05', key: 'University', value: 'ĐH Công nghệ Sài Gòn (STU)', hasComma: true },
    { line: '06', key: 'Graduated', value: '12/2026', hasComma: false },
  ],
  aboutParagraphs: {
    introPrefix: 'Tôi là ',
    introName: 'Nguyễn Hữu Nghĩa',
    introDobPrefix: ' (sinh ngày ',
    introDob: '30/05/2004',
    introSuffix:
      '), đã tốt nghiệp chuyên ngành Kỹ sư phần mềm tại Trường Đại học Công nghệ Sài Gòn (STU) vào tháng 12/2026. Trong ngắn hạn (2 tháng), tôi mong muốn áp dụng kiến thức C#, ASP.NET Core và Angular vào môi trường làm việc thực tế để tích lũy kinh nghiệm dự án.',
    longTerm:
      'Mục tiêu dài hạn (6 tháng) là phát triển chuyên sâu để trở thành lập trình viên chuyên nghiệp, đóng góp giá trị bền vững cho công ty. Tôi có kinh nghiệm thực chiến với ASP.NET Core 8.0, SQL Server, MySQL, Angular, SignalR, Docker, Jenkins và quy trình CI/CD.',
  },
  stats: [
    { value: '3+', label: 'Dự án tiêu biểu trên GitHub' },
    { value: '12/2026', label: 'Đã tốt nghiệp Kỹ sư STU' },
    { value: '2–6', label: 'Tháng định hướng phát triển' },
  ],
  skills: [
    { icon: 'terminal', title: 'C# & .NET 8.0', subtitle: 'Backend Core' },
    { icon: 'dns', title: 'ASP.NET Core MVC / API', subtitle: 'Web Framework' },
    { icon: 'database', title: 'SQL Server & MySQL', subtitle: 'Relational Database' },
    { icon: 'code', title: 'C++ & OOP', subtitle: 'Algorithms & Data Structures' },
    { icon: 'web', title: 'Angular & TypeScript', subtitle: 'Frontend Framework' },
    { icon: 'html', title: 'HTML, CSS & JS', subtitle: 'Frontend Core' },
    { icon: 'style', title: 'Bootstrap', subtitle: 'UI Component Library' },
    { icon: 'deployed_code', title: 'Docker & Jenkins', subtitle: 'Container & CI/CD' },
    { icon: 'commit', title: 'Git & GitHub', subtitle: 'Version Control' },
    { icon: 'api', title: 'Postman & Figma', subtitle: 'API Testing & UI' },
    { icon: 'account_tree', title: 'Visual Paradigm', subtitle: 'System Modeling' },
    { icon: 'description', title: 'Word, PPT & Excel', subtitle: 'Microsoft Office' },
  ],
  softSkills: [
    'Quản lý tiến độ dự án',
    'Đọc hiểu tài liệu, tự học nhanh',
    'Làm việc nhóm, giao tiếp tốt',
    'Tư duy giải quyết vấn đề',
  ],
  projects: [
    {
      number: '01',
      architectureId: 'cinema',
      architectureLabel: 'realtime-3d-booking.arch',
      title: 'Website đặt vé xem phim (AURA CINEMA)',
      subtitle: 'Full-Stack Web App · Real-time SignalR · 3D Three.js',
      repoName: 'WebsiteDatveXemPhim',
      repos: [
        { label: 'Backend', url: 'https://github.com/HuuNghia71/Backend_WebsiteDatveXemPhim' },
        { label: 'Frontend', url: 'https://github.com/HuuNghia71/Frontend_WebsiteDatveXemPhim' },
      ],
      tags: ['ASP.NET Core 8', 'Angular 21', 'SignalR', 'Three.js', 'MoMo'],
      highlights: [
        'Chọn ghế real-time SignalR & chống đặt trùng (Serializable, tự nhả ghế 5 phút)',
        'Mô phỏng phòng chiếu 3D (Three.js + YouTube Trailer & góc nhìn quang học)',
        'Thanh toán MoMo v2 (HMAC-SHA256, IPN Idempotent) & xuất vé điện tử QR',
        'Google OAuth2, Dashboard doanh thu & soát vé, quản lý tồn kho combo',
      ],
      metrics: [
        { value: '18', label: 'API Controllers (.NET 8)' },
        { value: '5', label: 'Draw Calls (InstancedMesh 3D)' },
        { value: '10s', label: 'Background Cleanup Nhả Ghế' },
      ],
      challenges: [
        {
          title: 'Chống đặt trùng ghế (Anti-Overbooking) & Đồng bộ Real-time',
          solution:
            'Kết hợp Transaction mức cô lập cao nhất IsolationLevel.Serializable, ràng buộc UNIQUE (SuatChieuID, GheID), PeriodicTimer BackgroundService tự giải phóng ghế giữ quá 5 phút mỗi 10s và broadcast sự kiện SeatMapUpdated qua SignalR Hub.',
        },
        {
          title: 'Mô phỏng phòng chiếu 3D mượt mà ngay trên trình duyệt',
          solution:
            'Dựng rạp tỉ lệ vật lý 1 unit = 1m bằng Three.js WebGL + CSS3DRenderer nhúng YouTube Trailer lên màn chiếu, dùng THREE.InstancedMesh giảm từ ~600–900 xuống còn 5 draw calls và tính thông số quang học (khoảng cách, FOV°, góc ngẩng cổ).',
        },
        {
          title: 'Thanh toán MoMo v2 an toàn & tránh xuất trùng vé',
          solution:
            'Ký HMAC-SHA256 cho API MoMo, xác thực cả Redirect & IPN Webhook theo cơ chế Idempotent, tính lại 100% giá & điều kiện khuyến mãi tại Server và tự trừ/hoàn tồn kho sản phẩm lẻ lẫn thành phần combo.',
        },
      ],
      roles: {
        user: [
          'Xem phim, trailer, chọn suất chiếu & giữ ghế tạm real-time 5 phút (hỗ trợ cả khách vãng lai)',
          'Xem trước góc nhìn 3D từ từng ghế, chọn bắp nước/combo & áp mã khuyến mãi',
          'Thanh toán MoMo/QR/Thẻ, nhận vé QR E-Ticket, tự hủy vé & đánh giá phim',
        ],
        admin: [
          'Dashboard thống kê doanh thu theo kỳ, biểu đồ SVG, Top phim & tỷ lệ lấp đầy',
          'Quản lý phim, chỉnh sửa sơ đồ ghế phòng chiếu & kiểm tra trùng suất chiếu (+15 phút dọn phòng)',
          'Soát vé tại quầy, hủy đơn hoàn kho, quản lý khuyến mãi nâng cao & kiểm duyệt đánh giá',
        ],
      },
      screenshots: [],
    },
    {
      number: '02',
      architectureId: 'pet-care',
      architectureLabel: 'microservices-ai.arch',
      title: 'Website dịch vụ chăm sóc thú cưng',
      subtitle: '3 Microservices (.NET 8) · Angular 21 SSR · Browser AI Vision',
      repoName: 'DichVuChamSocThuCung',
      repos: [
        { label: 'Backend', url: 'https://github.com/HuuNghia71/DichVuChamSocThuCung_Backend' },
        { label: 'Frontend', url: 'https://github.com/HuuNghia71/DichVuChamSocThuCung_Frontend' },
      ],
      tags: ['Microservices', 'Angular 21', 'AI Vision', 'JWT'],
      highlights: [
        'Kiến trúc 3 Microservice .NET 8 độc lập (Auth, Boarding, ProductOrder)',
        'Camera AI trên trình duyệt (TensorFlow.js, MediaPipe Pose, OCR) cảnh báo qua Email',
        'Phân quyền JWT 3 cấp (BCrypt), Google OAuth & ghi nhận Audit Log',
        'Tự sinh & quét mã vạch CODE_128, xuất PDF & đồng bộ tự động đơn hàng – kho',
      ],
      metrics: [
        { value: '3 DBs', label: 'Database-per-Service (SQL)' },
        { value: '6', label: 'Hành vi AI nhận diện Real-time' },
        { value: '10s', label: 'Dual Cooldown chống spam cảnh báo' },
      ],
      challenges: [
        {
          title: 'Giám sát hành vi & triệu chứng thú cưng không tốn GPU server',
          solution:
            'Chạy suy luận mỗi 500ms ngay trên trình duyệt bằng TensorFlow.js (COCO-SSD) + MediaPipe Pose + Tesseract.js OCR (khớp mã chuồng bằng Levenshtein), kết hợp Rule Engine phát hiện 6 dấu hiệu bất thường và tự gửi email cảnh báo HTML qua MailKit.',
        },
        {
          title: 'Tách biệt dữ liệu Microservices & Giao tiếp Fail-Fast',
          solution:
            'Chia hệ thống thành 3 service độc lập (AUTHENTICATION, BOARDING, PRODUCTORDER) với 3 CSDL riêng, xác thực JWT HMAC-SHA256 đồng nhất và dùng Typed HttpClient Timeout 2s kèm fallback khi gọi liên service.',
        },
        {
          title: 'Tự động hóa vận hành kho & bán lẻ tại quầy (POS)',
          solution:
            'Backend tự sinh ảnh mã vạch CODE_128 (ZXing.Net + ImageSharp), Frontend hỗ trợ in tem, quét camera bán hàng POS, xuất phiếu nhập hàng PDF (pdfmake) và tự sinh phiếu xuất/hoàn kho theo trạng thái đơn.',
        },
      ],
      roles: {
        user: [
          'Mua sắm sản phẩm thú cưng, giỏ hàng, đặt hàng & theo dõi/hủy đơn',
          'Đặt lịch gửi nội trú, khám sức khỏe theo từng thú cưng & xem lịch sử chăm sóc',
          'Đăng ký nhanh bằng Google OAuth kèm hồ sơ thú cưng',
        ],
        admin: [
          'Dashboard tổng hợp song song (forkJoin) dữ liệu doanh thu, công nợ, tồn kho từ nhiều service',
          'Quản lý chuồng, combo gửi, phiếu khám, nhân sự, tài khoản tại quán (bàn phím ảo) & Audit Log',
          'Giám sát Camera AI theo thời gian thực, quản lý kho, nhà cung cấp & bán hàng quét mã vạch',
        ],
      },
      screenshots: [],
    },
    {
      number: '03',
      architectureId: 'project-mgr',
      architectureLabel: 'mvc-task-calendar.arch',
      title: 'Hệ thống quản lý dự án & công việc',
      subtitle: 'ASP.NET Core 6 MVC · Entity Framework Core · FullCalendar v6',
      repoName: 'DoAnTTCN_QuanLyDuAn',
      repos: [
        { label: 'GitHub', url: 'https://github.com/HuuNghia71/DoAnTTCN_QuanLyDuAn' },
      ],
      tags: ['ASP.NET Core MVC', 'EF Core', 'SQL Server', 'FullCalendar'],
      highlights: [
        'Quản lý dự án, nhân sự & phân công hàng loạt nhiều thành viên theo giai đoạn',
        'Tích hợp lịch làm việc cá nhân FullCalendar v6 (Tháng / Tuần / Danh sách)',
        'Tự động đánh giá tiến độ hoàn thành công việc đúng hạn / trễ hạn',
        'Bộ lọc đa tiêu chí LINQ & sắp xếp ưu tiên theo hạn kết thúc gần nhất',
      ],
      metrics: [
        { value: '6', label: 'Bảng nghiệp vụ SQL Server' },
        { value: '3 Views', label: 'Chế độ lịch FullCalendar v6' },
        { value: '1–10', label: 'Hệ thống trọng số ưu tiên việc' },
      ],
      challenges: [
        {
          title: 'Luồng nghiệp vụ khép kín Dự án → Phân công → Công việc',
          solution:
            'Tạo dự án tự động chuyển qua gán nhiều nhân viên bằng checkbox (tự đánh dấu tránh trùng lặp); khi tạo công việc chỉ liệt kê nhân sự đã thuộc dự án và tự sinh danh sách giai đoạn theo cấu hình dự án.',
        },
        {
          title: 'Đồng bộ lịch làm việc trực quan & tự chấm tiến độ',
          solution:
            'Xây dựng JSON API GetEvents chuẩn FullCalendar (xử lý exclusive end-date +1 ngày, tô màu theo trạng thái) và tự so sánh ngày hoàn thành với deadline để gán Đúng hạn / Trễ hạn.',
        },
        {
          title: 'Lọc động đa tiêu chí & bảo toàn toàn vẹn dữ liệu',
          solution:
            'Kết hợp LINQ IQueryable với thuật toán sắp xếp hạn kết thúc gần nhất, xóa cascade tường minh theo thứ tự khóa ngoại (Congviecs → Phancongs → Duans) và chặn xóa người tạo dự án.',
        },
      ],
      roles: {
        user: [
          'Xem danh sách dự án & công việc được giao, lọc/sắp xếp theo deadline & trọng số',
          'Xác nhận hoàn thành công việc với chấm trạng thái đúng hạn/trễ hạn tự động',
          'Theo dõi lịch trình cá nhân trực quan trên FullCalendar & cập nhật hồ sơ',
        ],
        admin: [
          'Quản lý nhân sự, phân quyền vai trò & kiểm soát ràng buộc dữ liệu khi xóa',
          'CRUD dự án, phân công hàng loạt nhân sự vào dự án & quản lý công việc theo giai đoạn',
          'Lọc động theo dự án, nhân viên phụ trách, ngày thực hiện, trạng thái & trọng số',
        ],
      },
      screenshots: [],
    },
  ],
};
