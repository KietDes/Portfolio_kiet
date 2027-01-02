/* Dữ liệu cho phần "Hỏi nhanh". Chỉ gồm thông tin Kiệt đã công khai trên trang. Phần hiểu câu hỏi nằm ở cuối file.
   Thêm câu mới: chép một mục trong "muc", sửa id, q (câu hỏi), k (từ khoá viết thường, không dấu), a (câu trả lời).
   Không đưa vào đây: tuổi, địa chỉ nhà, thu nhập, gia đình, giấy tờ, tài khoản. */
window.HOI_DAP = {
  nhan: { vi: 'Bạn hỏi:', en: 'You asked:' },
  xem: { vi: 'Xem phần này trên trang', en: 'See this section' },
  khong: {
    vi: 'Câu này nằm ngoài phần thông tin có trên trang. Bạn hỏi trực tiếp Kiệt nhé.',
    en: 'This is beyond what this page covers. Please ask Kiệt directly.'
  },
  rieng: {
    k: ['bao nhieu tuoi', 'may tuoi', 'tuoi', 'sinh nam', 'nam sinh', 'ngay sinh', 'sinh ngay', 'sinh thang', 'sinh vao', 'sinh nhat', 'que quan', 'que o dau', 'que', 'dia chi nha', 'nha o dau', 'so nha', 'nha rieng', 'nha kiet',
      'luong', 'muc luong', 'thu nhap', 'kiem duoc bao nhieu', 'gia dinh kiet', 'gia dinh ban', 'gia dinh anh', 'bo me', 'ba me', 'cha me', 'anh chi em', 'vo con', 'co vo', 'lay vo', 'ket hon',
      'ban gai', 'nguoi yeu', 'doc than', 'chinh tri', 'cmnd', 'cccd', 'can cuoc', 'ho chieu', 'mat khau', 'tai khoan ngan hang', 'so tai khoan', 'stk', 'benh', 'suc khoe', 'chieu cao', 'can nang',
      'bi mat', 'facebook ca nhan', 'tiktok ca nhan', 'co vo chua', 'vo chua', 'co con chua', 'may con', 'co gia dinh chua', 'lap gia dinh', 'co bo chua', 'co ny', 'song voi ai', 'tien luong', 'tai san', 'giau khong',
      'cao bao nhieu', 'nang bao nhieu', 'nguoi tinh nao', 'nguoi o dau', 'goc o dau', 'sinh ra o dau', 'ton bao nhieu tuoi', 'kiem bao nhieu', 'mot thang kiem', 'nha o',
      'age', 'how old', 'born', 'birthday', 'birth', 'hometown', 'home address', 'salary', 'income', 'earn', 'his family', 'your family', 'parents', 'wife', 'girlfriend', 'married', 'politics',
      'id number', 'passport', 'password', 'bank account', 'account number', 'health', 'height', 'weight', 'secret', 'secrets', 'single', 'relationship', 'boyfriend', 'children', 'kids', 'how rich', 'net worth', 'where do you live', 'where does he live', 'where does kiet live'],
    bo: ['chat luong', 'so luong', 'thoi luong', 'nang luong', 'dung luong', 'khoi luong', 'luu luong', 'san luong', 'luong cong viec', 'luong video', 'luong khach', 'luong view', 'luong xem', 'luong nguoi', 'luong theo doi', 'cuoi tuoi', 'tuoi sang', 'mau tuoi', 'benh vien'],
    vi: 'Đây là thông tin riêng tư nên trang này không công bố. Cần trao đổi công việc, bạn liên hệ trực tiếp với Kiệt.',
    en: 'That is private, so this page does not share it. To talk about work, please contact Kiệt directly.'
  },
  /* Việc trang chưa có thông tin: không trả lời "Có" bừa, mời hỏi thẳng Kiệt */
  ngoai: ['dam cuoi', 'anh cuoi', 'chup cuoi', 'quay cuoi', 'cuoi hoi', 'tiec cuoi', 'phong su cuoi', 'le cuoi', 'ngoai canh cuoi', 'chup the', 'anh the', 'hinh the', 'cuois', 'hinh cuoi', 'cho thue', 'thue may', 'thue thiet bi', 'thue studio', 'in an', 'am thanh', 'sua may', 'sua dien thoai',
    'lam mc', 'ca hat', 'ca si', 'biet tieng', 'noi tieng', 'gioi tieng', 'ngoai ngu', 'diem yeu', 'khuyet diem', 'han che gi', 'giai thuong', 'trang nay ai lam', 'web nay ai lam', 'ai lam trang', 'ai lam web', 'thoi tiet', 'ty gia', 'gia vang', 'gia xang', 'co phieu', 'crypto', 'bitcoin',
    'wedding', 'weddings', 'rent', 'rental', 'speak english', 'speak chinese', 'weakness', 'weaknesses', 'weather', 'award', 'awards'],
  gan: { vi: 'Hoặc xem câu gần với ý bạn:', en: 'Or see the closest questions:' },
  goi: ['dich-vu', 'du-an', 'cong-cu', 'kinh-nghiem', 'gia', 'lien-he'],
  muc: [
    { id: 'gioi-thieu', q: { vi: 'Kiệt là ai?', en: 'Who is Kiệt?' },
      k: ['la ai', 'gioi thieu', 've kiet', 'tom tat', 'who is', 'who are you', 'about', 'introduce', 'yourself', 'summary',
        'ten gi', 'ten day du', 'ho ten', 'noi ve', 'thong tin ve', 'thong tin ca nhan', 'ke ve', 'tieu su', 'profile', 'la nguoi the nao', 'nghe nghiep', 'nghe gi', 'lam nghe', 'tell me about', 'bio', 'ai la', 'nguoi nhu the nao', 'nguoi the nao'],
      a: { vi: 'Nguyễn Tuấn Kiệt làm media sự kiện và tự xây công cụ AI. Kiệt học kỹ sư Công nghệ Thông tin, hiện quản lý phim trường tại Trường Đại học Lạc Hồng, có hơn 3 năm làm truyền thông và từng quản lý ê-kíp hơn 10 người.',
           en: 'Nguyễn Tuấn Kiệt works in event media and builds AI tools. Trained as an IT engineer, Kiệt now manages the film studio at Lac Hong University, has more than 3 years in media and has managed crews of more than 10 people.' }, to: '#kinh-nghiem' },
    { id: 'dich-vu', q: { vi: 'Kiệt nhận những việc gì?', en: 'What work does Kiệt take on?' },
      k: ['nhan viec gi', 'nhan nhung viec', 'dich vu', 'nhan lam gi', 'services', 'service', 'offer', 'lam viec gi', 'biet lam', 'giup gi', 'ho tro gi', 'ho tro duoc', 'ho tro toi', 'chuyen gi', 'chuyen ve', 'chuyen mon', 'gioi gi', 'gioi ve',
        'gioi nhat', 'manh ve', 'manh gi', 'manh nhat', 'the manh', 'cung cap', 'mang nao', 'viec nao', 'cong viec nao', 'nhan job', 'nhan du an', 'nhan lam', 'biet gi', 'thue lam gi', 'dam nhan', 'phu trach gi', 'help with', 'do for me',
        'good at', 'specialize', 'specialty', 'expertise', 'capabilities', 'does kiet do', 'does he do', 'chuyen mang', 'mang gi', 'kind of work', 'type of work'],
      y: ['kha nang', 'nang luc', 'lam', 'nhan', 'giup', 'help', 'viec', 'work', 'lam gi', 'lam duoc gi', 'viec gi', 'what can', 'what do you do', 'giup toi', 'giup minh', 'help me', 'can do', 'media', 'can nguoi', 'tim nguoi', 'lam duoc viec', 'co the lam', 'what work', 'giup duoc'], w: .8,
      a: { vi: 'Sáu việc: sản xuất hình ảnh trọn gói (quay, chụp, dựng, thiết kế, livestream), quản trị kênh số, chiến lược marketing và thương hiệu, tối ưu quy trình bằng AI, đào tạo đội ngũ, và kèm riêng kỹ năng nghề.',
           en: 'Six things: full-service visual production (filming, photography, editing, design, livestream), managing digital channels, marketing and brand strategy, streamlining work with AI, team training, and one-to-one coaching.' }, to: '#giup-gi' },
    { id: 'su-kien', q: { vi: 'Kiệt có nhận quay sự kiện, livestream không?', en: 'Does Kiệt film and livestream events?' },
      k: ['su kien', 'livestream', 'live stream', 'truc tiep', 'phat song', 'hoi nghi', 'hoi thao', 'le hoi', 'man led', 'trinh chieu', 'event', 'events', 'conference', 'live',
        'khai truong', 'tiec', 'gala', 'year end', 'tat nien', 'tan nien', 'khai giang', 'hoi cho', 'san khau', 'concert', 'ca nhac', 'festival', 'le ra mat', 'chuong trinh', 'phat live', 'streaming'],
      x: ['noi chuyen truc tiep', 'gap truc tiep', 'lien he truc tiep', 'trao doi truc tiep', 'hoi truc tiep'], w: 1.3,
      a: { vi: 'Có. Kiệt nhận phần hình cho sự kiện: quay dựng, livestream, trình chiếu màn LED và quản lý đội kỹ thuật. Dự án gần đây nhất là Countdown Larue Lumifest Cần Thơ, đêm 31/12/2026.',
           en: 'Yes. Kiệt takes on the visual side of an event: filming and editing, livestream, LED wall playback and managing the technical crew. The most recent one is the Larue Lumifest countdown in Can Tho on 31/12/2026.' }, to: '#du-an' },
    { id: 'quay-dung', q: { vi: 'Kiệt có quay phim, chụp ảnh không?', en: 'Does Kiệt shoot video and photos?' },
      k: ['quay phim', 'quay dung', 'dung phim', 'dung video', 'edit', 'tvc', 'video', 'phim', 'chup anh', 'chup hinh', 'nhiep anh', 'ky yeu', 'highlight', 'recap', 'filming', 'film', 'editing', 'photography', 'photos', 'photo', 'videos',
        'quay video', 'lam video', 'lam phim', 'cat ghep', 'hau ky', 'bien tap', 'quay chup', 'chup', 'quay', 'phim tu lieu', 'phim doanh nghiep', 'phong su', 'trailer', 'chan dung', 'chinh anh', 'chinh hinh', 'sua anh', 'sua hinh', 'hinh anh', 'san xuat hinh anh', 'shoot', 'photographer', 'videographer', 'video editing', 'chup anh san pham', 'chup san pham', 'anh san pham', 'lam tvc', 'tvc quang cao', 'phim quang cao', 'video quang cao', 'quay quang cao', 'phim gioi thieu', 'video gioi thieu', 'clip gioi thieu'],
      a: { vi: 'Có. Kiệt quay phim, chụp ảnh và dựng: TVC, highlight sự kiện, phim tư liệu, kỷ yếu và ảnh sự kiện. Vài sản phẩm có ở phần Sản phẩm chọn lọc.',
           en: 'Yes. Kiệt films, photographs and edits: TVCs, event highlights, documentaries, yearbook films and event photos. Some of them are in the Selected work section.' }, to: '#san-pham' },
    { id: 'thiet-ke', q: { vi: 'Kiệt có nhận thiết kế không?', en: 'Does Kiệt do design work?' },
      k: ['thiet ke', 'poster', 'banner', 'an pham', 'do hoa', 'design', 'graphic',
        'logo cho', 'lam logo', 'brochure', 'to roi', 'standee', 'backdrop', 'bang ron', 'catalogue', 'name card', 'card visit', 'nhan dien thuong hieu', 'bo nhan dien', 'lam bia', 'anh bia', 'bia facebook', 'thiep moi'],
      a: { vi: 'Có. Kiệt thiết kế ấn phẩm truyền thông cho sự kiện, giáo dục, làm đẹp và dịch vụ ăn uống, dùng Photoshop và Illustrator.',
           en: 'Yes. Kiệt designs communication material for events, education, beauty and food services, working in Photoshop and Illustrator.' }, to: '#san-pham' },
    { id: 'kenh-so', q: { vi: 'Kiệt có quản lý fanpage, website không?', en: 'Does Kiệt manage fanpages and websites?' },
      k: ['fanpage', 'page', 'website', 'web', 'mang xa hoi', 'quan tri kenh', 'cham kenh', 'dang bai', 'social', 'social media',
        'quan ly fanpage', 'quan ly page', 'quan ly kenh', 'quan ly facebook', 'quan ly website', 'cham soc fanpage', 'cham soc kenh', 'cham page', 'cham fanpage', 'len lich', 'len bai', 'bao cao so lieu', 'quan tri website', 'zalo oa', 'manage page'],
      a: { vi: 'Có. Kiệt nhận quản trị fanpage, website và các kênh mạng xã hội: lên lịch nội dung, đăng bài, chăm kênh và báo cáo số liệu.',
           en: 'Yes. Kiệt manages fanpages, websites and social channels: content scheduling, posting, community care and reporting.' }, to: '#giup-gi' },
    { id: 'tiktok', q: { vi: 'Kết quả xây kênh TikTok ra sao?', en: 'How did the TikTok channels do?' },
      k: ['tiktok', 'tik tok', 'xay kenh', 'kenh', 'theo doi', 'luot thich', 'video ngan', 'followers', 'follower', 'likes', 'channel', 'channels', 'short video',
        'youtube', 'lam kenh', 'phat trien kenh', 'nguoi theo doi', 'follow', 'luot xem', 'trieu view', 'view', 'views', 'chien hoc hanh', 'dac nhan tam', 'xu huong', 'viral'],
      a: { vi: 'Kiệt đã tham gia phát triển hơn 10 kênh TikTok. Hai kênh tiêu biểu là Chiện Học Hành (22,8K theo dõi) và Đắc Nhân Tâm (16,9K theo dõi), cộng lại hơn 1,7 triệu lượt thích. Số đọc ngày 28/12/2026.',
           en: 'Kiệt has helped grow more than 10 TikTok channels. Two of them are Chiện Học Hành (22.8K followers) and Đắc Nhân Tâm (16.9K followers), with over 1.7 million likes between them. Figures read on 28 December 2026.' }, to: '#du-an' },
    { id: 'marketing', q: { vi: 'Kiệt có làm chiến lược marketing không?', en: 'Does Kiệt do marketing strategy?' },
      k: ['marketing', 'chien luoc', 'thuong hieu', 'dinh vi', 'quang cao', 'chay ads', 'ads', 'truyen thong', 'brand', 'branding', 'strategy', 'advertising',
        'quang ba', 'ke hoach truyen thong', 'tang doanh thu', 'tim khach', 'ban hang', 'chien dich', 'tuyen sinh', 'campaign', 'campaigns', 'digital marketing', 'promote'],
      a: { vi: 'Có. Kiệt làm định vị, thông điệp và kế hoạch truyền thông bám theo mục tiêu kinh doanh, rồi theo dõi bằng chỉ số. Riêng chạy quảng cáo trả phí, bạn nhắn Zalo để trao đổi cụ thể.',
           en: 'Yes. Kiệt works on positioning, messaging and a communication plan tied to business goals, then tracks it with numbers. For paid advertising, please message on Zalo to discuss.' }, to: '#giup-gi', z: 1 },
    { id: 'thuong-hieu-ca-nhan', q: { vi: 'Kiệt có xây thương hiệu cá nhân không?', en: 'Does Kiệt build personal brands?' },
      k: ['thuong hieu ca nhan', 'xay thuong hieu ca nhan', 'nhan hieu ca nhan', 'kenh ca nhan', 'hinh anh ca nhan', 'personal brand', 'personal branding', 'co ngoc', 'chillchill', 'chill chill', 'kol'],
      w: 1.6,
      a: { vi: 'Có. Kiệt đã xây kênh TikTok Cô Ngọc ChillChill cho một giảng viên Đại học Lạc Hồng, chủ đề tâm lý và phát triển bản thân. Kênh có 23 video và 14,9K lượt thích, số đọc ngày 28/12/2026.',
           en: 'Yes. Kiệt built the TikTok channel Cô Ngọc ChillChill for a Lac Hong University lecturer, on psychology and personal growth. It has 23 videos and 14.9K likes, read on 28 December 2026.' }, to: '#giup-gi' },
    { id: 'ai', q: { vi: 'Kiệt dùng AI vào việc gì?', en: 'How does Kiệt use AI?' },
      k: ['ai', 'tri tue nhan tao', 'tu dong hoa', 'toi uu quy trinh', 'toi uu', 'tiet kiem chi phi', 'automation', 'automate', 'artificial intelligence',
        'dung ai', 'ung dung ai', 'cong nghe ai', 'dung chatgpt', 'claude', 'gemini', 'prompt', 'tu dong', 'tiet kiem thoi gian', 'bot thoi gian', 'giam nhan su', 'use ai', 'dung ai lam gi', 'ai lam gi', 'ai giup', 'ai vao', 'chatgpt', 'midjourney', 'canva ai'],
      x: ['la ai', 'voi ai', 'cho ai', 'ai la', 'ai da', 'ai thue', 'cua ai', 'ai lam', 'nhung ai', 'co ai', 'gap ai'],
      a: { vi: 'Kiệt dùng AI để dựng quy trình làm việc, xây công cụ và web, hỗ trợ marketing, xây kênh và sản xuất media. Với doanh nghiệp, Kiệt rà lại cách đội đang làm rồi đưa AI vào những khâu lặp lại để bớt giờ công và chi phí.',
           en: 'Kiệt uses AI to design workflows, build tools and websites, and support marketing, channel growth and media production. For a business, Kiệt reviews how the team works, then brings AI into the repetitive steps to save hours and cost.' }, to: '#cong-cu' },
    { id: 'cong-cu', q: { vi: 'Kiệt đã tự làm những công cụ nào?', en: 'Which tools has Kiệt built?' },
      k: ['cong cu', 'tool', 'tools', 'phan mem tu lam', 'ung dung', 'app', 'apps', 'tkup show', 'phototk', 'videotk', 'tkup post', 'design studio', 'dang bai nhieu trang', 'dang bai tu dong', 'dung video tu dong', 'hen gio dang bai', 'tri thuc', 'tieng trung', 'demo', 'tu lam', 'tu xay', 'built',
        'lam app', 'lam tool', 'viet phan mem', 'lam phan mem', 'viet app', 'lap trinh', 'code', 'viet code', 'coding', 'programming', 'software built', 'nhung tool', 'phan mem trinh chieu', 'cong cu trinh chieu', 'tool trinh chieu', 'phan mem kiet lam', 'phan mem viet', 'phan mem tu viet', 'chinh hinh hang loat', 'chinh anh hang loat'],
      w: 1.3,
      a: { vi: 'Kiệt tự làm 14 công cụ và web. Sáu cái tiêu biểu: TKUP Show (trình chiếu sự kiện), PhotoTK (chỉnh hình hàng loạt), VideoTK (dựng video tự động), TKUP Post (đăng bài nhiều trang, đang thử nghiệm), Trợ lý tiếng Trung và Tri Thức 50′. So với cách làm thủ công, chúng giúp bớt nhiều giờ công và nhân sự. Muốn xem chạy thật, bạn hẹn một buổi demo qua Zalo.',
           en: 'Kiệt has built 14 tools and websites. Six of them: TKUP Show (event presentation), PhotoTK (batch photo editing), VideoTK (automatic video builder), TKUP Post (posting to many pages, in testing), a Chinese study assistant and Tri Thức 50′. Compared with doing the work by hand, they save many hours and people. To see them running, book a demo on Zalo.' }, to: '#cong-cu', z: 1 },
    { id: 'dao-tao', q: { vi: 'Kiệt có nhận đào tạo đội ngũ không?', en: 'Does Kiệt train teams?' },
      k: ['dao tao', 'huan luyen', 'tap huan', 'huong dan', 'lop hoc', 'workshop', 'giang vien', 'hoc sinh', 'sinh vien', 'nhan su', 'training', 'train', 'teach', 'teaching',
        'day hoc', 'nhan day', 'co day', 'day nhom', 'day cho', 'day nhan vien', 'day ai', 'khoa hoc', 'mo lop', 'giang day', 'day quay', 'day chup', 'day thiet ke', 'hoc vien', 'courses', 'course', 'teacher'],
      w: 1.3,
      a: { vi: 'Có. Kiệt hướng dẫn nhân sự, giảng viên, học sinh và sinh viên về máy quay, phần mềm dựng, thiết kế và ứng dụng AI vào công việc. Kiệt có chứng chỉ nghiệp vụ sư phạm.',
           en: 'Yes. Kiệt trains staff, lecturers and students in cameras, editing software, design and applying AI at work. Kiệt holds a teaching skills certificate.' }, to: '#giup-gi' },
    { id: 'gia-su', q: { vi: 'Kiệt có nhận kèm riêng không?', en: 'Does Kiệt offer private coaching?' },
      k: ['gia su', 'kem rieng', 'day kem', 'mot kem mot', '1 kem 1', 'hoc rieng', 'tutor', 'tutoring', 'coaching', 'private lesson', 'private lessons',
        'hoc voi', 'hoc quay', 'hoc dung', 'hoc chup', 'hoc edit', 'hoc thiet ke', 'hoc lam', 'muon hoc', 'day rieng', 'xin hoc', 'theo hoc', 'day toi', 'day minh', 'day em', 'day 1', 'learn from', 'learn', 'lessons', 'mentor', 'hoc tro', 'nhan hoc tro'],
      w: 1.3,
      a: { vi: 'Có. Kiệt nhận kèm riêng một kèm một về quay dựng, thiết kế, xây kênh và ứng dụng AI, theo lộ trình riêng của từng người.',
           en: 'Yes. Kiệt offers one-to-one coaching in filming, editing, design, channel building and applied AI, on a path set for each learner.' }, to: '#giup-gi' },
    { id: 'lai-xe', q: { vi: 'Kiệt có nhận lái xe, chụp ảnh du lịch không?', en: 'Does Kiệt drive and photograph family trips?' },
      k: ['lai xe', 'tai xe', 'chup anh du lich', 'anh du lich', 'du lich', 'di choi', 'chuyen di', 'driver', 'drive', 'travel', 'trip', 'trips', 'tour',
        'thue xe', 'cho di'],
      a: { vi: 'Đây là việc Kiệt nhận thêm ngoài giờ, dành cho khách quen: lái xe đưa gia đình bạn đi du lịch và lo luôn phần ảnh, video của chuyến đi. Bạn nhắn Zalo để hỏi lịch.',
           en: 'This is something Kiệt takes on outside working hours, for returning clients: driving your family on the trip and taking the photos and video along the way. Message on Zalo to ask about dates.' }, to: '#triet-ly', z: 1 },
    { id: 'gia', q: { vi: 'Chi phí thế nào?', en: 'How much does it cost?' },
      k: ['gia', 'bao gia', 'chi phi', 'bao nhieu tien', 'gia ca', 'phi', 'ngan sach', 'price', 'prices', 'pricing', 'cost', 'costs', 'rate', 'rates', 'how much', 'quote', 'budget', 'fee',
        'bao tien', 'nhieu tien', 'may tien', 'tien cong', 'thu lao', 'cat xe', 'ton bao nhieu', 'het bao nhieu', 're khong', 'dat khong', 'mac khong', 'bang gia', 'hoc phi', 'mien phi', 'charge', 'charges', 'expensive', 'cheap', 'tien', 'bao nhieu 1', 'bao nhieu mot', 'bao nhieu moi', 'video bao nhieu', 'quay bao nhieu', 'chup bao nhieu', 'thiet ke bao nhieu', 're nhat', 'dat nhat', 'giam gia', 'khuyen mai', 'discount', 'gois nao', 'gois re', 'gois bao nhieu', 'gois'],
      x: ['gia dinh', 'gia su', 'danh gia', 'tham gia', 'gia tri', 'chuyen gia', 'quoc gia', 'tien do', 'tien trinh', 'uu tien', 'thu tien', 'phuong tien', 'gia vang', 'gia xang', 'gia nha', 'gia ca phe', 'gia do la', 'bao nhieu video', 'bao nhieu clip', 'bao nhieu du an', 'bao nhieu san pham', 'bao nhieu ngay', 'how much experience'], y: ['bao nhieu'], w: 3,
      a: { vi: 'Chi phí tuỳ quy mô và thời hạn của từng việc nên trang không ghi giá sẵn. Bạn nhắn Zalo 0971 367 503, nói rõ bạn cần gì và khi nào, Kiệt sẽ báo giá cụ thể.',
           en: 'Cost depends on the size and deadline of each job, so no prices are listed here. Message Zalo 0971 367 503 with what you need and when, and Kiệt will send a specific quote.' }, z: 1 },
    { id: 'lien-he', q: { vi: 'Liên hệ Kiệt bằng cách nào?', en: 'How do I contact Kiệt?' },
      k: ['lien he', 'lien lac', 'so dien thoai', 'sdt', 'dien thoai', 'zalo', 'email', 'mail', 'goi', 'nhan tin', 'facebook', 'fb', 'contact', 'phone', 'call', 'reach', 'message',
        'ket noi', 'gap kiet', 'gap truc tiep', 'gap mat', 'muon gap', 'noi chuyen', 'so dt', 'so may', 'xin so', 'cho so', 'so zalo', 'nhan cho', 'nhan kiet', 'dat lich', 'dat hen', 'hen gap', 'tu van', 'trao doi', 'book', 'booking', 'get in touch', 'whatsapp', 'number', 'talk to', 'tu van giup', 'lien he truc tiep', 'nhan tin o dau', 'lien he o dau', 'goi so nao', 'goi so'],
      x: ['tron goi', 'goi dich vu', 'nhan kiet lam', 'noi chuyen voi may', 'bang dien thoai'],
      a: { vi: 'Bạn gọi hoặc nhắn Zalo số 0971 367 503, hoặc gửi email tới kiet.nt.media@gmail.com. Kiệt nhận liên hệ công việc qua ba kênh này.',
           en: 'Call or message Zalo on 0971 367 503, or email kiet.nt.media@gmail.com. Kiệt takes work enquiries through these three channels.' }, to: '#lien-he', z: 1 },
    { id: 'khu-vuc', q: { vi: 'Kiệt làm việc ở khu vực nào?', en: 'Where is Kiệt based?' },
      k: ['khu vuc', 'dia chi', 'dong nai', 'bien hoa', 'tinh nao', 'sai gon', 'ho chi minh', 'hcm', 'tphcm', 'di tinh', 'location', 'based', 'area', 'song o', 'van phong', 'tru so', 'ha noi', 'binh duong', 'vung tau', 'can tho', 'da nang',
        'lam xa', 'di xa', 'ngoai tinh', 'toan quoc', 'tan noi', 'tu xa', 'online', 'remote', 'di chuyen', 'tinh khac', 'noi khac', 'live in', 'located', 'city', 'travel to', 'travel for work', 'do you travel', 'willing to travel', 'office', 'your office'],
      y: ['o dau', 'where'],
      a: { vi: 'Kiệt làm việc tại Trấn Biên, Đồng Nai. Việc ở nơi khác, bạn nhắn Zalo để trao đổi lịch và cách di chuyển. Địa chỉ nhà riêng không công bố trên trang.',
           en: 'Kiệt is based in Trấn Biên, Đồng Nai, Vietnam. For work elsewhere, message on Zalo to discuss dates and travel. The home address is not shared on this page.' }, z: 1 },
    { id: 'kinh-nghiem', q: { vi: 'Kiệt có bao nhiêu năm kinh nghiệm?', en: 'How much experience does Kiệt have?' },
      k: ['kinh nghiem', 'bao nhieu nam', 'may nam', 'lam lau chua', 'noi lam viec', 'manacos', 'experience', 'years', 'worked', 'background', 'career', 'bao lau roi', 'lam lau', 'vao nghe', 'tu nam nao', 'lam nghe bao lau', 'lam duoc bao lau',
        'qua trinh', 'tung lam o', 'cong ty cu', 'lam o cong ty', 'how long have', 'previous job', 'previous jobs', 'truoc day lam gi', 'truoc kia lam gi', 'truoc day lam o', 'how much experience', 'tung lam o dau'],
      x: ['bao lau xong'],
      y: ['tung lam', 'truoc day', 'truoc kia'],
      a: { vi: 'Hơn 3 năm làm truyền thông. Từ 08/2025 đến nay Kiệt quản lý phim trường tại Trường Đại học Lạc Hồng, trước đó làm truyền thông Khoa Công nghệ Thông tin của trường (03/2023 – 08/2025). Song song với công việc ở trường, Kiệt từng quản lý truyền thông Công ty The Manacos (01/2024 – 01/2026).',
           en: 'More than 3 years in media. Since 08/2025 Kiệt has managed the film studio at Lac Hong University, after working in media for its Faculty of Information Technology (03/2023 – 08/2025). Alongside the university work, Kiệt was also media manager at The Manacos (01/2024 – 01/2026).' }, to: '#kinh-nghiem' },
    { id: 'quan-ly', q: { vi: 'Kiệt từng quản lý bao nhiêu người?', en: 'How many people has Kiệt managed?' },
      k: ['quan ly bao nhieu', 'bao nhieu nhan su', 'quan ly nhom', 'quan ly doi', 'quan ly ekip', 'quan ly e kip', 'quan ly nhan su', 'quy mo doi', 'doi nhom', 'dan dat', 'lanh dao', 'team', 'ekip', 'e kip', 'manage', 'managed', 'team size', 'how many people', 'lead a team', 'leadership', 'crew',
        'bao nhieu nguoi', 'may nguoi', 'bao nhieu thanh vien', 'bao nhieu nhan vien', 'quan ly nguoi', 'quan ly duoc bao nhieu', 'mot minh', 'co nhom', 'co doi', 'nhan vien cua', 'people'],
      a: { vi: 'Kiệt từng quản lý ê-kíp hơn 10 người. Ở Countdown Trấn Biên và Long Khánh 2026, Kiệt quản lý đội ngũ kỹ thuật.',
           en: 'Kiệt has managed crews of more than 10 people. At Countdown 2026 in Trấn Biên and Long Khánh, Kiệt managed the technical crew.' }, to: '#kinh-nghiem' },
    { id: 'hien-tai', q: { vi: 'Hiện Kiệt đang làm gì?', en: 'What is Kiệt doing now?' },
      k: ['hien tai', 'hien nay', 'lac hong', 'phim truong', 'currently', 'current', 'studio', 'bay gio', 'dang lam gi', 'lam o dau', 'lam viec o dau', 'dang lam viec', 'chuc vu', 'vi tri', 'chuc danh', 'noi cong tac', 'position', 'job title',
        'where does kiet work', 'where does he work', 'nowadays', 'these days', 'cong viec hien tai', 'dang cong tac', 'cong tac o', 'cong tac tai', 'work for now'],
      y: ['dang lam', 'now', 'cong viec hien tai'],
      a: { vi: 'Hiện Kiệt quản lý phim trường tại Trường Đại học Lạc Hồng: vận hành thiết bị quay dựng, sản xuất nội dung tuyển sinh và hướng dẫn sinh viên thực hành.',
           en: 'Kiệt currently manages the film studio at Lac Hong University: running the filming and editing equipment, producing admissions content and guiding students in practice sessions.' }, to: '#kinh-nghiem' },
    { id: 'hoc-van', q: { vi: 'Kiệt học gì, có chứng chỉ nào?', en: 'What did Kiệt study?' },
      k: ['hoc van', 'bang cap', 'truong nao', 'tot nghiep', 'chung chi', 'ky su', 'nganh gi', 'hoc gi', 'hoc nganh', 'education', 'degree', 'certificate', 'certificates', 'study', 'studied', 'university', 'graduate',
        'hoc o dau', 'hoc truong', 'dai hoc', 'trinh do', 'bang gi', 'co bang', 'chuyen nganh', 'hoc xong', 'ra truong', 'hoc cong nghe', 'major', 'college', 'school', 'qualification', 'qualifications'],
      a: { vi: 'Kỹ sư Công nghệ Thông tin, Trường Đại học Lạc Hồng. Chứng chỉ: Nghiệp vụ sư phạm, Quản lý thời gian (PACE), Truyền thông số (ENS Go Digital).',
           en: 'Engineer in Information Technology, Lac Hong University. Certificates: teaching skills, time management (PACE), digital communications (ENS Go Digital).' }, to: '#kinh-nghiem' },
    { id: 'ky-nang', q: { vi: 'Kiệt dùng thiết bị, phần mềm gì?', en: 'What equipment and software does Kiệt use?' },
      k: ['ky nang', 'phan mem', 'premiere', 'photoshop', 'lightroom', 'illustrator', 'capcut', 'obs', 'thiet bi', 'may quay', 'may anh', 'gimbal', 'drone', 'flycam', 'may gi', 'dung may', 'may moc', 'skills', 'skill', 'software', 'equipment', 'gear', 'camera', 'cameras',
        'may nao', 'dung may gi', 'ong kinh', 'lens', 'phan mem nao', 'phan mem gi', 'cong cu quay', 'dung cu', 'do nghe', 'den studio', 'sony', 'canon', 'kit'],
      x: ['may cai gi'],
      a: { vi: 'Thiết bị: máy quay, máy ảnh, gimbal, drone, đèn. Phần mềm: Premiere Pro, CapCut, OBS, Photoshop, Lightroom Classic, Illustrator. Cộng thêm AI cho quy trình, công cụ, web và marketing.',
           en: 'Equipment: video and photo cameras, gimbal, drone, lights. Software: Premiere Pro, CapCut, OBS, Photoshop, Lightroom Classic, Illustrator. Plus AI for workflows, tools, web and marketing.' }, to: '#kinh-nghiem' },
    { id: 'du-an', q: { vi: 'Dự án nào tiêu biểu nhất?', en: 'What are the standout projects?' },
      k: ['du an', 'da lam gi', 'san pham', 'portfolio', 'thanh tich', 'ket qua', 'noi bat', 'tieu bieu', 'projects', 'project', 'results', 'achievements', 'best work', 'highlights', 'da tung lam', 'da lam duoc', 'san pham nao', 'xem san pham',
        'tac pham', 'showreel', 'show reel', 'xem thu', 'xem mau', 'video mau', 'mau san pham', 'thanh tuu', 'hinh da chup', 'clip da lam', 'previous work', 'past work', 'samples', 'examples', 'work samples', 'show me', 'cho coi', 'coi thu', 'cho xem', 'coi san pham'],
      y: ['da lam'],
      a: { vi: 'Các dự án tiêu biểu: Countdown Larue Lumifest Cần Thơ (quay chụp hậu trường), Countdown Trấn Biên và Long Khánh 2026 (quản lý đội ngũ kỹ thuật và chất lượng hình ảnh), cuộc thi RoboG Việt Nam (TVC và recap dựng ngay trong ngày chung kết), và phát triển hơn 10 kênh TikTok. Muốn xem thêm dự án đúng mảng của bạn, bạn nhắn Zalo cho Kiệt.',
           en: 'The standouts: the Larue Lumifest countdown in Can Tho (behind-the-scenes photos and video), Countdown 2026 in Trấn Biên and Long Khánh (technical crew and image quality), the RoboG Vietnam competition (TVC, plus a recap cut on finals day), and growing more than 10 TikTok channels. To see more projects in your own field, message Kiệt on Zalo.' }, to: '#du-an', z: 1 },
    { id: 'countdown', q: { vi: 'Kiệt làm gì ở các đêm Countdown?', en: 'What did Kiệt do at the countdown shows?' },
      k: ['countdown', 'giao thua', 'tran bien', 'long khanh', 'new year'],
      w: 2,
      a: { vi: 'Ở Countdown Trấn Biên và Long Khánh 2026, Kiệt quản lý đội ngũ kỹ thuật, chuẩn bị không gian và đảm bảo chất lượng hình ảnh. Một năm sau, ở Countdown Larue Lumifest Cần Thơ, Kiệt quay và chụp hậu trường.',
           en: 'At Countdown 2026 in Trấn Biên and Long Khánh, Kiệt managed the technical crew, prepared the space and kept the image quality up to standard. A year later, at the Larue Lumifest countdown in Can Tho, Kiệt filmed and photographed behind the scenes.' }, to: '#du-an' },
    { id: 'larue', q: { vi: 'Kiệt làm gì ở Larue Lumifest?', en: 'What did Kiệt do at Larue Lumifest?' },
      k: ['larue', 'laura', 'lumifest', 'bia larue', 'can tho', 'bts', 'hau truong', 'behind the scenes', 'camera crew'],
      w: 2.2,
      a: { vi: 'Ở Countdown Larue Lumifest Cần Thơ, Kiệt quay và chụp hậu trường (BTS) trong đội máy quay, từ buổi tổng duyệt 30/12 đến đêm diễn 31/12/2026: hơn 480 ảnh đã chỉnh và hơn 370 clip.',
           en: 'At the Larue Lumifest countdown in Can Tho, Kiệt filmed and photographed behind the scenes (BTS) with the camera crew, from the rehearsal on 30/12 to the show on 31/12/2026: more than 480 edited photos and more than 370 clips.' }, to: '#du-an' },
    { id: 'robog', q: { vi: 'Kiệt làm gì ở cuộc thi RoboG?', en: 'What did Kiệt do for RoboG?' },
      k: ['robog', 'robo g', 'robot', 'ubtech'],
      w: 2,
      a: { vi: 'Với cuộc thi RoboG Việt Nam của UBTECH, Kiệt sản xuất TVC quảng bá (06/2024) và dựng video recap chiếu ngay trong ngày chung kết (09/2024).',
           en: 'For UBTECH’s RoboG Vietnam competition, Kiệt produced the promo TVC (06/2024) and cut the recap video that was screened on finals day (09/2024).' }, to: '#du-an' },
    { id: 'khach-hang', q: { vi: 'Kiệt đã làm với những ai?', en: 'Who has Kiệt worked with?' },
      k: ['khach hang', 'doi tac', 'lam cho ai', 'lam voi ai', 'thuong hieu nao', 'cong ty nao', 'viettel', 'vnpt', 'clients', 'client', 'partners', 'customers', 'brands', 'worked with',
        'khach nao', 'doanh nghiep nao', 'don vi nao', 'ai thue', 'ai da thue', 'ai da lam', 'hop tac voi ai', 'tung hop tac', 'lam cho cong ty nao', 'lam cho nhung ai', 'lam viec voi ai', 'uy tin', 'tin tuong', 'dang tin', 'tin duoc', 'trusted', 'companies', 'company', 'khach cu', 'khach', 'hop tac voi nhung', 'thuong hieu lon', 'cong ty lon', 'work with', 'did you work with', 'who did you'],
      a: { vi: 'Kiệt đã làm cùng 26 khách hàng và đối tác, trong đó có Đại học Lạc Hồng, Viettel, VNPT Biên Hòa, UBTECH Việt Nam, Sở Khoa học và Công nghệ Đồng Nai, Talks English và The Manacos.',
           en: 'Kiệt has worked with 26 clients and partners, among them Lac Hong University, Viettel, VNPT Biên Hòa, UBTECH Vietnam, the Đồng Nai Department of Science and Technology, Talks English and The Manacos.' } },
    { id: 'quy-trinh', q: { vi: 'Kiệt làm việc theo quy trình nào?', en: 'What is Kiệt’s working process?' },
      k: ['quy trinh', 'quy trinh lam viec', 'cach lam viec', 'lam viec the nao', 'cac buoc', 'process', 'how do you work', 'workflow', 'steps',
        'bat dau tu dau', 'bat dau the nao', 'bat dau nhu the nao', 'cac giai doan', 'trinh tu', 'lam viec ra sao', 'lam viec nhu the nao', 'gom nhung buoc', 'may buoc', 'how does it work', 'get started', 'how to start'],
      a: { vi: 'Năm bước: nghiên cứu, lập kế hoạch, sản xuất, đánh giá, tối ưu. Trước khi nhận việc, Kiệt nói rõ làm được hay không và làm ra sao.',
           en: 'Five steps: research, plan, produce, review, improve. Before taking a job, Kiệt says clearly whether it can be done, and how.' }, to: '#giup-gi' },
    { id: 'triet-ly', q: { vi: 'Triết lý làm việc của Kiệt là gì?', en: 'What principles does Kiệt work by?' },
      k: ['triet ly', 'quan diem', 'nguyen tac', 'dao phat', 'ton giao', 'theo dao', 'nhan qua', 'chanh niem', 'vo thuong', 'biet du', 'win win', 'cung thang', 'philosophy', 'values', 'principles', 'buddhism', 'religion',
        'phat giao', 'phat phap', 'theo phat', 'phong cach lam viec', 'tieu chi', 'phuong cham', 'gia tri song', 'motto', 'mindset'],
      a: { vi: 'Kiệt mang vài điều học từ đạo Phật vào công việc: nhân quả (chuẩn bị kỹ), chánh niệm (trọn tâm vào việc đang làm), vô thường (luôn có phương án dự phòng), biết đủ (nhận đúng sức). Cùng với đó là nguyên tắc win-win: hợp tác chỉ bền khi đôi bên cùng thắng.',
           en: 'Kiệt brings a few lessons from Buddhism to work: cause and effect (prepare well), mindfulness (full attention on the task), impermanence (always a backup plan), knowing enough (take on only what can be done well). Alongside them is a win-win rule: a partnership only lasts when both sides win.' }, to: '#triet-ly' },
    { id: 'so-thich', q: { vi: 'Ngoài công việc Kiệt thích gì?', en: 'What does Kiệt enjoy outside work?' },
      k: ['so thich', 'thich gi', 'ngoai gio', 'thoi gian ranh', 'the thao', 'bong da', 'chay bo', 'cau long', 'cau ca', 'leo nui', 'hobby', 'hobbies', 'free time', 'sports', 'sport', 'football', 'running', 'badminton', 'fishing', 'hiking',
        'dam me', 'giai tri', 'luc ranh', 'choi mon gi', 'choi the thao', 'ranh roi', 'fun', 'ranh lam gi', 'da banh', 'da bong', 'choi gi', 'das banh', 'das bong'],
      a: { vi: 'Ngoài giờ làm, Kiệt chơi bóng đá, chạy bộ, đánh cầu lông, câu cá và leo núi.',
           en: 'Outside work, Kiệt plays football, runs, plays badminton, goes fishing and hikes.' }, to: '#triet-ly' },
    { id: 'cv', q: { vi: 'Tải CV của Kiệt ở đâu?', en: 'Where can I download the CV?' },
      k: ['cv', 'ho so', 'so yeu ly lich', 'resume',
        'download'],
      a: { vi: 'Bạn bấm nút Tải CV ở phần Liên hệ, gần cuối trang.', en: 'Use the Download CV button in the Contact section near the end of the page.' }, to: '#lien-he' },
    { id: 'lich', q: { vi: 'Khi nào Kiệt nhận được việc?', en: 'When is Kiệt available?' },
      k: ['thoi gian lam viec', 'gio lam viec', 'lich', 'con nhan viec', 'nhan viec khong', 'co ranh', 'cuoi tuan', 'ngay le', 'ban dem', 'available', 'availability', 'hours', 'schedule', 'ranh khong', 'co ranh khong', 'dang ranh', 'con nhan',
        'nhan them', 'thu bay', 'chu nhat', 'buoi toi', 'gio nao', 'ngay nao', 'free on', 'weekend', 'weekends', 'ranh', 'tet co lam', 'dip tet', 'nghi tet'],
      y: ['khi nao', 'when', 'bao gio', 'luc nao'],
      a: { vi: 'Lịch thay đổi theo từng dự án. Bạn nhắn Zalo 0971 367 503 kèm ngày bạn cần, Kiệt trả lời rõ là nhận được hay không.',
           en: 'The schedule changes with each project. Message Zalo 0971 367 503 with your dates and Kiệt will tell you clearly whether the date works.' }, z: 1 },
    { id: 'hop-tac', q: { vi: 'Muốn hợp tác hoặc tuyển dụng thì sao?', en: 'What about hiring or collaborating?' },
      k: ['tuyen dung', 'ung tuyen', 'nhan vao lam', 'toan thoi gian', 'full time', 'part time', 'ban thoi gian', 'freelance', 'hop tac', 'cong tac', 'thue', 'hire', 'hiring', 'job', 'collaborate', 'collaboration', 'recruit',
        'lam chung', 'cong tac vien', 'phong van', 'di lam cho', 'nhan viec chinh thuc', 'co dinh', 'interview', 'partnership', 'work together', 'work with you', 'work for us', 'join our', 'muon tuyen', 'can tuyen', 'tuyen nguoi', 'tuyen nhan vien', 'tuyen kiet'],
      a: { vi: 'Về cơ hội hợp tác hay tuyển dụng, bạn nhắn Zalo 0971 367 503 để trao đổi trực tiếp với Kiệt.',
           en: 'For hiring or collaboration, please message Zalo 0971 367 503 to talk with Kiệt directly.' }, z: 1 },
    { id: 'muon-tra', q: { vi: 'Hệ thống mượn trả phim trường làm được gì?', en: 'What does the studio loan system do?' },
      k: ['muon tra', 'he thong muon', 'muon thiet bi', 'muon phim truong', 'muon studio', 'muon phong', 'muon may', 'dat phong', 'quan ly thiet bi', 'he thong quan ly', 'lam he thong', 'phan mem quan ly', 'loan system', 'booking system', 'equipment loan', 'management system'],
      w: 1.5,
      a: { vi: 'Đây là hệ thống Kiệt tự xây cho phim trường Đại học Lạc Hồng, xong tháng 12/2026. Người mượn xem giờ trống rồi gửi phiếu, phiếu trong mức quy định được duyệt ngay, phiếu vượt mức chờ quản lý. Hệ thống gửi email xác nhận, nhắc trả và khoá quyền mượn khi trễ nhiều lần.',
           en: 'Kiệt built this system for the Lac Hong University film studio, finished in 12/2026. Borrowers check free slots and send a request. Requests within the limits are approved at once, larger ones wait for the manager. It emails confirmations and return reminders, and suspends borrowing after repeated late returns.' }, to: '#kinh-nghiem' },
    { id: 'lam-web', q: { vi: 'Kiệt có làm website, landing page không?', en: 'Does Kiệt build websites and landing pages?' },
      k: ['lam web', 'lam website', 'lam trang web', 'thiet ke web', 'thiet ke website', 'viet web', 'xay web', 'landing page', 'landing', 'tao web', 'tao trang web', 'web cho', 'build website', 'build websites', 'build a website', 'web design', 'website design', 'make a website', 'web tao', 'web thiep', 'thiep tet', 'thiep chuc tet', 'anh tot nghiep', 'chon nganh', 'tro choi', 'cau lac bo', 'clb', 'lab', 'club'],
      w: 1.4,
      a: { vi: 'Có. Kiệt tự làm được trang web và landing page. Với Đại học Lạc Hồng, Kiệt đã làm năm trang: câu lạc bộ T&A Lab, tạo thiệp Tết, ảnh tốt nghiệp, mượn studio và trò chơi chọn ngành.',
           en: 'Yes. Kiệt builds websites and landing pages. For Lac Hong University there are five: the T&A Lab club, a Tết card maker, graduation photos, studio booking and a game for choosing a major.' }, to: '#giup-gi' },
    { id: 'noi-dung', q: { vi: 'Kiệt có viết nội dung, kịch bản không?', en: 'Does Kiệt write content and scripts?' },
      k: ['viet noi dung', 'lam noi dung', 'viet content', 'content', 'viet bai', 'kich ban', 'ke hoach noi dung', 'y tuong', 'noi dung', 'script', 'scripts', 'copywriting', 'writing', 'write'],
      a: { vi: 'Có. Kiệt lên kế hoạch và viết nội dung cho mạng xã hội, video và chiến dịch tuyển sinh, lo từ kịch bản đến bản giao cuối.',
           en: 'Yes. Kiệt plans and writes content for social media, video and admissions campaigns, from script to final delivery.' }, to: '#giup-gi' },
    { id: 'nganh', q: { vi: 'Kiệt từng làm cho ngành nào?', en: 'Which industries has Kiệt worked in?' },
      k: ['nganh nao', 'nganh hang', 'linh vuc', 'spa', 'tham my', 'phong kham', 'lam dep', 'my pham', 'nha hang', 'quan an', 'an uong', 'quan cafe', 'giao duc', 'trung tam', 'truong hoc', 'esgen', 'bling kim', 'talks english', 'ai robotic', 'industry', 'industries', 'beauty', 'clinic', 'restaurant', 'education sector', 'sector'],
      x: ['hop nganh nao', 'hoc nganh nao'], w: 1.5,
      a: { vi: 'Giáo dục (Đại học Lạc Hồng, Talks English), làm đẹp (phòng khám ESgen, Bling Kim, The Manacos), công nghệ (AI Robotic, UBTECH) và thiết kế cho dịch vụ ăn uống.',
           en: 'Education (Lac Hong University, Talks English), beauty (ESgen and Bling Kim clinics, The Manacos), technology (AI Robotic, UBTECH) and design for food services.' }, to: '#giup-gi' },
    { id: 'so-luong', q: { vi: 'Kiệt đã làm bao nhiêu sản phẩm?', en: 'How many projects has Kiệt done?' },
      k: ['bao nhieu san pham', 'bao nhieu video', 'bao nhieu clip', 'bao nhieu du an', 'bao nhieu su kien', 'bao nhieu livestream', 'bao nhieu thiet ke', 'bao nhieu anh', 'may du an', 'may san pham', 'so luong san pham', 'how many videos', 'how many projects', 'how many events', 'so luong video', 'so luong'],
      a: { vi: 'Theo Kiệt tự thống kê đến 08/2025: dựng video hơn 40, thiết kế hơn 35, chụp hình hơn 30, quay phim hơn 20 và livestream hơn 8.',
           en: 'By Kiệt’s own count up to 08/2025: over 40 videos edited, 35 designs, 30 photo shoots, 20 filming jobs and 8 livestreams.' }, to: '#giup-gi' },
    { id: 'diem-manh', q: { vi: 'Vì sao nên chọn Kiệt?', en: 'Why choose Kiệt?' },
      k: ['vi sao', 'tai sao', 'sao phai', 'nen chon', 'sao nen', 'diem manh', 'khac gi', 'khac biet', 'uu diem', 'loi the', 'co gi hay', 'co gi dac biet', 'dac biet', 'why', 'why choose', 'strength', 'strengths', 'different', 'stand out', 'advantage'],
      a: { vi: 'Kiệt vừa làm hình ảnh vừa có nền tảng kỹ sư Công nghệ Thông tin, nên tự xây được công cụ AI cho công việc. Bạn chỉ cần một đầu mối từ kịch bản đến bản giao cuối, và được nói rõ từ đầu việc nào làm được, việc nào không.',
           en: 'Kiệt works in visual media and has an IT engineering background, so the AI tools for the job are built in-house. You deal with one contact from script to final delivery, and hear from the start what can and cannot be done.' }, to: '#du-an' },
    { id: 'sap-toi', q: { vi: 'Sắp tới Kiệt làm sự kiện gì?', en: 'What events are coming up?' },
      k: ['sap toi', 'sap dien ra', 'thoi gian toi', 'nam sau', 'nam toi', 'du dinh', 'ke hoach sap toi', 'ke hoach nam', 'tuong lai', 'upcoming', 'coming up', 'next event', 'future', 'next year', 'plans', 'co ke hoach gi', 'ke hoach gi', 'nam 2027', 'sang nam'],
      w: 1.5,
      a: { vi: 'Sắp tới Kiệt còn làm nhiều sự kiện lớn. Hình ảnh và phần việc sẽ được cập nhật ở cuối phần Dự án.',
           en: 'More large events are ahead. Photos and Kiệt’s part in them will be added at the end of the Projects section.' }, to: '#du-an' },
    { id: 'bao-lau', q: { vi: 'Làm một việc mất bao lâu?', en: 'How long does a job take?' },
      k: ['mat bao lau', 'bao lau xong', 'bao lau thi xong', 'bao lau', 'trong bao lau', 'khi nao xong', 'bao gio xong', 'lam gap', 'can gap', 'viec gap', 'gap lam', 'deadline', 'nhanh khong', 'kip khong', 'giao hang', 'ban giao', 'may ngay', 'how long', 'how fast', 'turnaround', 'urgent', 'rush', 'bao nhieu ngay', 'bao nhieu ngay thi'],
      x: ['bao lau roi', 'lam nghe bao lau', 'lam duoc bao lau', 'how long have'],
      a: { vi: 'Thời gian tuỳ quy mô từng việc nên trang không ghi sẵn. Bạn nhắn Zalo 0971 367 503 kèm hạn cần xong, Kiệt trả lời rõ có làm kịp hay không.',
           en: 'It depends on the size of the job, so no fixed times are listed here. Message Zalo 0971 367 503 with your deadline and Kiệt will tell you clearly whether it can be met.' }, z: 1 },
    { id: 'tkup', q: { vi: 'TKUP nghĩa là gì?', en: 'What does TKUP mean?' },
      k: ['tkup', 'logo', 'y nghia logo', 'ten thuong hieu'],
      a: { vi: 'TKUP là dấu nhận diện cá nhân của Kiệt: chữ K cho hành động, vòng lặp vô cực cho nhân quả và phát triển bền vững, mũi tên cho việc luôn tiến lên.',
           en: 'TKUP is Kiệt’s personal mark: the letter K for action, the infinity loop for cause and effect and steady growth, and the arrow for always moving forward.' } },
    { id: 'trang-nay', q: { vi: 'Trang này có thu thập dữ liệu không?', en: 'Does this page collect data?' },
      k: ['trang nay', 'web nay', 'thu thap', 'du lieu', 'cookie', 'rieng tu', 'this page', 'this site', 'data', 'cookies', 'privacy', 'tracking',
        'luu thong tin', 'luu lai', 'theo doi toi', 'bao mat', 'collect'],
      a: { vi: 'Không. Đây là trang tĩnh, không dùng cookie theo dõi, không thu thập dữ liệu người xem và không gửi câu hỏi của bạn đi đâu.',
           en: 'No. This is a static page with no tracking cookies. It collects nothing about visitors and sends your question nowhere.' } },
    { id: 'tro-ly', q: { vi: 'Bạn có phải AI không?', en: 'Are you an AI?' },
      k: ['ban la ai', 'la ai a', 'ai that', 'co phai ai', 'chatbot', 'bot', 'tro ly', 'may tra loi', 'are you ai', 'are you an ai', 'are you a bot', 'are you real', 'assistant', 'ban la gi', 'nguoi that', 'la robot', 'la may', 'la con nguoi',
        'are you human', 'human', 'dang tra loi', 'tro ly nay', 'noi chuyen voi may', 'chat voi may', 'voi may', 'voi robot', 'voi ai day', 'co phai chatgpt', 'la chatgpt', 'are you chatgpt'],
      x: ['ban kiet'],
      y: ['chatgpt'],
      a: { vi: 'Mình là trợ lý tra cứu của trang này, không phải người thật và cũng không phải AI trò chuyện. Mình chỉ tìm câu trả lời trong phần thông tin Kiệt đã công khai. Muốn nói chuyện với Kiệt, bạn nhắn Zalo 0971 367 503.',
           en: 'I am this page’s lookup assistant, not a real person and not a conversational AI. I only find answers in what Kiệt has made public. To talk with Kiệt directly, message Zalo 0971 367 503.' }, z: 1 },
    { id: 'chao', q: { vi: 'Xin chào', en: 'Hello' },
      k: ['xin chao', 'chao', 'chao ban', 'hello', 'hi', 'hey', 'alo',
        'helo', 'halo', 'good morning', 'good afternoon', 'good evening'],
      a: { vi: 'Chào bạn. Bạn muốn biết gì về Kiệt: việc nhận làm, dự án, công cụ AI, kinh nghiệm hay cách liên hệ?',
           en: 'Hello. What would you like to know about Kiệt: the work on offer, projects, AI tools, experience, or how to get in touch?' } },
    { id: 'cam-on', q: { vi: 'Cảm ơn', en: 'Thank you' },
      k: ['cam on', 'thanks', 'thank you', 'thank',
        'tam biet', 'bye', 'goodbye', 'tks', 'thks'],
      a: { vi: 'Cảm ơn bạn đã ghé xem. Cần gì thêm, bạn cứ nhắn Zalo cho Kiệt.', en: 'Thank you for stopping by. If you need anything else, just message Kiệt on Zalo.' }, z: 1 }
  ]
};

