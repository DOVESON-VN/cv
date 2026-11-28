/* =====================================================================
   PROJECTS.JS  -  Các dự án (xem chi tiết, nhiều ảnh, có video)
   ---------------------------------------------------------------------
   CÁCH THÊM PROJECT
   Copy một khối { ... }, dán vào cuối danh sách rồi sửa.

     id          : tên ngắn không dấu, không khoảng trắng, không trùng (vd "quan-cafe-2025")
     title       : tên dự án
     client      : id của khách hàng trong clients.js (hoặc gõ thẳng tên)
     category    : danh mục (gõ tự do)
     year        : năm thực hiện
     description : mô tả dự án
     cover       : ảnh bìa (ảnh lớn đầu trang project)
     gallery     : danh sách ảnh của project. Mỗi ảnh là một đường dẫn,
                   hoặc  { src: "...", caption: "chú thích", alt: "mô tả" }
     video       : (tùy chọn) link YouTube nếu project có video
     videoThumb  : (tùy chọn) ảnh bìa cho video
     videoOrientation : "landscape" hoặc "portrait"
     hidden      : true = ẩn project

   THỨ TỰ: thứ tự trong danh sách cũng là thứ tự nút Previous / Next Project.
   LIÊN KẾT: để ảnh/video dẫn tới project, thêm  project: "id-cua-project"
   vào khối ảnh trong photo.js hoặc khối video trong video.js.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

/* Các project dưới đây là MẪU. */
DOVESON.projects = [
  {
    id: "du-an-mau-01",
    title: "Dự án mẫu 01",
    client: "client-1",
    category: "Food & Beverage",
    year: "2025",
    description: "Đây là mô tả mẫu. Hãy viết vài câu về ý tưởng, bối cảnh và cách bạn kể câu chuyện hình ảnh cho dự án này.",
    cover: "assets/photo/sample-01.svg",
    gallery: [
      "assets/photo/sample-01.svg",
      "assets/photo/sample-02.svg",
      "assets/photo/sample-04.svg",
      { src: "assets/photo/sample-06.svg", caption: "Chú thích ảnh (tùy chọn)" },
      "assets/photo/sample-07.svg"
    ]
  },
  {
    id: "du-an-mau-02",
    title: "Dự án mẫu 02",
    client: "client-2",
    category: "Architecture & Interior",
    year: "2025",
    description: "Mô tả mẫu cho dự án kiến trúc và nội thất.",
    cover: "assets/photo/sample-03.svg",
    gallery: [
      "assets/photo/sample-03.svg",
      "assets/photo/sample-08.svg",
      "assets/photo/sample-09.svg",
      "assets/photo/sample-11.svg"
    ]
  },
  {
    id: "du-an-mau-03",
    title: "Dự án mẫu 03",
    client: "client-3",
    category: "Brand Film",
    year: "2024",
    description: "Mô tả mẫu cho một dự án video thương hiệu. Khi có link YouTube, thêm dòng  video: \"https://youtu.be/...\"  vào khối này.",
    cover: "assets/video/sample-01.svg",
    gallery: [
      "assets/photo/sample-05.svg",
      "assets/photo/sample-10.svg"
    ]
  }
];
