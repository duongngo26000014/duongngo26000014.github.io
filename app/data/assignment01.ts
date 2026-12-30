export interface Assignment01Frame {
  image: string;
  caption: string;
}

export interface Assignment01Step {
  number: number;
  title: string;
  frames: Assignment01Frame[];
}

export const ASSIGNMENT_01_WIKI_INTRO = {
  moduleTitle: "Thao tác cơ bản với tệp tin và thư mục",
  lead: "Bài tập này yêu cầu mô tả và chụp ảnh các thao tác với tệp tin và thư mục. Quá trình thực hiện được ghi lại trên máy tính sử dụng hệ điều hành Debian (một bản phân phối của GNU Linux) với trình quản lý tệp Dolphin trên Debian KDE.",
  sublead:
    "Dưới đây là 12 yêu cầu, mỗi yêu cầu được thực hiện theo một hay nhiều bước, mỗi bước bao gồm một ảnh chụp màn hình và theo sau là mô tả bước đó.",
};

export const ASSIGNMENT_01_STEPS: Assignment01Step[] = [
  {
    number: 1,
    title: "Mở trình quản lý tệp tin",
    frames: [
      {
        image: "/images/assignments1/pic1.png",
        caption:
          "Trên thanh menu nằm ngang ở dưới cùng màn hình desktop, click vào biểu tượng tập hồ sơ để mở Dolphin - Đây là trình quản lý tệp tin trên Debian KDE.",
      },
    ],
  },
  {
    number: 2,
    title: "Truy cập ổ đĩa/thư mục",
    frames: [
      {
        image: "/images/assignments1/pic2.png",
        caption:
          "Ở thanh menu bên trái của cửa sổ Dolphin, click vào “Documents” để vào thư mục này.",
      },
    ],
  },
  {
    number: 3,
    title: "Tạo thư mục mới",
    frames: [
      {
        image: "/images/assignments1/pic3.1.png",
        caption:
          "Trong thư mục Documents, click chuột phải vào khoảng trống, chọn Create New -> Folder.",
      },
      {
        image: "/images/assignments1/pic3.2.png",
        caption:
          "Một cửa sổ nhỏ chính giữa màn hình hiện ra. Nhập tên thư mục là “ThucHanh_NgoQuangDuong” và gõ Enter.",
      },
      {
        image: "/images/assignments1/pic3.3.png",
        caption:
          "Trên đây là ảnh cho thấy thư mục “ThucHanh_NgoQuangDuong” đã được tạo ra tại thư mục “Documents”.",
      },
    ],
  },
  {
    number: 4,
    title: "Vào thư mục vừa tạo",
    frames: [
      {
        image: "/images/assignments1/pic4.png",
        caption:
          "Double click vào thư mục “ThucHanh_NgoQuangDuong”, ta truy cập vào thư mục đó. Như trong ảnh, thư mục vừa mới được tạo thủ công này vẫn còn trống.",
      },
    ],
  },
  {
    number: 5,
    title: "Tạo tệp tin văn bản",
    frames: [
      {
        image: "/images/assignments1/pic5.1.png",
        caption:
          "Trong thư mục “ThucHanh_NgoQuangDuong”, tại khoảng trống, click chuột phải, chọn Create New -> Text File...",
      },
      {
        image: "/images/assignments1/pic5.2.png",
        caption:
          "Một cửa sổ nhỏ hiện ra ở chính giữa màn hình. Tại đây, nhập tên tệp tin là “GhiChu.txt” và gõ Enter để tạo tệp tin.",
      },
      {
        image: "/images/assignments1/pic5.3.png",
        caption:
          "Sau khi Enter, ta sẽ thấy tệp tin “GhiChu.txt” trong thư mục như ảnh trên.",
      },
    ],
  },
  {
    number: 6,
    title: "Đổi tên tệp tin",
    frames: [
      {
        image: "/images/assignments1/pic6.1.png",
        caption:
          "Click chuột phải vào tệp tin vừa tạo, chọn “Rename…” (hoặc bấm phím F2) rồi gõ tên mới “GhiChuQuanTrong.txt” và gõ Enter để lưu thay đổi.",
      },
      {
        image: "/images/assignments1/pic6.2.png",
        caption:
          "Ảnh trên được chụp sau khi đã chọn “Rename…”. Lúc này tên tệp tin được “focused” để người dùng có thể nhập tên tệp tin mới.",
      },
      {
        image: "/images/assignments1/pic6.3.png",
        caption:
          "Sau khi nhập tên tệp tin mới là “GhiChuQuanTrong.txt” và gõ Enter, ta thấy tên tệp tin đã thay đổi như trong ảnh trên.",
      },
    ],
  },
  {
    number: 7,
    title: "Tạo thư mục con",
    frames: [
      {
        image: "/images/assignments1/pic7.1.png",
        caption:
          "Tại thư mục ThucHanh_NgoQuangDuong, click chuột phải, chọn Create New -> Folder và gõ tên thư mục.",
      },
      {
        image: "/images/assignments1/pic7.2.png",
        caption:
          "Một cửa sổ nhỏ mở ra ở chính giữa màn hình. Tại đây, nhập tên thư mục là “TaiLieu” và gõ Enter để tạo thư mục.",
      },
      {
        image: "/images/assignments1/pic7.3.png",
        caption: "Thư mục con “TaiLieu” được tạo ra như ảnh trên.",
      },
    ],
  },
  {
    number: 8,
    title: "Sao chép tệp tin (Copy & Paste)",
    frames: [
      {
        image: "/images/assignments1/pic8.1.png",
        caption:
          "Click chuột phải vào tệp tin “GhiChuQuanTrong.txt” và chọn Copy trong context menu vừa mở.",
      },
      {
        image: "/images/assignments1/pic8.2.png",
        caption: "Double click vào thư mục “TaiLieu” để truy cập thư mục này.",
      },
      {
        image: "/images/assignments1/pic8.3.png",
        caption: "Tại thư mục “TaiLieu”, click chuột phải, chọn “Paste One File”.",
      },
      {
        image: "/images/assignments1/pic8.4.png",
        caption:
          "Sau khi chọn “Paste One File”, bên trong thư mục con “TaiLieu” đã có một bản sao của tệp tin “GhiChuQuanTrong.txt”.",
      },
    ],
  },
  {
    number: 9,
    title: "Di chuyển tệp tin (Cut & Paste)",
    frames: [
      {
        image: "/images/assignments1/pic9.1.png",
        caption:
          "Tại thư mục “TaiLieu”, click nút Go back (biểu tượng mũi tên trỏ sang trái) để quay về thư mục “ThucHanh_NgoQuangDuong”.",
      },
      {
        image: "/images/assignments1/pic9.2.png",
        caption:
          "Tại thư mục “ThucHanh_NgoQuangDuong”, click chuột phải, chọn Create New -> Text File…",
      },
      {
        image: "/images/assignments1/pic9.3.png",
        caption:
          "Một cửa sổ nhỏ mở ra ở chính giữa màn hình. Tại đây, nhập tên tệp tin là “DiChuyen.txt” và gõ Enter để tạo tệp tin.",
      },
      {
        image: "/images/assignments1/pic9.4.png",
        caption:
          "Trên đây là ảnh cho thấy tệp tin “DiChuyen.txt” đã được tạo trong thư mục “ThucHanh_NgoQuangDuong”.",
      },
      {
        image: "/images/assignments1/pic9.5.png",
        caption:
          "Di chuyển chuột đến tệp tin “DiChuyen.txt”, click chuột phải, chọn “Cut”.",
      },
      {
        image: "/images/assignments1/pic9.6.png",
        caption: "Double click vào thư mục “TaiLieu” để truy cập thư mục này.",
      },
      {
        image: "/images/assignments1/pic9.7.png",
        caption: "Tại thư mục “TaiLieu”, click chuột phải, chọn “Paste One File”.",
      },
      {
        image: "/images/assignments1/pic9.8.png",
        caption:
          "Sau thao tác “Paste One File”, thư mục “TaiLieu” lúc này có hai tệp tin là “GhiChuQuanTrong.txt” và “DiChuyen.txt”. Khác với việc Copy, tệp tin “DiChuyen.txt” không còn ở thư mục “ThucHanh_NgoQuangDuong” nữa.",
      },
    ],
  },
  {
    number: 10,
    title: "Xóa tệp tin",
    frames: [
      {
        image: "/images/assignments1/pic10.1.png",
        caption:
          "Trong thư mục “TaiLieu”, click chuột phải vào tệp tin “GhiChuQuanTrong.txt”, chọn “Move to Trash”.",
      },
      {
        image: "/images/assignments1/pic10.2.png",
        caption:
          "Sau khi click “Move to Trash”, tệp tin “GhiChuQuanTrong.txt” không còn ở trong thư mục “TaiLieu” nữa.",
      },
      {
        image: "/images/assignments1/pic10.3.png",
        caption:
          "Sau khi xóa, tệp tin “GhiChuQuanTrong.txt” đã được chuyển đến thùng rác. Bấm “Trash” ở menu bên trái của cửa sổ Dolphin để xem thùng rác có những gì.",
      },
    ],
  },
  {
    number: 11,
    title: "Xóa vĩnh viễn",
    frames: [
      {
        image: "/images/assignments1/pic11.1.png",
        caption:
          "Tại thư mục “TaiLieu”, click một lần vào tệp tin “DiChuyen.txt” và chọn tổ hợp phím “Shift + Delete”. Một hộp thoại mở ra hỏi người dùng có chắc chắn muốn xóa vĩnh viễn (không đưa vào thùng rác) tệp tin này không. Chọn “Delete Permanently”.",
      },
      {
        image: "/images/assignments1/pic11.2.png",
        caption:
          "Sau khi chọn “Delete Permanently”, thư mục “TaiLieu” không còn tệp tin nào nữa.",
      },
    ],
  },
  {
    number: 12,
    title: "Khôi phục từ Thùng rác (Tùy chọn)",
    frames: [
      {
        image: "/images/assignments1/pic12.1.png",
        caption:
          "Truy cập thùng rác bằng cách click “Trash” ở menu bên trái của cửa sổ Dolphin. Tại đây, click chuột phải vào tệp tin “GhiChuQuanTrong.txt” và chọn “Restore to Former Location”.",
      },
      {
        image: "/images/assignments1/pic12.2.png",
        caption:
          "Quay lại thư mục “TaiLieu”, lúc này ta lại thấy tệp tin “GhiChuQuanTrong.txt”.",
      },
    ],
  },
];
