// Danh sách game. Thêm game mới: thêm một mục vào đầu mảng + ảnh img/<id>.webp (800x450).
window.GAMES = [
  {
    id: 'danhco', name: 'Đánh Cờ 3D', url: 'https://danhco.tanninh.id.vn',
    repo: 'danh-co', date: '2026-12-23', genre: ['Cờ', '3D', 'Nhiều người'],
    view: '3D',
    desc: 'Ba loại cờ: cờ tướng và cờ tướng úp trên chiến trường, cờ vua trong đại sảnh phù thuỷ. Quân cờ tự bước đi và đánh nhau khi ăn quân. Đánh với máy nhiều mức, hai người chung máy, hoặc mời bạn qua link. Có bàn phẳng và nút tắt cảnh đánh cho ai muốn tập trung.',
    controls: 'Chạm quân rồi chạm chấm xanh để đi · kéo để xoay · cuộn hoặc chụm hai ngón để phóng to · Esc menu'
  },
  {
    id: 'tramgacungthu', name: 'Trạm Gác Ung Thư', url: 'https://tramgacungthu.tanninh.id.vn',
    repo: 'tram-gac-ung-thu', date: '2026-12-23', genre: ['Cốt truyện', 'Thủ thành', 'Giải đố'],
    view: '2D',
    desc: 'An là lính gác mới ở trạm Vòm Họng trong cơ thể một tài xế đường dài. Ban ngày nghe chuyện, chọn lời nhắn và giải đố, ban đêm xếp lính giữ vách. 10 chương, 60 ngày, 4 kết thúc. Game hư cấu, không thay thế khám bác sĩ.',
    controls: 'Chuột hoặc chạm để đặt lính · 1-6 chọn thẻ · Q xịt nước muối · X thu hồi · F tốc độ · Space tạm dừng'
  },
  {
    id: 'cuocxedem', name: 'Cuốc Xe Đêm', url: 'https://cuocxedem.tanninh.id.vn',
    repo: 'cuoc-xe-dem', date: '2026-12-23', genre: ['Kinh dị', '3D'],
    view: '3D',
    desc: 'Chạy xe ôm ca khuya qua 30 đêm, có cốt truyện và 5 kết thúc. Có vài vị khách không phải người: nhìn bóng, nhìn chân, hỏi hai câu rồi quyết định chở hay bỏ chạy. Lỡ chở nhầm thì phải nhớ nội quy tài xế đêm. Thêm chế độ Đường lặp: một con phố lặp lại, tìm điều lạ trong 24 điều để thoát. Game tự lưu sau mỗi đêm.',
    controls: 'W S ga, phanh · A D lách · giữ Q nhìn gương · chuột soi khách · 1 2 3 hỏi · E chở · X bỏ chạy'
  },
  {
    id: 'langkhonggio', name: 'Làng Không Giỗ', url: 'https://langkhonggio.tanninh.id.vn',
    repo: 'langkhonggio', date: '2026-12-23', genre: ['Kinh dị', 'Giải đố', 'Cốt truyện', '3D'],
    view: '3D', download: true,
    desc: 'Năm 1996, Diệp về một làng ven sông tìm chị gái. Cả làng không nhà nào có bàn thờ, đêm nào cũng có người về gõ cửa. Tìm đúng tên, đúng món, đúng lời sau cùng để làm giỗ cho họ. 6 phần, 4 kết thúc. Tải về máy Windows, file nén khoảng 500 MB, cần card đồ họa rời.',
    controls: 'W A S D đi · chuột nhìn · E xem, nhặt · Shift chạy · Ctrl đi ngồi · F đèn · Tab túi đồ · Esc menu'
  },
  {
    id: 'bualoban2', name: 'Bùa Lỗ Ban 2: Thợ Cả', url: 'https://bualoban2.tanninh.id.vn',
    repo: 'bua-lo-ban-2', date: '2026-12-22', genre: ['Kinh dị', 'Giải đố', 'Cốt truyện'],
    view: '2D',
    desc: 'Năm 1946, thầy Sáu dựng xong ngôi nhà rường mà không được trả bốn mươi đồng tiền công. Bạn vào vai chính người thợ cả đã đặt bảy lá bùa, và hiểu vì sao. Tiền truyện của Bùa Lỗ Ban, buồn nhiều hơn sợ; 6 chương, 3 kết thúc.',
    controls: 'Chuột để đi và xem đồ · giữ Space để thấy chỗ xem được · E xem vật gần nhất · Esc menu'
  },
  {
    id: 'giangsinh', name: 'Đêm Giáng Sinh', url: 'https://giangsinh.tanninh.id.vn',
    repo: 'dem-giang-sinh', date: '2026-12-21', genre: ['Kinh dị', 'Lén lút', 'Phiêu lưu', '3D'],
    view: '3D', camera: 'Nhìn ngang',
    desc: 'Nửa đêm Noel, búp bê vải Bông bị bỏ quên trong căn nhà khổng lồ. Lẻn qua chú lính Kẹp Hạt Dẻ đang tuần tra: nấp dưới gầm bàn, đẩy hộp làm bậc, chờ đèn cây thông tắt mới đi, rồi trèo về đỉnh cây trước khi trời sáng. Rùng rợn nhẹ, chương 1 khoảng 10 phút. Chơi trên máy tính.',
    controls: 'A/D đi · W/S quay người vào trong/ra ngoài · Shift chạy · Space nhảy, bám mép · C cúi, nấp · giữ E đẩy kéo'
  },
  {
    id: 'bualoban', name: 'Bùa Lỗ Ban', url: 'https://bualoban.tanninh.id.vn',
    repo: 'bua-lo-ban', date: '2026-12-19', genre: ['Kinh dị', 'Giải đố', 'Cốt truyện'],
    view: '2D',
    desc: 'Đêm rằm tháng Bảy năm 1998, Minh về ngôi nhà rường của bà nội ở quê. Đàn ông trong họ đều chết năm 33 tuổi, và người thợ cả dựng nhà năm xưa đã yểm bảy lá bùa Lỗ Ban. Kinh dị rùng rợn từ từ, có cốt truyện; trọn bộ 7 chương, 3 kết thúc (60–90 phút).',
    controls: 'Chuột để đi và xem đồ · giữ Space để thấy chỗ xem được · E xem vật gần nhất · Esc menu'
  },
  {
    id: 'pickleball', name: 'Pickleball 3D', url: 'https://pickleball.tanninh.id.vn',
    repo: 'pickleball', date: '2026-12-19', genre: ['Thể thao', 'Đấu máy', '3D'],
    view: '3D',
    desc: 'Đánh đơn pickleball 1-1 với máy theo luật thật: giao bóng chéo sân, luật 2 lần nảy, vùng bếp cấm vô-lê. Bỏ nhỏ vào bếp, đập khi bóng bổng, lốp khi đối thủ lên lưới. 4 nhân vật chibi 3D có động tác, máy 3 mức. Chơi trên máy tính.',
    controls: 'Chuột trái đánh/đập · chuột phải bỏ nhỏ · Space lốp · rê chuột chọn chỗ bóng rơi · WASD chạy'
  },
  {
    id: 'bongchuyen', name: 'Bóng Chuyền 3D', url: 'https://bongchuyen.tanninh.id.vn',
    repo: 'bong-chuyen', date: '2026-12-18', genre: ['Thể thao', 'Nhiều người', '3D'],
    view: '3D',
    desc: 'Bóng chuyền trong nhà chơi cùng bạn bè: tạo phòng, gửi link, mỗi người điều khiển một cầu thủ chibi. Từ 1 đấu 1 tới 4 đấu 4, ô trống do máy chơi; đấu nhau hoặc cả nhóm chung đội đấu máy. Chơi trên máy tính.',
    controls: 'WASD chạy · chuột trái đỡ, đập, chắn, phát · rê chuột chọn chỗ đập · chuột phải bỏ nhỏ'
  },
  {
    id: 'poker', name: 'Đánh Bài Cùng Bạn', url: 'https://poker.tanninh.id.vn',
    repo: 'poker', date: '2026-12-18', genre: ['Bài', 'Nhiều người', '3D'],
    view: '3D',
    desc: 'Poker, Xì tố, Tiến lên, Xì dách, Phỏm, Cát tê, Câu cá. Tạo phòng công khai hoặc riêng tư, gửi link hoặc mã 6 ký tự cho bạn bè vào cùng bàn, hay chọn phòng trong Danh sách phòng. Số tiền ảo mỗi người như nhau, góc nhìn 2D hoặc 3D. Thiếu người thì thêm máy chơi cùng.',
    controls: 'Bấm nút trên bàn · Tiến lên: chạm lá để chọn, Gợi ý, Đánh'
  },
  {
    id: 'duasep', name: 'Đưa Sếp Đi Họp', url: 'https://thuongtet.tanninh.id.vn',
    repo: 'dua-sep', date: '2026-12-18', genre: ['Lái xe', 'Hành động', '3D'],
    view: '3D',
    desc: 'Lái xe máy 3D chở sếp đi họp, góc nhìn sau lưng. Vừa né xe, vừa ôm cua, vừa giữ sếp ngồi yên. Hai map siêu khó: Đèo Địa Ngục và Giải Cứu Thưởng Tết (nhớ đường qua 7 ngã ba trong 90 giây).',
    controls: '← → lái · ↓ / Space phanh · điện thoại có nút trên màn hình'
  },
  {
    id: 'baucua', name: 'Bầu Cua Lab', url: 'https://baucua.tanninh.id.vn',
    repo: 'bau-cua', date: '2026-12-17', genre: ['Thư giãn', 'Camera'],
    camera: true, view: '2D',
    desc: 'Chụp hoặc quay bát bầu cua thật sau khi mở, máy trên điện thoại tự khoanh ba viên và đọc mặt. Lưu nhiều ván để xem bộ xúc xắc có bị lệch không. Dạy máy bằng ảnh bộ xúc xắc của bạn.',
    controls: 'Dạy máy bằng ảnh mẫu · Đọc ván: chụp/chọn ảnh hoặc clip · sửa ô nếu sai · Thống kê'
  },
  {
    id: 'drawhome', name: 'Vẽ Đường Về Nhà', url: 'https://drawhome.tanninh.id.vn',
    repo: 'draw-home', date: '2026-12-09', genre: ['Giải đố', 'Thư giãn'],
    view: '2D',
    desc: 'Vẽ đường cho từng người về ngôi nhà cùng màu, rồi tất cả cùng đi. Đừng để ai đụng nhau, đụng xe hay bị chó đuổi. 15 màn khó dần.',
    controls: 'Kéo ngón tay / chuột từ nhân vật về nhà · ↺ vẽ lại · ? gợi ý'
  },
  {
    id: 'chemtraicay', name: 'Chém Trái Cây', url: 'https://chemtraicay.tanninh.id.vn',
    repo: 'air-slice', date: '2026-12-07', genre: ['Hành động', 'Camera'],
    camera: true, view: '2D',
    desc: 'Bật camera, giơ ngón trỏ và vung tay để chém trái cây, né bom. Không có camera thì chém bằng chuột hoặc ngón tay.',
    controls: 'Vung ngón trỏ trước camera · hoặc kéo chuột / vuốt màn hình'
  },
  {
    id: 'seal-strike', name: 'Seal Strike — Kết Ấn Diệt Quỷ', url: 'https://seal-strike.tanninh.id.vn',
    repo: 'seal-strike', date: '2026-12-07', genre: ['Hành động', 'Camera', '3D'],
    camera: true, view: '3D',
    desc: 'Quái 3D bước ra từ cổng tím ngay trên hình camera của bạn. Kết ấn tay thật (kiểu ninja) để tung thuật tiêu diệt chúng.',
    controls: 'Kết ấn tay trước camera · hoặc bấm “Chơi bằng bàn phím”'
  },
  {
    id: 'trustissues', name: 'Trust Issues', url: 'https://trustissues.tanninh.id.vn',
    repo: 'dung-tin-san', date: '2026-12-06', genre: ['Nhảy màn', 'Troll'],
    view: '2D',
    desc: '10 màn nhảy toàn bẫy ẩn: sàn sụp, gai trồi, cửa bỏ chạy, phím bị đảo. Đừng tin thứ gì cả. Chết là chơi lại ngay.',
    controls: '← → di chuyển · Space nhảy · điện thoại có nút trên màn hình'
  },
  {
    id: 'muop', name: 'Mướp — Nuôi Mèo Ảo', url: 'https://muop.tanninh.id.vn',
    repo: 'muop', date: '2026-12-03', genre: ['Nuôi thú', 'Thư giãn'],
    view: '2D',
    desc: 'Nhặt một chú mèo mướp về nuôi ở góc ban công. Mèo sống theo giờ thật và lớn lên thành dạng khác nhau tuỳ cách bạn chăm.',
    controls: 'Chạm / bấm: cho ăn, tắm, dọn cát, vuốt ve, chơi mini-game'
  },
  {
    id: 'vucsau', name: 'Vực Sâu', url: 'https://vucsau.tanninh.id.vn',
    repo: 'vuc-sau', date: '2026-12-01', genre: ['Khám phá', '3D'],
    view: '3D',
    desc: 'Lái tàu ngầm nhỏ xuống đáy biển tối, chỉ có ngọn đèn pha. Tìm 5 hộp đen trong 5 xác tàu trước khi cạn dưỡng khí.',
    controls: 'WASD lái · Space/Shift nổi/lặn · F đèn · Q sonar · E thu hộp đen'
  },
  {
    id: 'sinhton', name: 'Đảo Sinh Tồn', url: 'https://sinhton.tanninh.id.vn',
    repo: 'dao-sinh-ton', date: '2026-11-26', genre: ['Bắn súng', 'Sinh tồn', '3D', 'Lái xe'],
    view: '3D',
    desc: 'Nhảy dù xuống rừng thông phủ tuyết cùng 35 đối thủ máy, bắn tỉa qua ống ngắm, lái xe jeep chạy bo và làm người cuối cùng còn đứng.',
    controls: 'Chuột nhìn/bắn · WASD đi · E nhặt/lên xe · V đổi góc nhìn · Z zoom ống ngắm'
  },
  {
    id: 'gta', name: 'Sài Gòn Truy Nã', url: 'https://gta.tanninh.id.vn',
    repo: 'saigon-truy-na', date: '2026-11-26', genre: ['Thế giới mở', 'Lái xe'],
    view: '2D',
    desc: 'Thả mình giữa Quận 1: nhảy lên bất kỳ xe máy hay ô tô nào, chạy phi vụ kiếm tiền và luồn hẻm cắt đuôi cảnh sát.',
    controls: 'WASD đi/lái · F lên xuống xe · Space thắng tay · H còi'
  },
  {
    id: 'ninja', name: 'Ninja Làng Mây', url: 'https://ninja.tanninh.id.vn',
    repo: 'nokia-ninja-game', date: '2026-11-26', genre: ['Hành động', 'Nhập vai', 'Retro'],
    view: '2D',
    desc: 'Ninja nhỏ rời Làng Mây, chém quái qua ba vùng đất, lên cấp, ném phi tiêu và hạ Hổ Vương — đúng chất game Java thời Nokia.',
    controls: '← → đi · ↑ nhảy · Space chém · C phi tiêu · hoặc phím số 4/6/2/5'
  }
];