/* Hiểu câu hỏi: chạy ngay trên máy người xem, không gửi gì đi.
   Bỏ dấu, đổi chữ viết tắt, sửa chữ gõ sai, bỏ qua chữ đệm ("những", "các", "vậy"...), rồi chấm điểm từng mục.
   Chữ càng hiếm càng nhiều điểm. Câu có hai ý thì trả lời cả hai. Không chắc thì gợi ý câu gần nhất. */
(function (KB) {
  'use strict';
  const TAT = {
    k: 'khong', ko: 'khong', kh: 'khong', khg: 'khong', hok: 'khong', hk: 'khong', hem: 'khong', kg: 'khong', khum: 'khong', kho: 'khong', hong: 'khong',
    dc: 'duoc', dk: 'duoc', duocc: 'duoc', j: 'gi', ji: 'gi', gj: 'gi', bn: 'bao nhieu', bnhiu: 'bao nhieu', nhiu: 'nhieu', nhiêu: 'nhieu', lm: 'lam', lun: 'luon', vs: 'voi', z: 'vay', v: 'vay', r: 'roi', s: 'sao',
    dt: 'dien thoai', cty: 'cong ty', kn: 'kinh nghiem', ib: 'nhan tin', inbox: 'nhan tin', mxh: 'mang xa hoi', clip: 'video', vid: 'video', sk: 'su kien', tk: 'thiet ke', yt: 'youtube', tiktoker: 'tiktok',
    sg: 'sai gon', hn: 'ha noi', lh: 'lien he', cn: 'chu nhat', nv: 'nhan vien', ng: 'nguoi', mn: 'moi nguoi', u: 'you', ur: 'your', r_u: 'are you', pls: 'please', whats: 'what is', hes: 'he is', whos: 'who is'
  };
  const DEM = new Set(('nhung cac cai mot co khong the thi la ma a ah u uh um vay nhi nha nhe nhe oi da kiet anh ban em minh toi tui chi chu ong ho hoi xin cho cua va voi cung luon roi nua nay kia do dang se tung duoc hay thuong tat ca nhieu may o tai ve gi nao sao chua khi ' +
    'tuan nguyen muon biet can nen phai chac vi neu khi tu den trong ngoai mr lon nho vai ay ' +
    'the an is are do does did he his him she her they them their you your i me my we us our to of for in on at and with any some please tell have has had can could would will be been it this that there if or so just').split(' '));
  const bo = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/['’]/g, '');
  // Vài chữ khác dấu mà bỏ dấu đi thì trùng nhau: gói/gọi, đá/đã, cưới/cuối
  const KHAC = { 'gói': 'gois', 'đá': 'das', 'cưới': 'cuois' };
  const tach = s => bo(s).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  const ds = l => (l || []).map(tach);

  const MUC = KB.muc.map(m => ({ m, k: ds(m.k), x: ds(m.x), y: ds(m.y), than: tach([m.q.vi, m.a.vi, m.q.en, m.a.en].join(' ')) }));
  const RIENG = ds(KB.rieng.k), RIENG_BO = ds(KB.rieng.bo), NGOAI = ds(KB.ngoai);
  const dem = (lay) => { const d = new Map(); MUC.forEach(o => new Set(lay(o)).forEach(t => d.set(t, (d.get(t) || 0) + 1))); return d; };
  const dfK = dem(o => o.k.flat()), dfT = dem(o => o.than), doi = o => o.than.slice(1).map((t, i) => o.than[i] + ' ' + t), dfD = dem(doi);
  MUC.forEach(o => { o.doi = new Set(doi(o)); o.tu = new Set(o.k.flat().concat(o.than)); });
  const hiem = (d, t) => Math.log(1 + MUC.length / (d.get(t) || MUC.length));
  const VON = new Set([...dfK.keys(), ...dfT.keys(), ...DEM, ...RIENG.flat(), ...RIENG_BO.flat(), ...NGOAI.flat(), ...MUC.flatMap(o => o.x.concat(o.y).flat())]);
  const DAI = [...dfK.keys()].filter(t => t.length > 4);

  // Khác nhau tối đa một, hai phím (thừa, thiếu, nhầm hoặc đảo chữ)
  function lech(a, b) {
    const n = a.length, m = b.length;
    let p2 = [], p = Array.from({ length: m + 1 }, (_, j) => j);
    for (let i = 1; i <= n; i++) {
      const c = [i];
      for (let j = 1; j <= m; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
      }
      p2 = p; p = c;
    }
    return p[m];
  }
  function sua(t) {
    if (VON.has(t) || t.length < 5 || /\d/.test(t)) return [t];
    for (let i = 2; i <= t.length - 2; i++) if (VON.has(t.slice(0, i)) && dfK.has(t.slice(i)) && dfK.has(t.slice(0, i))) return [t.slice(0, i), t.slice(i)];
    const cho = t.length > 7 ? 2 : 1;
    let hay = null, it = cho + 1;
    DAI.forEach(x => { if (x[0] === t[0] && Math.abs(x.length - t.length) <= cho) { const d = lech(t, x); if (d < it) { it = d; hay = x; } } });
    return [hay || t];
  }
  function chu(q) {
    const goc = tach(q.toLowerCase().normalize('NFC').replace(/[a-zà-ỹđ]+/g, x => KHAC[x] || x)), ra = [];
    goc.forEach((t, i) => {
      if (t === 'hong' && goc[i - 1] === 'lac') ra.push(t);
      else if (Object.prototype.hasOwnProperty.call(TAT, t)) ra.push(...TAT[t].split(' '));
      else ra.push(...sua(t));
    });
    return ra;
  }

  // Vị trí của một cụm trong câu; giữa cụm được phép chen tối đa hai chữ đệm
  function tim(t, p, chat) {
    const ra = [];
    for (let i = 0; i < t.length; i++) {
      if (t[i] !== p[0]) continue;
      const vt = [i];
      for (let n = 1, j = i; n < p.length; n++) {
        let g = j + 1;
        while (!chat && g < t.length && t[g] !== p[n] && DEM.has(t[g]) && g - j <= 2) g++;
        if (t[g] !== p[n]) { vt.length = 0; break; }
        vt.push(j = g);
      }
      if (vt.length) ra.push(vt);
    }
    return ra;
  }
  const che = (t, l) => { const r = t.slice(); l.forEach(p => tim(t, p, true).forEach(v => v.forEach(i => { r[i] = '-'; }))); return r; };
  const trung = (t, l) => l.some(p => tim(t, p).length);

  // Viết hoa "AI" là trí tuệ nhân tạo, còn "ai" thường là hỏi người nào
  let hoa = false;
  function diem(o, t, l) {
    const ai = hoa && o.m.id === 'ai', r = ai ? t : che(t, o.x), phu = new Set();
    let dai = 0;
    l.forEach(p => tim(r, p).forEach(v => { v.forEach(i => phu.add(i)); dai = Math.max(dai, p.reduce((s, x) => s + hiem(dfK, x), 0)); }));
    let s = 0;
    phu.forEach(i => { s += hiem(dfK, r[i]); });
    return (s + dai * .5) * (ai ? 1.6 : o.m.w || 1);
  }
  let cao = 0;
  const nhat = (t, lay) => { let hay = null; cao = 0; MUC.forEach(o => { const d = diem(o, t, lay(o)); if (d > cao + 1e-9) { cao = d; hay = o.m; } }); return hay; };

  const XA = new Set(['chao', 'cam-on']), LUON = new Set(['gia', 'lien-he', 'lich', 'bao-lau', 'hop-tac', 'khu-vuc']);
  const chinh = t => t.filter(x => !DEM.has(x) && x.length > 1);
  function gan(t) {
    const c = chinh(t);
    return MUC.filter(o => !XA.has(o.m.id))
      .map(o => ({ m: o.m, d: c.reduce((s, x) => s + (o.tu.has(x) ? hiem(dfK, x) + (o.k.some(p => p.includes(x)) ? 1 : 0) : 0), 0) }))
      .filter(x => x.d > 2.2).sort((a, b) => b.d - a.d).slice(0, 3).map(x => x.m);
  }
  // Không có từ khoá nào khớp thì dò trong chính câu trả lời: hai chữ liền nhau và hiếm, hoặc một tên riêng dài
  const CHUNG = new Set(['cong ty', 'viet nam', 'lam media', 'lam viec', 'dai hoc', 'khoa hoc', 'cong viec']);
  function doTrong(t) {
    let hay = null, cao = 0;
    MUC.forEach(o => {
      let d = 0;
      t.forEach((x, i) => {
        if (x.length > 6 && dfT.get(x) <= 3 && o.than.includes(x)) d += hiem(dfT, x);
        const c = x + ' ' + t[i + 1];
        if (t[i + 1] && !CHUNG.has(c) && !DEM.has(x) && !DEM.has(t[i + 1]) && o.doi.has(c) && dfD.get(c) <= 3) d += hiem(dfD, c);
      });
      if (d > cao) { cao = d; hay = o.m; }
    });
    return hay;
  }

  KB.tra = function (q) {
    const t = chu(q);
    hoa = /(^|[^a-zà-ỹđ])AI(?![a-zà-ỹđ])/i.test(q) && /AI/.test(q) && q !== q.toUpperCase();
    if (t.join('').length < 2) return null;
    if (trung(che(t, RIENG_BO), RIENG) || trung(che(tach(q), RIENG_BO), RIENG)) return { rieng: true };
    // Từ yếu ("làm gì", "ở đâu") chỉ dùng khi câu không có từ khoá nào rõ hơn, và phần lớn chữ trong câu là chữ quen
    const yeu = u => { const c = chinh(u); return c.filter(x => VON.has(x)).length >= c.length * .6 ? nhat(u, o => o.y) : null; };
    const m = nhat(t, o => o.k);
    if (trung(t, NGOAI) && !(m && LUON.has(m.id))) return { khong: true, gan: gan(t) };
    if (m) {
      const y = [];
      q.split(/[?!.,;\n]+|\s+(?:và|va|and|với lại)\s+/i).forEach(d => {
        if (!d || !d.trim()) return;
        let u = chu(d), n = nhat(u, o => o.k), he = 1;
        if (!n) { n = yeu(u); he = .6; }
        if (n && !XA.has(n.id) && !y.some(x => x.n === n)) y.push({ n, d: cao * he / (n.w || 1) });
      });
      // Ý phụ quá yếu so với ý chính thì bỏ, tránh trả lời lan man
      const lon = Math.max(0, ...y.map(x => x.d)), z = y.filter(x => x.d >= lon * .4).map(x => x.n);
      if (z.length > 1) return { m: z[0], m2: z[1] };
      if (XA.has(m.id) && z.length) return { m: z[0] };
      return { m };
    }
    const n = doTrong(t) || yeu(t);
    return n ? { m: n } : { khong: true, gan: gan(t) };
  };
})(window.HOI_DAP);
