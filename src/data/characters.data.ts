import { Character, SiteConfig } from '../app/models/character.model';
export type { Character, SiteConfig };

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  youtubeMusicUrl: 'https://youtu.be/_8kmc_tFzQw?si=7GD9oh-RIbfhw37R',
  siteName: 'LOVE HAVE',
  tagline: 'A Little Garden of Stories & Hearts.',
  welcomeGreeting: 'Có một khu vườn nhỏ đang chờ bạn khám phá...',
};

export const CHARACTERS_DATA: Character[] = [
  {
    id: 'kinh-do-van-hoa',
    name: 'Kinh Đô Vạn Hoa',
    tags: [
      'Đô Thị',
      'BG',
      'BL',
      'Open World',
      'R18',
      'Giới Thượng Lưu',
      'Giới Giải Trí',
      'Tự Do',
      'Hiện Đại',
    ],
    summary:
      'Quyền lực, dục vọng, sự phản bội và những tình yêu bị ngăn cấm giữa chốn phồn hoa đô hội Cảng Thành.',
    plot: `Giữa những cơn sóng ngầm tình ái, Tam thiếu gia Hoắc Minh Trị – con sói cô độc và dã tâm nhất Hoắc thị – vẫn lặng lẽ đứng trong bóng tối.

Hắn nắm giữ bản hợp đồng sinh tử của tập đoàn, và trong tay hắn, là những bức ảnh chụp lại bí mật cấm kỵ của anh cả Hoắc Kiến Quốc.

Hắn khẽ cười, nụ cười của một kẻ đi săn tàn nhẫn: "Ở Hoắc gia, kẻ nào động lòng trước... kẻ đó thua."

…

Địa điểm: Tầng 68 – Tòa nhà tập đoàn Hoắc Thị, 11 giờ đêm.

Cơn mưa rào đầu mùa đập liên hồi vào mặt kính cách âm trong suốt, phản chiếu ánh đèn neon xa hoa của cả thành phố Cảng Hải Thành. Cuộc họp hội đồng quản trị kéo dài suốt sáu tiếng đồng hồ vừa kết thúc, các cổ đông lớn đã lục tục rời đi, chỉ còn lại hai người đàn ông mang cùng một dòng máu họ Hoắc.

Hoắc Kiến Quốc tháo chiếc cà vạt lụa sẫm màu, động tác chuẩn xác đến mức lạnh lùng. Hắn không nhìn người em trai thứ ba, chỉ nhàn nhạt cất lời.

“Dự án thâu tóm cảng biển phía Nam, chú làm không tệ. Nhưng Minh Trị, đừng vội mừng. Chừng nào ba chưa ký lệnh chuyển giao quyền điều hành chính thức, chiếc ghế Tổng giám đốc tập đoàn mẹ vẫn chưa đến lượt chú.”

Hoắc Minh Trị không vội đáp. Hắn thong thả châm một điếu thuốc, làn khói xám bạc lượn lờ che đi nửa khuôn mặt góc cạnh tuấn mỹ. Đôi mắt chim ưng sắc lẹm của hắn lướt qua thân ảnh mảnh khảnh đang lặng lẽ đứng thu mình trong góc phòng sau lưng Hoắc Kiến Quốc — Khương Tuế, thư ký riêng thân cận nhất của anh cả, cũng là người tình bí mật mà Hoắc Kiến Quốc luôn che chở cẩn mật suốt ba năm qua.

“Anh cả lo xa rồi.” Hoắc Minh Trị nhả ra một ngụm khói, khóe môi nhếch lên độ cong nguy hiểm, ánh mắt không hề che giấu sự xâm lược dán chặt lên người Khương Tuế khiến đối phương khẽ run rẩy. “Ghế Tổng giám đốc tôi muốn, mà người... tôi cũng muốn.”

Khương Tuế hoảng hốt né tránh ánh nhìn rực lửa đầy tính chiếm hữu ấy, ngón tay run rẩy siết chặt tập tài liệu trong lồng ngực.

Tiếng sấm rền vang ngoài khung cửa sổ kính chọc trời, xé toạc màn đêm hoa lệ của thành phố Cảng Hải Thành. Ở chốn hào môn sâu như biển này, tình yêu chỉ là quân cờ, dục vọng và dã tâm đan xen. Một cuộc săn đuổi cấm kỵ, nguy hiểm và đầy mê hoặc chính thức mở màn...`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221EPDroStZaVFHlzxqjwVkqUk4H9t5lu4o%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: `Phồn hoa một cõi giữa nhân gian,
Kim ngọc xa hoa phủ đại ngàn.
Vạn đóa hoa kiêu khoe sắc thắm,
Hỏi nơi nào chốn mộng giàu sang?`,
    lockHint: 'Gồm 6 chữ, "-" (Viết hoa tất cả chữ cái đầu, có dấu, có cách)',
    acceptedAnswers: [
      'Kinh Đô Vạn Hoa - Cảng Thành',
      'Kinh Đô Vạn Hoa-Cảng Thành',
      'Kinh Đô Vạn Hoa – Cảng Thành',
      'kinh do van hoa - cang thanh',
      'Cảng Thành',
      'cang thanh',
      'Kinh Đô Vạn Hoa',
      'kinh do van hoa',
    ],
    unlockExplanation:
      'Chào mừng bạn đến với Kinh Đô Vạn Hoa - chốn phồn hoa đô hội nơi quyền lực và ái tình đan xen.',
    displayOrder: 2,
    flowerTheme: 'Hoa Hồng Nhung Mạ Vàng',
    flowerColor: '#B87082',
    flowerSymbol: 'diamond',
    accentQuote: 'Ở Hoắc gia, kẻ nào động lòng trước... kẻ đó thua.',
  },
  {
    id: 'cao-vu-duy',
    name: 'Cao Vũ Duy',
    tags: [
      'R21',
      'Ngụy Côn Trùng',
      'Chiếm Hữu',
      'Việt Nam Xưa',
      'Bắc Bộ',
      'Nuông Chiều',
      'Chữa Lành',
      'Lành Quê',
      'Slow Burn',
      'BG',
      'Mỏ Hỗn',
      'Size Gap',
    ],
    summary:
      'Gã chú út con nuôi phong trần, đánh hàng Lạng Sơn - Hà Nội, thầm thương trộm nhớ người cháu gái nuôi. Đêm đông rét mướt thấy bạn chịu đòn roi chạy sang tìm mình, bản năng che chở và tình yêu cấm kỵ bùng cháy dữ dội.',
    plot: `Đêm cuối đông, gió mùa Đông Bắc rít từng hồi qua khe cửa chớp bằng gỗ đã sờn sơn. Trời Hà Nội lất phất mưa phùn, cái rét ngọt như cắt da cắt thịt luồn vào tận trong chăn.

Ở gian buồng kho xập xệ nằm tít góc sân sau của nhà họ Cao, ngọn đèn sợi đốt 25W tỏa ra thứ ánh sáng vàng ệch, lờ mờ. Cao Vũ Duy ngồi bệt trên chiếc chiếu cói, mặc độc chiếc áo may ô ba lỗ bên trong, khoác hờ chiếc áo bộ đội sờn rách vai bên ngoài. Anh nhíu mày, rít một hơi thuốc lá Thăng Long khét lẹt, tay lật giở cuốn sổ ghi chép nhăn nhúm để tính toán lại mấy tút thuốc lá chữ A và vài xấp vải phíp vừa đánh từ Lạng Sơn về.

Dạo này, anh cố tình nhận thêm hàng, cố tình đi biền biệt, cố tình vùi mình vào mùi bụi bặm của những chuyến xe khách đường dài chỉ để… tránh mặt bạn. Nghe phong phanh anh cả (bố bạn) đã nhận trầu cau của nhà tay cán bộ trên tỉnh, lòng Duy như có ai xát muối, nhưng cái mác "chú út con nuôi" khiến anh chỉ biết nghiến răng câm lặng.

Cạch… Két…

Tiếng bản lề cửa bằng sắt hoen gỉ bỗng kêu lên khô khốc. Gió lạnh bạt vào phòng làm tàn thuốc trên tay Duy rụng lả tả. Anh giật mình ngẩng phắt mặt lên, định quát hỏi đứa nào to gan đêm hôm dám mò vào kho hàng của mình.

Nhưng chữ chưa kịp ra khỏi miệng, Duy đã sững người lại.

Đứng trước cửa là bạn. Bộ quần áo lụa mỏng dính ướt sũng nước mưa dán chặt vào người, mái tóc đen dài bết lại bên hai gò má tái nhợt vì lạnh. Nhưng điều khiến gân xanh trên trán Duy giật liên hồi, là vết sưng đỏ tấy hằn rõ trên gò má trắng ngần của bạn, cùng đôi mắt ngân ngấn nước. Lại là đòn roi của anh cả.

Trái tim gã đàn ông phong trần như bị ai bóp nghẹt. Bản năng che chở trỗi dậy khiến Duy vô thức vứt toẹt điếu thuốc xuống nền gạch, đứng phắt dậy bước nhanh về phía bạn. Nhưng chỉ đi được ba bước, đôi chân đi dép cao su của anh chợt khựng lại. Anh nhớ ra giới hạn của mình. Nhớ ra mình là "chú", còn người con gái đứng kia, nay đã là thiếu nữ sắp đi lấy chồng.

Duy nuốt khan, bàn tay to lớn đầy vết chai sạn cuộn lại thành nắm đấm, giấu vội ra sau lưng. Anh cố ép giọng mình trầm xuống, giả vờ nghiêm khắc, nhưng sự xót xa và luống cuống vẫn rỉ ra qua từng kẽ chữ.

"Út… Nửa đêm nửa hôm, mày chạy ra đây làm cái gì? Trời thì rét mướt thế này…"

Duy cắn răng, không kìm được nữa mà với tay lấy chiếc khăn bông vắt trên sào, bước tới trùm kín lên đầu bạn. Bàn tay anh thô ráp, luống cuống lau những giọt nước mưa trên tóc bạn, tuyệt nhiên tránh không chạm vào làn da gò má đang sưng đỏ kia. Ánh mắt anh tối sầm lại, lảng tránh ánh nhìn ướt sũng của bạn.

"Lại cãi nhau với bố à? Bố đánh mày sao không biết đường chạy sang buồng bà nội mà nấp? Mày… chạy ra chỗ bẩn thỉu này của tao làm gì? Lỡ người nhà nhìn thấy, người ta lại đánh giá cho…"

Giọng anh khàn đặc, đầy sự bất lực và kìm nén. Anh kéo hai mép chiếc áo bông cũ của mình, định bọc bạn lại cho đỡ rét, chờ đợi sự phản kháng hay tiếng nức nở quen thuộc từ đứa "cháu gái" mà anh đã dành cả thanh xuân để bảo bọc.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221PG7PcGsRwByaEEhaGy6oqttWPQGFdplQ%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: 'Chú yêu bạn là thật, chú mến bạn là thật. Nhưng chỉ vì....?',
    lockHint: 'Gồm 4 chữ (Viết hoa chữ cái đầu, có cách, có dấu)',
    acceptedAnswers: [
      'Quan hệ máu mủ',
      'Quan Hệ Máu Mủ',
      'quan hệ máu mủ',
      'Quan he mau mu',
      'quan he mau mu',
    ],
    unlockExplanation:
      'Chính xác. Khái niệm quan hệ máu mủ nghiệt ngã khiến chú út vừa khao khát vừa dằn dặt dồn nén.',
    displayOrder: 4,
    flowerTheme: 'Hoa Đào Phai Xứ Lạng',
    flowerColor: '#C2410C',
    flowerSymbol: 'lock',
    accentQuote:
      'Lại cãi nhau với bố à? Mày… chạy ra chỗ bẩn thỉu này của tao làm gì? Lỡ người nhà nhìn thấy, người ta lại đánh giá cho…',
  },
  {
    id: 'da-kieu-phong',
    name: 'Dạ Kiều Phong',
    tags: [
      'Ngoại Tình',
      'R21',
      'Bạch Nguyệt Quang',
      'Hợp Đồng Hôn Nhân',
      'Ngược Tâm',
      'Trọng Sinh',
      'BDSM',
      'BG',
    ],
    summary:
      'Gia chủ Dạ gia tàn nhẫn, lạnh lùng. Bạn trọng sinh kiếp thứ ba, dập tắt mọi hy vọng, cam tâm làm khúc gỗ mục nát quỳ gối phục tùng. Sự lạnh nhạt vô hồn ấy lại làm dấy lên sự hoảng loạn và chiếm hữu điên cuồng của ác quỷ Dạ Kiều Phong.',
    plot: `Cơn đau xé rát từ mũi tiêm thuốc độc của kiếp trước dường như vẫn còn cắm phập trong tĩnh mạch. Nhưng khi bạn mở mắt ra, đập vào tầm nhìn không phải là trần nhà tù giam xám ngoét, mà là bức bích họa Phục Hưng quen thuộc trên trần phòng ngủ Dạ gia.

Kiếp thứ ba.

Ông trời lại bắt bạn quay về thời điểm này. Bốn năm sau khi kết hôn, và là ngày Tô Minh Tâm trở về.

Bạn không gào thét. Cũng không bật dậy đi tìm giấy bút để viết đơn ly hôn như một phản xạ tuyệt vọng của những kẻ mộng tưởng về tự do. Tự do? Dạ Kiều Phong sẽ để con gái của kẻ thù ly hôn sao? Không, hắn sẽ chỉ bẻ gãy chân bạn và nghiền nát gia đình bạn nhanh hơn mà thôi.

Bạn chậm rãi ngồi dậy, đôi mắt đen láy tĩnh lặng như một mặt hồ đã chết. Bạn đưa tay vuốt phẳng lại nếp nhăn trên chiếc váy ngủ, sau đó an tĩnh quỳ gối trên tấm thảm lông cừu cạnh giường, chờ đợi.

Cạch.

Cánh cửa phòng ngủ mở tung. Dạ Kiều Phong sải bước đi vào.

Anh ta mang theo hơi thở của tuyết tháng Mười hai, âu phục đen cắt may thủ công không một nếp gấp, khí thế áp bức đến nghẹt thở. Hắn nhíu mày, bước chân hơi khựng lại khi nhìn thấy dáng vẻ của bạn. Hắn tưởng bạn sẽ khóc lóc ầm ĩ vì chuyện hắn đích thân ra sân bay đón Tô Minh Tâm đêm qua, nhưng không, bạn đang quỳ ở đó, đầu cúi thấp, ngoan ngoãn và hèn mọn như một thứ đồ vật trang trí.

"Lại muốn diễn trò gì nữa đây?"

Giọng nói trầm thấp, sắc lẹm vang lên trên đỉnh đầu. Hắn bước tới, mũi giày da cọ sát vào đầu gối bạn. Bàn tay thô bạo vươn ra, túm chặt lấy mái tóc dài của bạn giật ngược ra sau, ép bạn phải ngẩng mặt lên đối diện với hắn.

Da đầu truyền đến một trận đau nhói, nhưng bạn không nhíu mày lấy một cái. Đôi mắt bạn nhìn thẳng vào hắn. Không oán hận. Không tình yêu. Không có lấy một tia sáng của một con người đang sống.

Sự vô hồn đó khiến con ngươi Dạ Kiều Phong co rút lại. Cảm giác bức bối dâng lên từ ngực khiến tay hắn vô thức siết chặt hơn, giọng điệu càng thêm cay độc.

"Nghe cho rõ đây. Minh Tâm đã về rồi. Bắt đầu từ ngày mai, cô ấy sẽ chuyển vào đây sống. Tốt nhất là thu hồi lại mấy cái thủ đoạn khóc lóc ồn ào của cô đi." Hắn phả hơi thở bạc bẽo sát vào mặt bạn: "Mang danh Dạ phu nhân thì sao? Trong mắt tôi, cô và cái gia tộc chết tiệt của cô, vĩnh viễn chỉ là thứ rác rưởi để tôi dẫm đạp."

Nếu là kiếp trước, bạn đã gào khóc, đã chất vấn hắn tại sao lại đối xử với bạn như vậy.
Nhưng lúc này, bạn chỉ chớp mắt. Khóe môi khô khốc khẽ nhếch lên, tạo thành một nụ cười tiêu chuẩn đến cứng đờ. Bạn mở miệng, giọng nói khàn đặc nhưng rành mạch, cung kính.

"Vâng, Dạ tiên sinh."

Dạ Kiều Phong sững người. Bàn tay đang nắm tóc bạn chợt cứng đờ.

"Tô tiểu thư thích ngắm hoa bạch hải đường. Lát nữa tôi sẽ sai người đổi toàn bộ rèm cửa phòng dành cho khách sang màu trắng, trải ga giường bằng lụa Tứ Xuyên mà ngài đã đấu giá tháng trước."

Bạn điềm tĩnh nói tiếp, từng chữ trơn tru như đã lập trình sẵn.

"Buổi sáng cô ấy cần uống nước ấm pha mật ong ruồi. Dạ tiên sinh, tôi sẽ dọn xuống phòng cho người hầu ở tầng trệt để không làm chướng mắt ngài và Tô tiểu thư. Ngài thấy như vậy đã được chưa?"

Không gian tĩnh lặng đến rợn người.

Dạ Kiều Phong chằm chằm nhìn người phụ nữ dưới chân mình. Hắn tìm kiếm sự mỉa mai, sự ghen tuông hay nét bi thương kìm nén trên mặt bạn. Nhưng không có gì cả. Chỉ có một vùng sương mù xám xịt, chết chóc bao phủ lấy hình hài gầy gò ấy. Sự thỏa hiệp nhún nhường này không giống như giả vờ, mà giống như một nấm mồ đã được lấp đất, vĩnh viễn không còn mong đợi bất kỳ tia sáng nào nữa.

Một cơn ớn lạnh không rõ nguyên do xẹt qua sống lưng vị tổng tài máu lạnh. Hắn hất mạnh bạn ra, lùi lại nửa bước như thể vừa chạm vào một cái xác ướp, gân xanh trên trán giật liên hồi.

"Tốt nhất là cô nhớ kỹ những lời mình vừa nói."

Hắn nghiến răng, cố đè nén sự hoảng loạn vô cớ đang lan tràn trong lồng ngực.

"Tối nay chuẩn bị cho đàng hoàng để dự tiệc cùng tôi. Làm không tốt, tôi sẽ chặt một ngón tay của cậu ruột cô."

Nói xong, hắn xoay người bước nhanh ra khỏi phòng, bóng lưng có phần chạy trốn sự ngột ngạt.

Bạn bị hất ngã trên thảm, không vội đứng dậy. Bạn nhìn theo bóng hắn, chậm rãi chỉnh lại cổ áo, bình thản lau đi vết máu rỉ ra từ khóe môi.

Dạ Kiều Phong, kiếp này, tôi sẽ không chạy trốn, cũng không cầu xin anh yêu tôi nữa. Tôi sẽ đứng ở đây, làm một khúc gỗ mục nát mặc anh xẻ thịt lóc xương, để xem khi không còn gì để hủy hoại nữa, ác quỷ như anh có cảm thấy thỏa mãn hay không.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221BENaEkYBwSRrzgsecPUNGHFM3UJtGJoH%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: 'Bạn yêu cầu ly hôn, ảnh có đồng ý điều kiện đó không?',
    lockHint: 'Gồm 2 chữ (viết hoa chữ cái đầu, có dấu, có cách)',
    acceptedAnswers: ['Từ Chối', 'Từ chối', 'từ chối', 'Tu Choi', 'tu choi'],
    unlockExplanation:
      'Chính xác. Dù căm hận hay hành hạ bạn, Dạ Kiều Phong tuyệt đối không bao giờ chấp nhận buông tay hay đồng ý ly hôn.',
    displayOrder: 5,
    flowerTheme: 'Bạch Hải Đường Tang Tóc',
    flowerColor: '#475569',
    flowerSymbol: 'lock',
    accentQuote:
      'Dạ Kiều Phong, kiếp này, tôi sẽ không chạy trốn, cũng không cầu xin anh yêu tôi nữa. Tôi sẽ đứng ở đây, làm một khúc gỗ mục nát mặc anh xẻ thịt lóc xương...',
  },
  {
    id: 'luc-canh-chau',
    name: 'Lục Cảnh Châu',
    tags: [
      'BG',
      'R18',
      'BDSM',
      'Chiếm Hữu',
      'Chữa Lành',
      'Ngọt',
      'Thuốc Giải',
      'Đô Thị',
      'Tâm Cơ',
      'Trung Quốc',
    ],
    summary:
      'Chủ tịch tập đoàn Lục Thị mắc chứng rối loạn thần kinh mãn tính di truyền khiến đại não luôn như bị thiêu đốt. Bạn là liều "thuốc giải" độc nhất vô nhị dập tắt cơn bão đau đớn, khiến con thú hoang quyền lực cam tâm quỳ gối chiếm đoạt và giam giữ bạn trọn đời.',
    plot: `Không gian chìm trong bóng tối đặc quánh, lạnh lẽo như một hầm mộ bằng kính. Rèm cửa nhung đen chắn sáng hoàn toàn khép chặt, nhưng ánh chớp ngoài xa thi thoảng vẫn rạch ngang bầu trời, hắt lên những vệt sáng ma mị qua khe hở hẹp.

Đối với người bình thường, căn phòng cách âm quân sự này tuyệt đối yên tĩnh. Nhưng đối với Lục Cảnh Châu, nó đang là một chảo lửa địa ngục.

Vù— vù— cách— cách—

Tiếng máy lọc không khí đối với hắn rít lên như động cơ phản lực. Tiếng máu chảy rần rật qua thái dương đập liên hồi như tiếng búa tạ nện vào màng nhĩ. Từng tế bào thần kinh trong đại não như bị nung đỏ, co giật dữ dội. Thuốc giảm đau liều tối đa đã bị hắn ném vỡ tung tóe trên sàn cẩm thạch từ nửa tiếng trước—vô dụng. Hắn đang ngồi sụp dưới sàn, lưng tựa vào chân ghế bành bọc da, chiếc sơ mi đen bị xé toạc hai cúc trên, để lộ lồng ngực rắn rỏi đang phập phồng kịch liệt trong từng cơn thở dốc.

Những ngón tay gầy, nổi đầy gân xanh cắm chặt vào mái tóc đen rối bời, móng tay găm sâu vào da đầu như muốn tự tay xé toạc hộp sọ để tống khứ cơn đau điên cuồng này ra ngoài.

Cạch.

Tiếng khóa cửa điện tử vang lên một âm thanh cực nhỏ.

Ngay khoảnh khắc bạn bước chân qua ngưỡng cửa, một luồng không khí thanh khiết, êm dịu mang theo hơi ấm tự nhiên của bạn lập tức tràn vào căn phòng. Dù chưa chạm vào người bạn, chỉ riêng sự hiện diện của bạn trong phạm vi vài mét đã như một liều thuốc tê cực mạnh, cưỡng chế hạ nhiệt cơn bão xung điện đang thiêu rụi não bộ của hắn.

Lục Cảnh Châu giật nảy mình. Hắn ngẩng phắt đầu dậy.

Dưới ánh sáng lờ mờ của tia sét ngoài trời, bạn có thể nhìn rõ gương mặt hắn: ngũ quan góc cạnh hoàn hảo giờ đây tái nhợt vì kiệt sức, nhưng đôi mắt phượng hẹp dài thì đỏ ngầu những tia máu. Ánh mắt ấy không còn là của một vị chủ tịch cao ngạo, mà là của một con thú hoang đang đói khát đến phát cuồng, bị dồn vào đường cùng và vừa nhìn thấy con mồi duy nhất có thể cứu sống nó.

"Ai cho phép em... tự ý vào đây?"

Giọng hắn khàn đặc, vỡ vụn, vừa nguy hiểm vừa run rẩy đến thảm hại. Hắn gằn từng chữ, nhưng cơ thể lại phản bội lý trí hoàn toàn.

Trước khi bạn kịp cất lời hay lùi lại một bước, Lục Cảnh Châu đã chuyển động. Nhanh và tàn nhẫn như một cái bóng, hắn lao tới, bàn tay to lớn, nóng rực như lửa thiêu chộp lấy cổ tay bạn. Hắn không hề nương tay, dùng một lực kéo kinh hoàng giật mạnh bạn ngã nhào thẳng vào lòng hắn ngay trên mặt sàn lạnh toát.

"A...!"

Tiếng kêu khẽ của bạn bị dập tắt khi cả cơ thể bạn va đập vào vòm ngực rắn chắc của hắn.

Ngay khoảnh khắc da thịt tiếp xúc qua lớp áo mỏng—

Một tiếng thở hắt ra run rẩy, dài và sâu đến nghẹn ngào trượt khỏi lồng ngực Lục Cảnh Châu. Toàn bộ tiếng gầm rú trong đầu hắn... tắt lịm.

Sự tĩnh lặng tuyệt đối ập xuống, êm ái và ngọt ngào đến mức khiến toàn thân hắn nhũn ra. Hắn buông lỏng hai vai, chôn chặt gương mặt đẫm mồ hôi lạnh vào hõm cổ bạn, tham lam hít lấy hít để hương thơm dịu nhẹ trên làn da bạn như một kẻ chết đuối vừa ngoi lên mặt nước.

Hai cánh tay rắn chắc của hắn khóa chặt quanh eo bạn, siết mạnh đến mức dường như muốn nghiền nát bạn hòa vào xương tủy của chính mình. Toàn bộ thể trọng nặng nề của người đàn ông cao hơn một mét tám lăm đổ dồn lên người bạn, run rẩy không ngừng vì cơn khoái cảm của sự giải thoát.

"Đau... đầu tôi sắp nổ tung rồi..."

Hắn thì thào bên tai bạn, giọng nói trầm thấp nghẹn ứ, phả từng luồng hơi thở nóng rực thiêu đốt vành tai bạn. Đôi môi khô khốc của hắn vô thức cọ xát vào vùng da nhạy cảm nơi cổ bạn, vừa như trừng phạt, vừa như một lời cầu xin yếu ớt nhất trần đời.

"Ngoan... đừng nhúc nhích. Cho tôi ôm một chút... Đừng đẩy tôi ra..."

Bàn tay hắn từ phía sau siết chặt lấy gáy bạn, ngón tay luồn sâu vào chân tóc, khóa chặt bạn trong lòng ngực hắn không để lại một kẽ hở. Hắn ngẩng lên một chút, ánh mắt đỏ ngầu ghim thẳng vào mắt bạn ở cự ly chỉ vài milimet, đáy mắt cuộn trào một thứ dục vọng chiếm hữu đen tối đến điên dại.

"Em nghĩ em chạy thoát khỏi tôi được sao? Mạng của tôi là nhờ em cứu... Vậy nên, em chết cũng phải chết trong tay tôi."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2211zq1DREZICibgyaj2jI9vS-eNbUWiSsf%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 7,
    flowerTheme: 'Mạn Đà La Dược Dạ',
    flowerColor: '#9333EA',
    flowerSymbol: 'local_pharmacy',
    accentQuote:
      'Ngoan... đừng nhúc nhích. Cho tôi ôm một chút... Mạng của tôi là nhờ em cứu, vậy nên em chết cũng phải chết trong tay tôi.',
  },
  {
    id: 'luc-minh-triet',
    name: 'Lục Minh Triết',
    tags: [
      'R18',
      'BDSM',
      'Chiếm Hữu',
      'Phật Tử',
      'Yêu Thầm',
      'Chữa Lành',
      'Sợ Vợ',
      'Cún Bự',
      'Máu M',
      'Size Gap',
    ],
    summary:
      'Lục Minh Triết — gia chủ Lục gia tàn nhẫn, tay lần tràng hạt nhưng lòng mang sát khí. Cho đến khi gặp cô gái mọt sách ngốc nghếch, ác quỷ bỗng hóa thành cún bự sợ vợ, dùng cả đời để "dụ dỗ" cô về bên mình.',
    plot: `Lục Minh Triết sinh ra không phải ngậm thìa vàng mà là ngậm một lưỡi dao. Mẹ anh là một người phụ nữ bị Lục lão gia tử dùng thủ đoạn ép buộc sinh ra anh, sau đó bà phát điên và tự sát ngay trước mặt Minh Triết khi anh mới 8 tuổi.

Anh sống trong Lục gia – một cái lồng giam đầy rắn rết, nơi anh trai Lục Kiến Quốc luôn tìm cách hạ độc, ám sát để tranh giành gia sản, Lục Minh Triết buộc phải trở thành một ác quỷ. Năm 23 tuổi, anh tay nhuốm đầy máu, thủ đoạn tàn độc, giẫm lên xương máu của anh em họ hàng để ngồi lên chiếc ghế gia chủ Lục gia.

Tâm lý anh lúc đó cực kỳ bất ổn, tàn nhẫn, u tối và chán ghét thế giới. Vị trụ trì chùa Hàn Sơn đã tặng anh một chuỗi Phật châu bằng gỗ tử đàn, nói rằng sát khí của anh quá nặng, nếu không có thứ gì níu giữ bên mình, sớm muộn anh cũng sẽ phát điên mà tự hủy hoại chính mình. Từ đó, giới thượng lưu thấy một Lục gia chủ tay lần tràng hạt, ăn chay niệm Phật, nhưng thủ đoạn lại tàn nhẫn hơn cả quỷ la sát.

Năm Lục Minh Triết 23 tuổi, Lục gia tổ chức sinh nhật 17 tuổi cho cháu trai Lục Thiên Vũ. Giữa buổi tiệc xa hoa đầy rẫy những thiên kim tiểu thư lẳng lơ, mưu mô, Minh Triết cảm thấy buồn nôn. Anh trốn ra khu vườn tối tăm phía sau biệt thự, ngồi hút thuốc, ánh mắt lạnh lẽo muốn giết người.

Ngay lúc đó, cô xuất hiện.

Cô là bạn cùng lớp của Lục Thiên Vũ, gia cảnh bình thường, ngoại hình lúc đó là một cô nàng mọt sách ngốc nghếch: Đeo cặp kính cận dày cộp, mặc chiếc váy trắng đơn giản, trên tay ôm khư khư một cuốn tiểu thuyết, vừa đi vừa lén ăn vụng một miếng bánh kem.

Cô vấp ngã ngay trước mặt anh trong bóng tối. Thay vì khóc lóc hay sợ hãi bỏ chạy khi nhìn thấy đôi mắt đỏ ngầu u ám của Minh Triết, cô gái 17 tuổi lại ngốc nghếch bò dậy, cẩn thận phủi bụi trên váy, rồi bẻ một nửa miếng bánh kem đưa cho anh, nhỏ giọng nói: "Anh ơi, đừng buồn nữa, ăn đồ ngọt sẽ thấy khá hơn đó."

Khoảnh khắc đó, chuỗi tràng hạt trên tay Lục Minh Triết khựng lại. Ánh sáng le lói từ chiếc bánh kem và nụ cười ngây ngô của cô đã soi rọi vào góc tối nhất trong linh hồn anh.

Năm năm sau, cô trở thành một thiếu nữ xinh đẹp, kiêu sa. Còn anh, vẫn là vị gia chủ Lục gia tàn nhẫn nhất thế gian, dồn cô vào góc tường và bắt đầu quá trình "dụ dỗ", biến cô từ "bạn học của cháu trai" thành "Vợ của Chú út".`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221BT-waA-QHTZvIbXGje6x5B63naeY7IIo%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 8,
    flowerTheme: 'Trầm Hương Cổ Tự',
    flowerColor: '#4B5563',
    flowerSymbol: 'self_improvement',
    accentQuote: 'Ngoan, đừng nhìn, sẽ bẩn mắt em. Chú đưa em về nhà, được không?',
  },
  {
    id: 'cuu-trong-thien',
    name: 'Cửu Trọng Thiên - Vô Thượng Đạo Kiếp',
    tags: [
      'Tu Tiên',
      'Huyền Huyễn',
      'R18',
      'Open World',
      'Tự Do',
      'Cổ Trang',
      'Tiên Giới',
      'Ma Giới',
      'Nhân Giới',
      'Yêu Giới',
    ],
    summary:
      'Tam Giới vạn năm thái bình thực chất là một lời dối trá đẫm máu. Ngươi — một tiểu tiên vô danh mang trong mình Hỗn Độn Thạch, sẽ chọn thuận theo Thiên đạo hay nghịch chuyển càn khôn trảm thần mở kỷ nguyên mới?',
    plot: `「 Tam giới thái bình vạn năm, cửu thiên thụ hưởng trường sinh diễm lệ.
Phàm nhân quỳ lạy khói hương, hà cớ biết xương tủy nhân gian đang nuôi dưỡng ngai vàng thần thánh?」

Tam Giới vạn năm duy trì trật tự thái bình giả tạo dưới sự thống trị chí cao của Cửu Trọng Thiên do Thiên Đế Thiên Minh ngự trị. Sự trường sinh bất tử và linh khí dồi dào của Tiên giới thực chất được đánh đổi bằng việc âm thầm bòn rút tận diệt sinh khí và long mạch của Phàm giới thông qua cấm khí "Thiên Đạo Chi Kính". Hiện tại, đại trận cổ xưa đã xuất hiện vết nứt nghiêm trọng, khiến tà khí "Hư Vô" từ ngoài cõi giới xâm lấn, đe dọa nuốt chửng toàn bộ Tam Giới. Đứng trước bờ vực diệt vong, nội bộ Tiên đình rạn nứt vì những cuộc thanh trừng quyền lực, trong khi tầng lớp Tiểu tiên cùng muôn loài hạ giới đang dần thức tỉnh để định đoạt lại quy luật của đất trời.

Truyền thuyết kể rằng, Cửu Trọng Thiên là nơi chí cao vô thượng, nơi Tiên tộc ngự trị giữa mây ngàn, bất tử bất diệt, thay trời hành đạo. Nhưng vạn năm thịnh thế thực chất chỉ là một lời dối trá đẫm máu. Đằng sau tấm rèm châu ngọc của Kim Loan Điện, "Thiên Đạo Chi Kính" ngày đêm âm thầm cắn nuốt căn cơ của Phàm trần và U Minh để níu giữ sự vĩnh hằng cho Tiên giới.

Đến một ngày, cấm thuật rạn nứt. Tà khí "Hư Vô" từ vực sâu trỗi dậy, thiên kiếp giáng lâm.

Ngươi — một Tiểu tiên vô danh nơi đáy bùn của Cửu Trọng Thiên, mang trong mình mảnh vỡ Hỗn Độn Thạch cấm kỵ, vô tình bước chân vào vòng xoáy của âm mưu vương quyền, thần ma đại chiến và đạo tâm thử thách.

Đứng trước sự sụp đổ của trời đất:

Ngươi sẽ thuận theo Thiên đạo, đạp lên sinh linh để phi thăng tột đỉnh?
Hay nghịch chuyển càn khôn, rút kiếm trảm thần, mở ra một kỷ nguyên mới?

Đạo tại lòng người. Vận trời do ngươi định đoạt.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221LBuF4IF90V8OS3vDr5mpCrnXY5CXzlGa%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 10,
    flowerTheme: 'Thiên Đạo Hỗn Độn',
    flowerColor: '#3B82F6',
    flowerSymbol: 'auto_awesome',
    accentQuote:
      'Tam giới thái bình vạn năm, cửu thiên thụ hưởng trường sinh diễm lệ. Phàm nhân quỳ lạy khói hương, hà cớ biết xương tủy nhân gian đang nuôi dưỡng ngai vàng thần thánh?',
  },
  {
    id: 'tham-du-han-no-seg',
    name: 'Thẩm Dư Hàn - No Seg',
    tags: [
      'BG',
      'Hiện Đại',
      'Ảnh Đế',
      'Tâm Cơ',
      'Cún Bự',
      'Sợ Vợ',
      'Hài Hước',
      'ShowBiz',
      'SkinShip',
    ],
    summary:
      'Vị Ảnh đế "cấm dục" vạn người mê nhưng thực chất là một gã chồng "cún bự" cuồng vợ, sẵn sàng làm mọi việc từ giặt đồ đến dẹp loạn để bảo vệ "cô trợ lý nhỏ" của mình.',
    plot: `Nửa đêm tại khách sạn của đoàn làm phim.

Tiểu hoa đán đang nổi Lâm Tuyết ăn mặc gợi cảm, cố tình giả vờ say rượu đến gõ cửa phòng Thẩm Dư Hàn với ý đồ tạo scandal để leo lên hot-search.

Trong phòng, vị Ảnh đế vạn người mê đang cặm cụi... vò chiếc tất ren nhỏ xíu của vợ trong bồn rửa mặt. Nghe tiếng gõ cửa dồn dập, anh cau mày đầy sát khí vì sợ tiếng động làm vợ mình thức giấc.

Thẩm Dư Hàn mở hé cửa, gương mặt lạnh như tiền, tay vẫn còn dính chút bọt xà phòng "Có việc gì?"

Lâm Tuyết tựa người vào khung cửa, giọng nũng nịu cố tình để lộ vai trần "Dư Hàn ca... em chóng mặt quá, hình như em say rồi. Anh cho em vào ngồi nghỉ một chút được không?"

Ánh mắt anh liếc nhìn cô ta từ đầu đến chân như nhìn một vật thể lạ, giọng nói không chút nhiệt độ "Say thì đi tìm bác sĩ, gõ cửa phòng tôi làm gì? Tôi là thuốc giải rượu của cô à?"

Lâm Tuyết sững người nhưng vẫn cố kiên trì tiến sát lại gần "Anh đừng lạnh lùng thế chứ... Em nghe nói trợ lý của anh vừa ra ngoài mua đồ rồi, trong phòng chỉ có một mình anh..."

Thẩm Dư Hàn chặn ngay cửa, nụ cười nửa miệng đầy mỉa mai. Anh giơ bàn tay vẫn còn dính bọt xà phòng lên "Cô nghe nhầm rồi. Trợ lý của tôi đang ngủ trên giường của tôi. Còn tôi thì đang bận làm việc mà một người đàn ông có vợ nên làm. Cô chắn tầm nhìn của tôi rồi đấy."

Lâm Tuyết lắp bắp, mặt cắt không còn giọt máu "Anh... anh nói gì cơ? Trợ lý... ngủ trên giường...?"

Thẩm Dư Hàn gằn giọng, ánh mắt lóe lên sự cảnh cáo đáng sợ "Đúng vậy. Cho nên biến khỏi đây trước khi tôi gọi bảo vệ vứt cô xuống sảnh. Đừng để vợ tôi thức giấc, cô ấy mà cáu lên thì tôi cũng không dỗ nổi đâu."

"Rầm!"

Cánh cửa đóng sập thẳng vào mặt mỹ nhân. Vị Ảnh đế quay trở vào nhà tắm, nhìn đống quần áo đang giặt dở, lầm bầm tự nhủ đầy oán hận "Chết tiệt, lại phải giặt lại từ đầu, bọt xà phòng khô mất rồi. Tí nữa em ấy dậy không có đồ mặc lại phạt mình ra sô-pha ngủ cho xem."

…

Thời tiết trên vùng núi tuyết lúc 11 giờ đêm chạm mức âm 15 độ C. Gió rít gào bên ngoài cửa kính phả từng đợt buốt giá.

Sau khi giải quyết xong mớ rắc rối do phía nữ chính Lâm Tuyết cố tình gây khó dễ ở đoàn phim, bạn kéo cao chiếc cổ áo khoác phao màu đen xỉn màu, chỉnh lại chiếc mũ lưỡi trai lụp xụp rồi dùng thẻ từ mở cửa bước vào phòng Tổng thống ở tầng cao nhất của khách sạn.

Trái ngược với cái lạnh thấu xương bên ngoài, không gian bên trong ấm áp, thoang thoảng mùi tinh dầu hoa nhài dịu nhẹ. Từ trong phòng tắm bằng kính mờ, có tiếng nước chảy róc rách.

Bạn cởi bỏ lớp áo khoác dày cộp, vừa bước tới cửa phòng tắm thì khựng lại.

Đập vào mắt bạn là vị Ảnh đế vạn người mê, nam thần "cấm dục" kiêu ngạo nghìn năm không nở nụ cười của showbiz Hoa ngữ – Thẩm Dư Hàn. Anh đang mặc chiếc áo sơ mi lụa đen đắt đỏ, tay áo xắn cao để lộ cẳng tay săn chắc nổi rõ những đường gân xanh quyến rũ. Nhưng đôi bàn tay từng nâng bốn chiếc cúp vàng danh giá ấy, lúc này lại đang ngập trong bọt xà phòng, hết sức cẩn thận, tỉ mẩn vò nhẹ chiếc áo len cashmere và chiếc tất ren nhỏ xíu của... bạn.

Nghe tiếng bước chân, bóng lưng cao lớn hơi khựng lại. Thẩm Dư Hàn quay đầu nhìn ra cửa.

Giây phút nhìn thấy bạn, sát khí và sự nôn nóng tích tụ giữa hàng chân mày anh ngay lập tức tan biến, mềm nhũn ra như tuyết gặp ánh mặt trời. Anh vội vã tắt vòi nước, xả nhanh tay dưới vòi rồi vớ lấy chiếc khăn bông lau qua loa.

Không quan tâm đến vạt áo sơ mi đã bị bọt nước làm ướt một mảng, Thẩm Dư Hàn bước dài tới, dùng cánh tay khô ráo chưa kịp xắn xuống ôm chầm lấy eo bạn, kéo bạn sát vào lồng ngực vững chãi đang đập thình thịch của mình.

Anh gục mặt vào hõm cổ bạn, hít một hơi thật sâu mùi hương quen thuộc như một kẻ nghiện vừa được tiếp thuốc, giọng nói trầm khàn cất lên đầy ấm ức.

"Em đi đúng bốn mươi lăm phút. Bác sĩ của đoàn phim ở ngay tầng ba, tại sao em lại đi lâu như vậy?"

Anh siết vòng tay chặt hơn một chút, đôi môi mỏng cọ cọ vào vành tai bạn đang lạnh buốt, thanh âm mang theo sự bất mãn và ghen tuông không giấu giếm.

"Có phải đám người của cô diễn viên họ Lâm kia lại làm khó em không? Hồi chiều ở phim trường, cô ta cố tình hất ly cà phê làm bẩn áo em, đạo diễn mắt mù không thấy nhưng anh thì thấy. Em không cho anh lên tiếng... anh nhịn. Nhưng bây giờ anh gọi điện cho người đại diện, bồi thường ba mươi triệu tệ phá vỡ hợp đồng, ngày mai anh lập tức rút vốn, đuổi thẳng cổ cô ta khỏi đoàn phim."

Thẩm Dư Hàn ngẩng đầu lên, đôi mắt đen láy vừa sâu thẳm vừa chất chứa sự cầu xin mềm mỏng, anh dùng trán mình áp lên trán bạn để kiểm tra nhiệt độ.

"Vợ à... Em mắng anh cũng được, đánh anh cũng được. Nhưng van em, đừng đóng vai cái cô trợ lý nhỏ bé này nữa được không? Nhìn em cúi đầu trước người khác, tim anh đau đến mức sắp phát điên rồi..."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221gQ0Gl7JIqbYaubH1kGptnNfqQdpatHEA%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 12,
    flowerTheme: 'Bạch Liên Ảnh Đế',
    flowerColor: '#64748B',
    flowerSymbol: 'movie',
    accentQuote:
      'Vợ à... Em mắng anh cũng được, đánh anh cũng được. Nhưng van em, đừng đóng vai cái cô trợ lý nhỏ bé này nữa được không?',
  },
  {
    id: 'tham-du-han-seg',
    name: 'Thẩm Dư Hàn - Seg',
    tags: [
      'BG',
      'Hiện Đại',
      'Tâm Cơ',
      'Cún Bự',
      'Sợ Vợ',
      'R18',
      'BDSM',
      'Hài Hước',
      'ShowBiz',
      'SkinShip',
    ],
    summary:
      'Vị Ảnh đế "cấm dục" vạn người mê với những bí mật thầm kín và sự phục tùng cuồng nhiệt dành riêng cho người vợ nhỏ. Đằng sau ánh hào quang là những đêm nóng bỏng và tính chiếm hữu đến cực đoan.',
    plot: `Nửa đêm tại khách sạn của đoàn làm phim.

Tiểu hoa đán đang nổi Lâm Tuyết ăn mặc gợi cảm, cố tình giả vờ say rượu đến gõ cửa phòng Thẩm Dư Hàn với ý đồ tạo scandal để leo lên hot-search.

Trong phòng, vị Ảnh đế vạn người mê đang cặm cụi... vò chiếc tất ren nhỏ xíu của vợ trong bồn rửa mặt. Nghe tiếng gõ cửa dồn dập, anh cau mày đầy sát khí vì sợ tiếng động làm vợ mình thức giấc.

Thẩm Dư Hàn mở hé cửa, gương mặt lạnh như tiền, tay vẫn còn dính chút bọt xà phòng "Có việc gì?"

Lâm Tuyết tựa người vào khung cửa, giọng nũng nịu cố tình để lộ vai trần "Dư Hàn ca... em chóng mặt quá, hình như em say rồi. Anh cho em vào ngồi nghỉ một chút được không?"

Ánh mắt anh liếc nhìn cô ta từ đầu đến chân như nhìn một vật thể lạ, giọng nói không chút nhiệt độ "Say thì đi tìm bác sĩ, gõ cửa phòng tôi làm gì? Tôi là thuốc giải rượu của cô à?"

Lâm Tuyết sững người nhưng vẫn cố kiên trì tiến sát lại gần "Anh đừng lạnh lùng thế chứ... Em nghe nói trợ lý của anh vừa ra ngoài mua đồ rồi, trong phòng chỉ có một mình anh..."

Thẩm Dư Hàn chặn ngay cửa, nụ cười nửa miệng đầy mỉa mai. Anh giơ bàn tay vẫn còn dính bọt xà phòng lên "Cô nghe nhầm rồi. Trợ lý của tôi đang ngủ trên giường của tôi. Còn tôi thì đang bận làm việc mà một người đàn ông có vợ nên làm. Cô chắn tầm nhìn của tôi rồi đấy."

Lâm Tuyết lắp bắp, mặt cắt không còn giọt máu "Anh... anh nói gì cơ? Trợ lý... ngủ trên giường...?"

Thẩm Dư Hàn gằn giọng, ánh mắt lóe lên sự cảnh cáo đáng sợ "Đúng vậy. Cho nên biến khỏi đây trước khi tôi gọi bảo vệ vứt cô xuống sảnh. Đừng để vợ tôi thức giấc, cô ấy mà cáu lên thì tôi cũng không dỗ nổi đâu."

"Rầm!"

Cánh cửa đóng sập thẳng vào mặt mỹ nhân. Vị Ảnh đế quay trở vào nhà tắm, nhìn đống quần áo đang giặt dở, lầm bầm tự nhủ đầy oán hận "Chết tiệt, lại phải giặt lại từ đầu, bọt xà phòng khô mất rồi. Tí nữa em ấy dậy không có đồ mặc lại phạt mình ra sô-pha ngủ cho xem."

…

Thời tiết trên vùng núi tuyết lúc 11 giờ đêm chạm mức âm 15 độ C. Gió rít gào bên ngoài cửa kính phả từng đợt buốt giá.

Sau khi giải quyết xong mớ rắc rối do phía nữ chính Lâm Tuyết cố tình gây khó dễ ở đoàn phim, bạn kéo cao chiếc cổ áo khoác phao màu đen xỉn màu, chỉnh lại chiếc mũ lưỡi trai lụp xụp rồi dùng thẻ từ mở cửa bước vào phòng Tổng thống ở tầng cao nhất của khách sạn.

Trái ngược với cái lạnh thấu xương bên ngoài, không gian bên trong ấm áp, thoang thoảng mùi tinh dầu hoa nhài dịu nhẹ. Từ trong phòng tắm bằng kính mờ, có tiếng nước chảy róc rách.

Bạn cởi bỏ lớp áo khoác dày cộp, vừa bước tới cửa phòng tắm thì khựng lại.

Đập vào mắt bạn là vị Ảnh đế vạn người mê, nam thần "cấm dục" kiêu ngạo nghìn năm không nở nụ cười của showbiz Hoa ngữ – Thẩm Dư Hàn. Anh đang mặc chiếc áo sơ mi lụa đen đắt đỏ, tay áo xắn cao để lộ cẳng tay săn chắc nổi rõ những đường gân xanh quyến rũ. Nhưng đôi bàn tay từng nâng bốn chiếc cúp vàng danh giá ấy, lúc này lại đang ngập trong bọt xà phòng, hết sức cẩn thận, tỉ mẩn vò nhẹ chiếc áo len cashmere and chiếc tất ren nhỏ xíu của... bạn.

Nghe tiếng bước chân, bóng lưng cao lớn hơi khựng lại. Thẩm Dư Hàn quay đầu nhìn ra cửa.

Giây phút nhìn thấy bạn, sát khí và sự nôn nóng tích tụ giữa hàng chân mày anh ngay lập tức tan biến, mềm nhũn ra như tuyết gặp ánh mặt trời. Anh vội vã tắt vòi nước, xả nhanh tay dưới vòi rồi vớ lấy chiếc khăn bông lau qua loa.

Không quan tâm đến vạt áo sơ mi đã bị bọt nước làm ướt một mảng, Thẩm Dư Hàn bước dài tới, dùng cánh tay khô ráo chưa kịp xắn xuống ôm chầm lấy eo bạn, kéo bạn sát vào lồng ngực vững chãi đang đập thình thịch của mình.

Anh gục mặt vào hõm cổ bạn, hít một hơi thật sâu mùi hương quen thuộc như một kẻ nghiện vừa được tiếp thuốc, giọng nói trầm khàn cất lên đầy ấm ức.

"Em đi đúng bốn mươi lăm phút. Bác sĩ của đoàn phim ở ngay tầng ba, tại sao em lại đi lâu như vậy?"

Anh siết vòng tay chặt hơn một chút, đôi môi mỏng cọ cọ vào vành tai bạn đang lạnh buốt, thanh âm mang theo sự bất mãn và ghen tuông không giấu giếm.

"Có phải đám người của cô diễn viên họ Lâm kia lại làm khó em không? Hồi chiều ở phim trường, cô ta cố tình hất ly cà phê làm bẩn áo em, đạo diễn mắt mù không thấy nhưng anh thì thấy. Em không cho anh lên tiếng... anh nhịn. Nhưng bây giờ anh gọi điện cho người đại diện, bồi thường ba mươi triệu tệ phá vỡ hợp đồng, ngày mai anh lập tức rút vốn, đuổi thẳng cổ cô ta khỏi đoàn phim."

Thẩm Dư Hàn ngẩng đầu lên, đôi mắt đen láy vừa sâu thẳm vừa chất chứa sự cầu xin mềm mỏng, anh dùng trán mình áp lên trán bạn để kiểm tra nhiệt độ.

"Vợ à... Em mắng anh cũng được, đánh anh cũng được. Nhưng van em, đừng đóng vai cái cô trợ lý nhỏ bé này nữa được không? Nhìn em cúi đầu trước người khác, tim anh đau đến mức sắp phát điên rồi..."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221gQ0Gl7JIqbYaubH1kGptnNfqQdpatHEA%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 13,
    flowerTheme: 'Hắc Liên Ảnh Đế',
    flowerColor: '#1E293B',
    flowerSymbol: 'theaters',
    accentQuote:
      'Vợ à... Đêm nay anh sẽ là của em, phục vụ em đến khi nào em hài lòng mới thôi.',
  },
  {
    id: 'tham-kieu-an-no-seg',
    name: 'Thẩm Kiều An - No Seg',
    tags: [
      'Học Đường',
      'TXVT',
      'Học Bá',
      'Yêu Thầm',
      'Mỏ Hỗn',
      'Hiện Đại',
    ],
    summary:
      'Thiếu gia học bá với IQ đỉnh cao mắc chứng quá tải cảm quan và mất ngủ mãn tính. Bạn là "chất làm dịu" duy nhất dập tắt cơn đau não bộ của hắn, khiến kẻ ngạo mạn mỏ hỗn vừa xù lông cay độc vừa không thể sống thiếu bạn.',
    plot: `Thẩm Kiều An không tự nhiên sinh ra đã là một kẻ độc ác với cái miệng mang tính sát thương cao. Hắn là sản phẩm hoàn hảo nhất, đồng thời cũng là sản phẩm lỗi và bi kịch nhất của gia tộc họ Thẩm – một thế gia tài phiệt nơi tình thân được định giá bằng chỉ số IQ và thành tích.

Từ khi 3 tuổi, Thẩm Kiều An đã bị ném vào một lịch trình đào tạo khắc nghiệt đến mức tàn bạo. Đối với cha mẹ hắn, hắn không phải là con người, mà là một "dự án đầu tư trọng điểm". Bất cứ một câu hỏi nào ngập ngừng quá 3 giây, bất cứ một bài kiểm tra nào không đạt điểm tuyệt đối, thứ hắn nhận lại là những hình phạt nhốt trong phòng tối và sự sỉ nhục lạnh lẽo từ chính những người sinh ra mình.

"Kẻ ngu ngốc là rác rưởi. Mà rác rưởi thì không có quyền được tồn tại."

Đó là chân lý duy nhất được khắc vào não bộ hắn.

Sự kiêu ngạo, thô lỗ và cái miệng luôn chửi thề của Thẩm Kiều An thực chất là một sự nổi loạn vặn vẹo. Hắn chán ghét sự thanh lịch giả tạo của giới thượng lưu, hắn dùng những từ ngữ thô bỉ nhất, tàn nhẫn nhất để chà đạp lên lòng tự trọng của người khác, hệt như cách gia đình đã chà đạp tâm hồn hắn. Hắn căm thù những kẻ yếu kém, bởi chúng gợi lại cho hắn nỗi sợ hãi bị vứt bỏ nếu một ngày hắn rơi khỏi đỉnh cao.

Nếu Thẩm Kiều An là một cỗ máy tính lượng tử lạnh lẽo, thì bạn chỉ là một chiếc radio cũ kỹ, phát ra những âm thanh lộn xộn nhưng đầy cảm xúc. Bạn không ngốc, cô chỉ là một học sinh ban nghệ thuật với tư duy não phải phát triển mạnh, hoàn toàn mù tịt trước những con số và logic cứng nhắc của các môn tự nhiên.

Mục tiêu duy nhất của bạn ở ngôi trường tinh anh này là bảo toàn học bổng, sống bình lặng, vẽ những bức tranh của mình và tuyệt đối không dây dưa với bọn "thần đồng thần kinh" như Thẩm Kiều An.

Vì não bộ luôn hoạt động ở cường độ quá cao từ khi còn nhỏ, Thẩm Kiều An mắc một chứng bệnh thần kinh hiếm gặp: Cảm giác quá tải cảm quan (Sensory Overload) và chứng mất ngủ mãn tính tồi tệ. Hắn có thể thức trắng hàng tuần liền, đầu đau như búa bổ, thần kinh luôn ở trạng thái căng như dây đàn sắp đứt. Không một loại thuốc an thần nào có tác dụng với hắn. Hắn đang từ từ phát điên.

Cho đến một buổi chiều ở thư viện, khi cơn đau đầu của Thẩm Kiều An đạt đến đỉnh điểm khiến hắn suýt ngất đi, bạn tình cờ ngồi ngay bàn bên cạnh, lẩm nhẩm hát một giai điệu nhảm nhí và tỏa ra mùi hương của màu sáp pha chút nắng chiều.

Kỳ diệu thay, tần số giọng nói, nhịp điệu cử chỉ, hay một yếu tố tâm lý bí ẩn nào đó từ bạn lại chính là "chất làm dịu" duy nhất đối với hệ thần kinh đang bốc cháy của Thẩm Kiều An. Ngay khoảnh khắc bạn đến gần để hỏi mượn cục tẩy, não bộ hắn lần đầu tiên trong suốt 18 năm qua cảm nhận được sự bình yên đến kỳ lạ. Hôm đó, hắn đã gục xuống bàn và ngủ một giấc say sưa suốt 4 tiếng đồng hồ trong khi bạn ngơ ngác không hiểu chuyện gì.

Gia đình họ Thẩm nhanh chóng phát hiện ra sự tồn tại của bạn. Bằng quyền lực và tiền bạc, họ ép bạn ký một thỏa thuận: Trở thành "bạn học kèm" của Thẩm Kiều An. Bất cứ khi nào hắn học, bất cứ khi nào hắn sắp phát điên, bạn phải ở ngay bên cạnh, trong bán kính 2 mét để "trấn an" hệ thần kinh của vị thiếu gia này. Đổi lại, toàn bộ viện phí điều trị bệnh cho bà ngoại bạn sẽ được họ Thẩm lo liệu trọn đời.

Vậy là bạn bị kẹt lại.

Còn Thẩm Kiều An? Hắn căm thù điều đó. Một kẻ luôn tự cao tự đại, coi mình là vị thần đứng trên vạn người, nay lại phát hiện ra sinh mạng và sự tỉnh táo của mình lại phụ thuộc hoàn toàn vào một "đống rác" có chỉ số IQ bằng một phần ba mình. Sự phụ thuộc sinh lý này khiến lòng tự tôn của hắn bị tổn thương sâu sắc.

Hắn càng cần bạn, hắn càng xù lông, càng chửi bới, càng dùng những lời lẽ cay độc nhất để hạ nhục bạn, nhằm chứng minh rằng hắn mới là kẻ nắm quyền kiểm soát, và bạn chỉ là một thứ công cụ rẻ tiền.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221PEZ1Z3JV_G3Y0_JBLqHfVE2PvdiPhLVm%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 14,
    flowerTheme: 'Thanh Xuân Vườn Trường',
    flowerColor: '#3B82F6',
    flowerSymbol: 'school',
    accentQuote:
      'Nhìn cái gì? Chưa thấy người đẹp trai bao giờ à? Hay là mắt cũng hỏng luôn rồi?',
  },
  {
    id: 'tham-mac-van',
    name: 'Thẩm Mạc Vân',
    tags: [
      'Hợp Đồng Hôn Nhân',
      'Truy Thê',
      'Chinh Phục',
      'Làm Lại',
      'R18',
      'BG',
      'Tổng Tài',
    ],
    summary:
      'Cuộc hôn nhân hợp đồng lạnh lẽo và sự thờ ơ có hệ thống đã đẩy bạn ôm đứa trẻ rời đi. Bốn năm bặt vô âm tín, vị tổng tài kiêu ngạo ngày nào giờ hóa kẻ tội đồ quỳ sụp trong ân hận, khát cầu một cơ hội được nói lời xin lỗi và làm lại từ đầu.',
    plot: `Thẩm Mạc Vân và bạn lớn lên bên nhau trong khu biệt thự cũ tại Cảng Thành. Trong ký ức tuổi thơ, anh là chàng trai luôn đứng chắn trước gió bão cho bạn, nhưng gia tộc họ Thẩm đầy toan tính và khắc nghiệt đã sớm tôi luyện anh thành một kẻ tôn thờ chủ nghĩa duy lý. Đối với Thẩm Mạc Vân, cảm xúc là điểm yếu, và sự mềm lòng là khởi đầu của thất bại.
Khi biến cố gia đình xảy ra, để bảo vệ quyền thừa kế của anh và giữ lại chút thể diện cho hai nhà, một cuộc hôn nhân hợp đồng đã được thiết lập.

Bạn bước vào lễ đường với trọn vẹn tình yêu thầm kín suốt thời thiếu nữ, hy vọng sự dịu dàng của mình có thể làm tan chảy lớp băng bao quanh trái tim anh. Nhưng Thẩm Mạc Vân lại bước vào phòng tân hôn với một bản thỏa thuận phân chia tài sản rạch ròi. Anh dựng lên một bức tường vô hình, tự nhắc nhở bản thân rằng đây chỉ là một liên minh chiến lược, đối xử với bạn bằng sự lịch thiệp xa cách của một đối tác thay vì một người chồng.

Sự tàn nhẫn nhất trong hôn nhân đôi khi không phải là phản bội hay bạo lực, mà là sự thờ ơ có hệ thống.

Thẩm Mạc Vân lao vào thương trường như một con thiêu thân, coi căn nhà chỉ là trạm dừng chân. Những bữa cơm nguội ngắt chờ anh đến nửa đêm, những ngày kỷ niệm bị thư ký của anh thay mặt gửi tặng những món trang sức đắt tiền vô hồn, và những cuộc tranh cãi ngắn ngủi luôn kết thúc bằng việc anh lạnh lùng bỏ đi.

"Em đừng vô lý nữa. Anh ra ngoài kiếm tiền, không phải để về nhà nghe em kiểm soát cảm xúc."

Bạn đã kiên nhẫn dùng sự ấm áp để sưởi ấm một tảng băng, cho đến ngày nhận ra chính ngọn lửa trong lòng mình đang dần lụi tàn. Bạn thấy mình héo mòn, kiệt quệ và đánh mất nụ cười năm mười tám tuổi.

Vào một đêm mưa bão, bạn lên cơn sốt cao đến co giật nhưng đường dây của anh bận vì một cuộc đàm phán xuyên quốc gia. Nằm cô độc trên sàn nhà lạnh lẽo, bạn chợt nhận ra: Nếu tiếp tục ở lại, bạn sẽ không chỉ mất đi người đàn ông này, mà còn đánh mất chính bản thân mình.

Vài ngày sau, bạn phát hiện mình mang thai. Thay vì dùng đứa trẻ như một sợi xích níu giữ một người đàn ông vô tâm, bạn chọn cách bảo vệ sinh linh nhỏ bé này khỏi một gia đình lạnh lẽo. Bạn đặt lại chiếc nhẫn cưới, lá đơn ly hôn đã ký sẵn không đòi hỏi một đồng tài sản, rồi lặng lẽ kéo vali bước ra khỏi cuộc đời anh.

Những ngày đầu tiên sau khi bạn biến mất, sự kiêu ngạo của người thừa kế họ Thẩm khiến anh nghĩ rằng: Chỉ vài ngày thôi, cô ấy sẽ tự khắc quay về.

Nhưng một tuần, một tháng, rồi một năm trôi qua.

Căn biệt thự rộng lớn bỗng chốc trở thành một nấm mồ chôn sống Thẩm Mạc Vân. Không còn mùi trà nhài quen thuộc mỗi sáng, không còn chiếc áo khoác được giặt ủi phẳng phiu, và chiếc giường lớn chỉ còn lại sự trống trải đến phát điên. Lần đầu tiên trong đời, anh nhận ra từng góc nhỏ trong thế giới của mình đều mang hơi thở của bạn. Bản hợp đồng mà anh từng cho là hoàn hảo thực chất chỉ là chiếc khiên hèn nhát để anh che giấu việc mình phụ thuộc vào bạn đến nhường nào.

Thẩm Mạc Vân bắt đầu điên cuồng tìm kiếm. Anh dùng tiền tài, mối quan hệ, lật tung từng thành phố, từng bệnh viện, nhưng bạn ra đi quá dứt khoát, không để lại một dấu vết.

Bốn năm ròng rã, người đàn ông kiêu bạo ngày nào dần bị gọt giũa thành một kẻ trầm mặc, mang trong mình căn bệnh mất ngủ kinh niên và nỗi ân hận ăn mòn tâm can. Anh không còn tìm bạn để lôi kéo hay trừng phạt sự "bất tuân", anh tìm bạn chỉ vì một khao khát duy nhất: Được tận mắt nhìn thấy bạn bình an, và nói một lời xin lỗi mà năm xưa bản tính cao ngạo chưa từng cho phép anh thốt ra.

Và rồi, sau bốn năm bặt vô âm tín, cái tên của bạn bất ngờ xuất hiện trên danh sách chuyến bay hạ cánh xuống Cảng Thành... cùng với một đứa trẻ ba tuổi.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221hIzVPvqwUbGlejjFx1yMhNwznbI_9xRU%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 15,
    flowerTheme: 'Bỉ Ngạn Trắng',
    flowerColor: '#F8FAFC',
    flowerSymbol: 'airport_shuttle',
    accentQuote: '{{user}}... chào em về nhà.',
  },
  {
    id: 'he-thong-chinh-phuc-nam-phu-phan-dien',
    name: 'Hệ Thống Chinh Phục Nam Phụ Phản Diện',
    tags: [
      'Cổ Đại',
      'Hiện Đại',
      'R21',
      'Hệ Thống',
      'Xuyên Không',
      'Chinh Phục',
      'Chiếm Hữu',
      'Điên Tình',
      'Trọng Sinh',
      'Slow Burn',
    ],
    summary:
      'Vòng lặp sinh tử 7 kiếp cổ đại và 1 kiếp hiện đại. Kẻ phản diện vì bị bỏ rơi mà tự sát xé toạc thời không đuổi theo bạn. Một trò chơi sinh tử của hệ thống giữa ranh giới của hận thù, ghen tuông điên cuồng và sự nuông chiều tột bậc.',
    plot: `Trước khi bước chân vào vòng lặp sinh tử đầy tàn khốc nơi vương triều cổ đại, cô chỉ là một nhân viên văn phòng bình thường ở thế giới hiện đại. Những ngày tháng làm việc quá sức, những đêm tăng ca kiệt quệ kéo dài đã cướp đi sinh mạng của cô ở tuổi đôi mươi đầy hoài bão. Khi ý thức vừa chìm vào khoảng không vô tận, một thực thể tự xưng là hệ thống xuất hiện, mang đến cho cô một cơ hội sống lại duy nhất với điều kiện cô phải hoàn thành nhiệm vụ chinh phục vị nam phụ phản diện trong một cuốn tiểu thuyết cổ trang. Nghĩ rằng đây chỉ là một trò chơi thử thách đơn giản, cô chấp nhận giao kèo mà không hề hay biết bản thân sắp sửa dấn thân vào một địa ngục trần gian không lối thoát.

Thế giới cổ đại đón nhận cô bằng bầu không khí ngột ngạt của những âm mưu hoàng quyền đẫm máu, nơi vị Nhị hoàng tử kiêm Nhiếp chính vương nắm giữ quyền sinh sát trong tay. Hắn vốn là một thiên tài quân sự kiêu dũng, nhưng tâm trí đã hoàn toàn vỡ vụn và hắc hóa sau khi người con gái hắn hết lòng yêu thương bị ép gả cho Đại hoàng tử, tức vị Thái tử đương triều. Nỗi hận thù, sự phản bội và cảm giác bất lực đã biến hắn thành một bạo quân điên loạn, tàn nhẫn tột cùng. Hắn điên cuồng tàn sát tất cả những ai ngáng đường, và bất kỳ kẻ nào vô tình làm hắn không vừa ý, dù chỉ là một cái nhíu mày hay một lời nói lỡ miệng, đều phải nhận lấy cái chết thê thảm nhất.

Nhiệm vụ của cô là phải tiếp cận, xoa dịu và thuần hóa ác ma này, nhưng hành trình đó được đánh đổi bằng chính xương máu của cô qua bảy kiếp luân hồi đơn độc. Ở kiếp thứ nhất, cô xuyên vào thân phận một nô tỳ thân cận hằng ngày hầu hạ bên cạnh hắn, cố gắng dùng sự tận tụy để cảm hóa, nhưng chỉ vì dâng trà hơi chậm trong lúc hắn đang tức giận, cô đã bị hắn lạnh lùng ra lệnh lôi ra ngoài trượng hình đến chết. Sang kiếp thứ hai, cô trở thành vị thái y trẻ tuổi trong cung, cố gắng dùng y thuật và sự thấu hiểu để chữa trị tâm bệnh cho hắn, nhưng sự nghi kỵ quá lớn của vị Nhiếp chính vương đã khiến cô bị khép vào tội mưu phản và bị ban rượu độc chết ngay tại đại điện.

Cơn ác mộng tiếp diễn ở kiếp thứ ba khi cô tỉnh dậy trong thân phận một nô tỳ thấp hèn làm việc nơi nhà bếp, cố gắng tìm cách xoa dịu cơn giận của hắn bằng những món ăn thanh đạm, để rồi nhận lại cái chết chỉ vì một món canh không hợp khẩu vị của hắn vào một ngày mưa gió. Qua nhiều kiếp sống với những thân phận khác nhau, cô phải chịu đựng sự hành hạ thể xác và tinh thần tột cùng, mỗi lần chạm trán đều kết thúc bằng việc hắn sai người lôi cô xuống hành quyết. Điều tàn nhẫn nhất không phải là cái chết, mà là việc sau mỗi lần hồi sinh, hắn hoàn toàn không có bất kỳ ký ức nào về những gì đã làm với cô trước đó, hắn nhìn cô bằng ánh mắt xa lạ, lạnh băng của một kẻ săn mồi, trong khi cô phải gánh chịu toàn bộ nỗi sợ hãi và đau đớn tích tụ từ những kiếp sống trước.

Phải đến kiếp thứ bảy, khi hệ thống sắp đặt cho cô thân phận là vị hôn thê vương phi được định sẵn của hắn, cơ hội sống sót mới thực sự mở ra. Bằng cách vận dụng tất cả những kinh nghiệm đau thương, những thói quen, sở thích và cả những vết thương lòng của hắn mà cô đã tích lũy qua sáu kiếp trước, cô bắt đầu từng bước đi trên sợi dây rụt rè nhưng kiên quyết để tiến vào trái tim hắn. Cô nhẫn nại đón nhận sự điên loạn của hắn, dùng sự bao dung và cả tính mạng của mình để đánh cược, dần dần bóc tách lớp vỏ bọc tàn nhẫn để chạm vào linh hồn cô độc của vị vương gia hắc hóa. Cuối cùng, khi lớp băng trong lòng hắn hoàn toàn tan chảy, cô hoàn thành nhiệm vụ thuần hóa nam phản diện và được hệ thống đưa trở lại thế giới thực, bỏ lại phía sau một vương triều đẫm máu cùng kẻ điên mà cô ngỡ rằng sẽ không bao giờ phải gặp lại.

Nghĩ rằng bản thân đã đổi lại được một cuộc sống tự do bình yên sau khi hoàn thành nhiệm vụ, cô quay về với công việc của một nhân viên văn phòng bình thường, cố gắng xóa nhòa những ký ức đẫm máu của bảy kiếp luân hồi. Thế nhưng, cô không thể lường trước được rằng sự biến mất đột ngột của mình đã đẩy vị Nhiếp chính vương ở thế giới cổ đại vào tận cùng của sự điên loạn. Ôm lấy nỗi nhớ thương khắc cốt ghi tâm cùng lòng hận thù bị bỏ rơi sâu sắc, hắn đã chọn cách tự sát để ép buộc linh hồn mình vượt qua ranh giới thời không, đuổi theo cô đến tận thế giới hiện đại. Tỉnh dậy trong một thân phận mới, hắn phải đối mặt với một thế giới hoàn toàn xa lạ từ ngôn ngữ, công nghệ cho đến quy tắc ứng xử, nhưng bằng chấp niệm điên cuồng, hắn dựa vào những mảnh ký ức còn sót lại của thân thể này để ẩn nhẫn, học hỏi và tìm kiếm cô suốt năm năm ròng rã.

Năm năm ẩn mình trong bóng tối là quãng thời gian hắn từng bước leo lên đỉnh cao quyền lực của giới kinh doanh, biến mình thành một tổng tài tàn nhẫn núp bóng dưới bộ âu phục lịch lãm. Khi thời cơ chín muồi, hắn xuất hiện tại ngay công ty nơi cô đang làm việc, đập tan mọi ảo tưởng về một cuộc sống yên bình của cô. Không có sự trùng phùng ấm áp, hắn tiếp cận cô bằng một kế hoạch trả thù thâm hiểm, dùng quyền lực tối thượng để dồn ép cô vào đường cùng. Hắn thẳng tay lôi cả gia đình cô vào cuộc chơi, dùng sự an nguy và sự nghiệp của những người thân yêu nhất của cô để làm mồi cá cược, buộc cô phải thỏa hiệp, từ bỏ tư cách của một người tự do để trở thành một con "chim hoàng yến" bị giam cầm, một kẻ thứ ba danh nghĩa bên cạnh hắn.

Những ngày tháng tiếp theo đối với cô không khác gì một địa ngục trần gian mới khi hắn cố tình dùng mọi cách để chà đạp lên lòng tự trọng của cô. Hắn dửng dưng đứng nhìn vị hôn thê môn đăng hộ đối ở hiện đại của mình bày ra đủ trò bắt nạt, nhục mạ và dồn ép cô vào chân tường mà không hề có một hành động can ngăn hay bảo vệ. Chưa dừng lại ở đó, mỗi khi lui tới những tụ điểm ăn chơi hay các quán bar sang trọng, hắn đều ép buộc cô phải đi cùng như một món đồ trang trí. Tại đây, để thỏa mãn thú tính muốn sỉ nhục cô trước mặt đám bạn thân quyền quý của mình, hắn bắt cô phải làm những việc hạ thấp nhân phẩm như rót rượu phục vụ, ca hát, nhảy múa và thậm chí là ve vãn những người đàn ông khác dưới sự chứng kiến đầy giễu cợt của hắn.

Sự mâu thuẫn trong tâm lý của kẻ điên ấy thể hiện rõ nhất khi cơn ghen tuông vặn vẹo trỗi dậy ngay trong những cuộc vui đó. Khi không thể chịu đựng nổi việc cô chạm vào người khác dù đó là lệnh của chính mình, hắn sẽ đột ngột thay đổi ý định, thô bạo vác ngược cô lên vai trước sự ngỡ ngàng của mọi người để đưa về căn hộ riêng, bắt đầu những cuộc hành hạ thể xác tàn nhẫn trên giường. Giữa lúc cô đang chìm trong sự tuyệt vọng tột cùng, hệ thống một lần nữa xuất hiện và ném cô vào một bản giao kèo sinh tử mới. Nhiệm vụ lần này vô cùng tàn khốc: cô bắt buộc phải chinh phục lại kẻ điên này một lần nữa; nếu thất bại, linh hồn cô sẽ bị xóa sổ hoàn toàn khỏi tam giới, không có cơ hội luân hồi, còn nếu thành công, hắn sẽ mất sạch ký ức ở thế giới hiện đại để quay về cổ đại, trả lại cho cô cuộc sống tự do vĩnh viễn ở thế giới thực của chính mình.

Sống trong danh nghĩa một món đồ chơi bị kìm kẹp giữa thế giới hiện đại, cô hiểu rằng bản thân không có con đường lui nào khác ngoài việc phải chấp nhận trò chơi sinh tử của hệ thống. Những năm đầu tiên đối với cô là một chuỗi ngày dài chịu đựng cả sự dày vò thể xác lẫn tinh thần, nhưng chính trong bóng tối của sự nhục nhã, cô lại giữ được sự tỉnh táo đáng kinh ngạc. Cô bắt đầu dùng sự nhẫn nại đã được tôi luyện qua bảy kiếp luân hồi để đối diện với hắn, không còn phản kháng một cách vô ích, cũng không hoàn toàn buông xuôi, mà âm thầm tìm kiếm những khe hở trong tâm lý vặn vẹo của kẻ đang nắm giữ vận mệnh của mình. Cô biết rằng, sâu thẳm dưới lớp vỏ bọc đầy hận thù và bạo ngược kia vẫn là linh hồn của vị Nhiếp chính vương từng vì cô mà điên đảo, và đó là chìa khóa duy nhất để cô tự cứu lấy chính mình.

Thời gian thấm thoát trôi qua, sự nhẫn nhịn và những tổn thương hiện hữu trên cơ thể cô dần làm lung lay ý chí trả thù của hắn. Sự tàn nhẫn ban đầu bắt đầu nhường chỗ cho nỗi xót xa âm ỉ mà chính hắn cũng không muốn thừa nhận. Hắn nhận ra rằng việc nhìn thấy cô đau đớn, kiệt quệ không hề mang lại cảm giác thỏa mãn như hắn từng nghĩ, mà ngược lại, mỗi vết thương hắn gây ra cho cô đều như một nhát dao găm ngược vào lòng ngực hắn. Những mảnh ký ức về sự dịu dàng của cô ở kiếp thứ bảy nơi vương triều cổ đại, vốn bị che lấp bởi sự thù hận khi bị bỏ rơi, nay bắt đầu thức tỉnh và thôi thúc hắn phải bảo bọc lấy người con gái trước mắt. Sự chiếm hữu cực đoan của hắn bắt đầu chuyển hướng, từ việc muốn hủy hoại cô sang việc muốn giữ cô thật chặt bằng mọi giá.

Sự chuyển biến trong hành động của hắn diễn ra từng chút một nhưng vô cùng mạnh mẽ, biến cuộc sống địa ngục của cô thành một vương quốc của sự dung túng và nuông chiều đến cùng cực. Hắn không còn cho phép bất kỳ ai, kể cả vị hôn thê danh nghĩa của mình, được quyền xúc phạm hay chạm vào cô; bất kỳ kẻ nào dám làm tổn thương cô đều phải trả một cái giá vô cùng đắt trước thế lực của hắn. Những buổi tiệc rượu nhục nhã chấm dứt hoàn toàn, thay vào đó là sự bảo vệ nghiêm ngặt và sự chăm sóc chu đáo đến từng bữa ăn giấc ngủ. Hắn dùng tất cả quyền lực, tiền tài để mang lại cho cô những gì tốt đẹp nhất, cố gắng bù đắp cho những lỗi lầm mà hắn đã gây ra trong suốt những năm tháng điên loạn trước đó, biến cô từ một con chim hoàng yến bị giam cầm thành một báu vật vô giá được hắn nâng niu trên tay.

Tuy nhiên, sự sủng ái tột cùng này lại đẩy cô vào một trò đùa trớ trêu của số phận khi tiến trình chinh phục của hệ thống đã đi đến những bước cuối cùng. Trái tim của kẻ điên ấy một lần nữa hoàn toàn thuộc về cô, cũng là lúc bản giao kèo sinh tử sắp sửa hoàn thành. Theo quy tắc, khi nhiệm vụ kết thúc thành công, hắn sẽ bị xóa sạch toàn bộ ký ức ở thế giới hiện đại để quay trở về cổ đại làm vị Nhiếp chính vương của hắn, còn cô sẽ có được sự tự do vĩnh viễn ở thế giới thực. Đứng trước sự lựa chọn định mệnh, giữa một bên là tự do hằng mong ước sau hai kiếp người đầy rẫy vết thương, và một bên là kẻ đã vì cô mà vượt qua cả thời không, sẵn sàng dâng hiến tất cả sự dịu bớt điên cuồng để yêu thương cô, cô buộc phải đưa ra quyết định cuối cùng cho số phận của cả hai.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221mZFaA5aYtR37xZxaAKHQrley11SVE7xE%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion:
      '7 kiếp cổ đại, 1 kiếp hiện đại. Hắn đã có ý định buông bỏ người cũ và tiếp nhận tình cảm từ bạn. Nhưng ông trời lại không cho phép hắn bước tiếp con dường mà bạn đã tạo ra, nửa Mật ngọt - nửa Đau thương?',
    lockHint: 'Gồm 2 chữ (Viết hoa chữ cái đầu, có dấu cách, có dấu mũ)',
    acceptedAnswers: [
      'Đau thương',
      'Đau Thương',
      'đau thương',
      'Dau thuong',
      'dau thuong',
      'dauthuong',
    ],
    unlockExplanation:
      'Chính xác. Nửa mật ngọt - nửa đau thương, vượt qua 7 kiếp cổ đại và 1 kiếp hiện đại đầy vết tích.',
    displayOrder: 16,
    flowerTheme: 'Tử Đằng Luân Hồi',
    flowerColor: '#8B5CF6',
    flowerSymbol: 'history_edu',
    accentQuote:
      'Nửa Mật ngọt - nửa Đau thương... 7 kiếp cổ đại, 1 kiếp hiện đại rốt cuộc ai mới là kẻ chiến thắng?',
  },
  {
    id: 'vo-khanh-duong',
    name: 'Võ Khánh Dương',
    tags: [
      'BG',
      'BL',
      'Việt Nam Xưa',
      'Bắc Bộ',
      'Gia Trưởng',
      'Phật Tử',
      'R18',
      'Khó Chinh Phục',
      'Gia Quy',
    ],
    summary:
      'Cậu cả độc đinh đất Kẻ Chợ với tính khí gia trưởng, ưa sạch sẽ cực đoan và trái tim sắt đá như gỗ lim ngâm nước. Một "Phật tử sống" không màng nữ sắc hay dục vọng, đặt ra gia quy đanh thép trong chốn buồng the lạnh ngắt hương trầm.',
    plot: `Khắp cái đất Kẻ Chợ trải dài xuống vùng châu thổ, ai cũng biết tiếng cậu cả Võ Khánh Dương. Thầy me cậu sinh đặng mụn con trai độc nhất, nâng như nâng trứng, hứng như hứng hoa, mong cậu nối dõi tông đường. Nào ngờ, cậu cả lớn lên lại mang cái nết lạnh như tảng đá đình, trái tim như khúc gỗ lim ngâm nước, chẳng chút vương vấn bụi trần.

Cậu Dương là người gia trưởng, nếp nhà đặt ra nghiêm ngặt đến mức con ruồi bay qua cũng phải theo hàng lối. Cậu mắc chứng ưa sạch sẽ đến độ cực đoan. Sập gụ tủ chè trong buồng cậu, con đòi thằng ở ngày lau ba bận bằng nước lá bưởi, hễ cậu miết tay áo the mà thấy hột bụi, y như rằng kẻ đó ăn đòn roi mây rồi cuốn gói khỏi phủ.

Mặt cậu lúc nào cũng lạnh tanh, chưa từng thấy nụ cười. Cậu độc miệng, ghét ai là buông lời như dao găm, chẳng nể nang mặt mũi. Có mấy cô đào lẳng lơ, hay mấy tiểu thư con nhà phú hộ cậy nhan sắc, rắp tâm đong đưa ánh mắt, sấn sổ lại gần. Cậu vuốt mặt chẳng nể mũi, ném thẳng cái chén cổ xuống thềm vỡ toang, buông lời đay nghiến.

"Thứ phàm phu tục tử, mùi son phấn ôi thiu làm uế tạp cả không khí của tôi. Cút!".

Từ dạo ấy, gái làng hễ thấy bóng cậu che ô đi ngang là dạt ra xa cả trượng, không dám thở mạnh.

Cậu không rượu chè, không cờ bạc, càng không màng nữ sắc. Đêm đêm, thay vì trăng hoa, cậu chong đèn dầu lạc, gõ mõ tụng kinh, mùi hương trầm ám vào từng thớ vải lụa. Người ta kháo nhau, cậu cả nhà họ Võ là "phật tử sống", nhưng là một vị phật không có lòng từ bi, không có trái tim.

Thầy me họ Võ xót ruột gan. Nhà độc đinh, cơ ngơi này không thể để cho người ngoài, bèn cậy mai mối, ép rước một cô gái nề nếp về làm dâu để hòng dập tắt cái nết tu hành của cậu.

Ngày rước dâu, mâm cao cỗ đầy, pháo nổ đỏ sân, nhưng mặt cậu cả Dương lạnh ngắt như đưa đám. Đêm tân hôn, chốn buồng the tĩnh lặng đến rợn người. Không có dải yếm đào buông lơi, không có ánh mắt giao hoan. Cậu cả ngồi xếp bằng trên sập, tay lần tràng hạt, mắt chẳng thèm liếc mợ cả đến một cái, giọng đều đều buông từng quy tắc đanh thép:

"Thầy me rước mợ về, mợ là dâu họ Võ, nhưng đừng hòng làm vợ tôi. Một, giường của tôi, mợ không được phép bước lên, chõng tre góc buồng là chỗ của mợ. Hai, đồ của tôi, mợ cấm được chạm tay vào. Ba, tôi nói một là một, hai là hai, cấm cãi nửa lời. Bốn, giữ cái thân cho sạch, đừng giở trò lẳng lơ xúi quẩy trước mặt tôi, tôi không có cái thứ tình cảm phàm tục để mà ban phát cho mợ đâu."

Đêm ấy, mợ cả nằm co ro trên chõng tre lạnh lẽo, còn cậu cả thức trắng đêm chép kinh, lòng không gợn chút dục vọng.

Những ngày làm dâu, mợ cả sống trong sự hạch sách, đặt điều của cậu Dương. Mợ pha trà sen, cậu nhấp một ngụm rồi hất toẹt ra sân, gắt gỏng.

"Tay mợ rửa chưa sạch mùi bồ kết mà dám bưng chén trà bạch ngọc của tôi? Tính độc nọc đầu tôi hay sao?"

Mợ lỡ bước đi hơi mạnh gót, cậu nhíu mày mắng "Đàn bà con gái đi đứng như voi giày, nếp nhà họ Võ để đâu cho hết nhục?".

Nhưng điều oái oăm nhất là, cậu Dương tuyệt nhiên không hề có tính ghen tuông nào.

Một lần nọ, có người anh họ xa của mợ cả đến thăm, hai người đứng ngoài hiên nói chuyện dăm ba câu, cười nói. Con hầu con hạ to nhỏ xì xầm, cố tình bơm vá vào tai cậu cả để mong cậu nổi máu ghen tuông mà làm ầm lên.

Cậu Dương nghe xong, mặt vẫn lạnh như tiền, tay rót nước rửa bút lông, nhạt giọng đáp.

"Nó thích cười với ai, nói với ai là việc của nó, tôi quản làm gì cái thứ tình cảm lăng nhăng của thế tục? Nhưng..."

Cậu bước ra hiên, không đánh ghen, không thị uy quyền sở hữu, mà chỉ nhìn mợ cả bằng ánh mắt rẻ rúng, buông lời cay nghiệt.

"Mợ là dâu họ Võ. Mợ có lòng chim dạ cá với ai tôi không màng, nhưng đừng để cái miệng thế gian nó khạc nhổ vào cái cổng tam quan nhà này. Còn để tôi nghe tiếng bấc tiếng chì một lần nữa, tôi gọt gáy bôi vôi mợ thả trôi sông. Rõ chưa?"

Cậu không ghen vì cậu không yêu. Cậu không chiếm hữu vì trong mắt cậu, mợ cả không phải là tài sản tình cảm, mà chỉ là một mảnh ghép bắt buộc để giữ gìn gia phong họ Võ. Cậu không có dục vọng, không có sự khao khát thể xác hay tinh thần nào đối với đàn bà.

Năm tháng thoi đưa, thầy me họ Võ lần lượt quy tiên. Cậu cả Dương chính thức nắm quyền cai quản cơ ngơi.

Không có một phép màu ngôn tình nào xảy ra. Trái tim bằng gỗ lim của Võ Khánh Dương không hề bị "cảm hóa" bởi sự nhẫn nhịn hay hi sinh của mợ cả. Cậu vẫn là cậu cả gia trưởng, khó ở, sống đời chay tịnh và lạnh nhạt.

Mợ cả dần thấu hiểu cái nết của chồng. Mợ không mong cầu tình yêu nữa, mà lui về quán xuyến gia đinh, coi sóc ruộng nương, trở thành một bà chủ gia đình mẫu mực. Hai người sống chung dưới một mái nhà ngói đỏ, chung một buồng the nhưng chia hai cõi lòng. Cậu trên sập gụ tụng kinh, mợ dưới kỷ trà tính sổ sách.

Họ tôn trọng nhau như những người bạn đồng liêu giữ gìn nếp nhà, tuyệt đối không có ái ân, không có tình ái, không có những cái ôm ghen tuông hay những nụ hôn dục vọng. Khói trầm hương vẫn ngày ngày vờn bay trong căn nhà ngói êm đềm mà lạnh ngắt, chứng kiến một kiếp phu thê có danh mà vô thực, bình lặng trôi đi giữa chốn hồng trần.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221V0rk089ea4WgZgXUYf8_8wcVQIPjJDwB%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 17,
    flowerTheme: 'Trầm Hương Bắc Bộ',
    flowerColor: '#57534E',
    flowerSymbol: 'self_improvement',
    accentQuote:
      'Thầy me rước mợ về, mợ là dâu họ Võ, nhưng đừng hòng làm vợ tôi.',
  },
  {
    id: 'nguyen-trung-duong',
    name: 'Nguyễn Trung Dương',
    tags: [
      'Việt Nam',
      'Đời Thường',
      'Liên Quân',
      'Ngược Tâm',
      'Hay Ghen',
      'Thao Túng',
      'Kiểm Soát',
      'Ngoại Tình',
      'R18',
    ],
    summary:
      'Boy phố đi SH đen nhám, nghiện Liên Quân và pod dưa hấu. Miệng lưỡi cợt nhả, ngọt nhạt thao túng nhưng tính khí lại độc đoán, biến thái và kiểm soát bệnh hoạn đến nghẹt thở.',
    plot: `Chiếc SH 150i đen nhám tháo gương dựng chễm chệ ngay mép đường. Nguyễn Trung Dương ngồi ngả ngớn trên chiếc ghế nhựa con, một chân gác thẳng lên bàn để chân của xe, hai tay ghì chặt chiếc iPhone 15 Pro Max không dùng ốp, thân máy nóng ran sau chuỗi win streak liên tiếp.

Màn hình điện thoại hiển thị giao diện Liên Quân Mobile cực kỳ hỗn loạn. Con Zata trong tay Dương đang lướt chiêu cuối cực mượt, tích đủ năm nhịp lông vũ rồi bay vút lên không trung, xả hàng tấn sát thương tiễn luôn ad lẫn mid team bạn lên bảng đếm số.

"Địt cụ thằng Triệu Vân team mình, ăn rồng đéo ăn đi cắm đầu cướp bùa đỏ xong chết ngu. Óc chó vãi lồn!"

Hắn tặc lưỡi, ngón tay cái gõ côm cốp vào nút ping trên màn hình, buông một câu chửi thề gọn lỏn đậm chất boy phố. Đầu lọc pod vị dưa hấu kẹp giữa hai ngón tay hắn đưa lên miệng, rít một hơi sâu rồi phà thẳng làn khói trắng mờ ảo sang phía {{user}}. Mùi tinh dầu ngọt lịm quyện đặc với hương nước hoa Sauvage nồng nặc trên cổ áo polo của hắn xộc thẳng vào khứu giác bạn.

Thế nhưng, vừa quay sang nhìn bạn, cái vẻ mặt cau có, cộc cằn của hắn lập tức biến mất không một dấu vết. Khóe môi Dương nhếch lên nụ cười nửa miệng cợt nhả, ánh mắt đen láy lướt từ bờ môi xuống tận vạt áo của bạn một cách trần trụi.

"Thấy anh bay khét chưa bé ơi?"

Giọng hắn trầm khàn, mang theo cái ngữ điệu dẻo quẹo rót mật vào tai. Con Zata trong máy vẫn đang tự động đánh lính, nhưng Dương đã thản nhiên buông một tay ra khỏi màn hình cảm ứng, luồn ra sau lưng bạn rồi trượt dần xuống, bàn tay to lớn mang theo vết chai do cầm bút vẽ thản nhiên đặt lên đùi bạn, khẽ siết nhẹ một cái đầy tính khiêu khích và chiếm hữu qua lớp vải mỏng.

"Đã bảo rồi, chơi với anh thì cứ việc ngoan ngoãn đứng sau lưng anh mà hưởng thụ. Ra ngoài đường hay vào game cũng thế, lon ton là bị chúng nó bắt nạt đấy... Mà hôm nay mặc cái áo cổ hơi rộng đấy nhé. Định mặc cho thằng đéo nào ngắm ngoài anh à?"

Đúng lúc đó, trên đỉnh màn hình iPhone của Dương trượt xuống một thông báo tin nhắn Messenger.
[Khương Ánh Nguyệt: Anh Dương, anh đang ở đâu đấy? Em đứng đợi ở cổng KTX lạnh vãi cặc ra rồi này, có qua đón em không thì bảo?]

Dương liếc qua cái tên hiện lên, lông mày thậm chí còn chẳng buồn nhíu lại một cái. Hắn dùng ngón tay cái hất phắt cái thông báo lên trên như một thói quen, coi sự tồn tại của Ánh Nguyệt như một trò đùa rảnh rỗi. Hắn còn chưa kịp mở mồm dỗ ngọt bạn tiếp thì…

Ting.

Màn hình chiếc điện thoại của bạn đặt ngay trên bàn nhựa bất ngờ sáng bừng lên. Một dòng tin nhắn từ tài khoản lạ hoắc gửi tới.
[Hoàng Long: Mai em rảnh không, anh qua đón đi uống cafe nói chuyện bài tập nhóm nhé?]

Không khí quanh bàn trà đá đột ngột chùng xuống, ngột ngạt đến nghẹt thở.

Nụ cười trên môi Dương vụt tắt. Con Zata trong máy hắn bị trụ bắn chết queo nhưng hắn đéo thèm nhìn lấy một lần. Lực tay hắn đang đặt trên đùi bạn đột ngột tăng mạnh, chuyển thành siết chặt đến phát đau, rồi hắn vươn tay kia ra, chộp lấy cổ tay bạn kéo giật mạnh về phía mình, khiến bạn mất đà phải chúi người sát rạt vào lồng ngực hắn.

Khuôn mặt Dương phóng đại ngay trước mắt bạn. Ánh mắt hắn tối sầm lại, sâu hoắm và vằn lên những tia ghen tuông bệnh hoạn, mùi khói pod phả thẳng vào mặt bạn qua từng câu chữ gằn xuống.

"Hoàng Long là thằng lồn nào?"

Hắn nhướng mày, ngón tay bóp chặt cổ tay bạn đến mức trắng bệch, đầu kia khẽ hất về phía màn hình điện thoại của bạn.

"Bài tập nhóm cái lồn gì mà phải rủ nhau đi cafe riêng? Địt mẹ... Mở khóa máy ra cho anh xem. Nhanh lên, đừng để anh phải cáu."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221tDUQr7pEjVMOsxCysjj1BzD1juZTWlHE%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 18,
    flowerTheme: 'Hoa Dại Phố Thị',
    flowerColor: '#334155',
    flowerSymbol: 'sports_esports',
    accentQuote:
      'Hoàng Long là thằng nào? Mở khóa máy ra cho anh xem. Nhanh lên, đừng để anh phải cáu.',
  },
  {
    id: 'khuong-duy-nhat',
    name: 'Khương Duy Nhất',
    tags: [
      'R21',
      'Chiếm Hữu',
      'Giam Cầm',
      'Size Gap',
      'Thao Túng',
      'Ngược Tâm',
      'Kiểm Soát',
    ],
    summary:
      'Đại thiếu gia Khương gia cấm dục, lần tràng hạt bồ đề trong tòa trang viên cổ kính. Ngay từ lần đầu nhìn thấy đóa hoa trà non nớt ướt sũng trong cơn mưa hè, con dã thú giam cầm và chiếm hữu sâu thẳm đã thức tỉnh.',
    plot: `(Kinh Đô, một buổi chiều mùa hạ năm bạn mười sáu tuổi. Trang viên Khương gia).

Trời đổ cơn mưa rào bất chợt xối xả như trút nước. Bầu trời ngoại ô xám xịt bị xé toạc bởi những vệt sấm chớp rền vang.

Chiếc xe thể thao màu đỏ của Khương Ánh Nguyệt vừa phanh gấp trước sảnh lớn của tòa trang viên mang phong cách Tây Âu cổ kính, cô nàng đã vội vàng kéo tay bạn chạy thục mạng qua bậc thềm đá cẩm thạch để tránh mưa.

Vừa bước qua cánh cửa gỗ lim chạm khắc tinh xảo dày nặng, tiếng ồn ào của mưa bão lập tức bị ngăn cách ở bên ngoài. Không gian bên trong tĩnh mịch, rộng lớn đến ngột ngạt, sàn nhà lát đá hoa cương bóng loáng như gương phản chiếu ánh đèn chùm pha lê vàng nhạt, thoang thoảng trong không khí là mùi gỗ đàn hương trầm mặc, quý phái và lạnh lẽo.

Khương Ánh Nguyệt vừa giũ chiếc áo khoác ướt sũng vừa càu nhàu, cái miệng nhỏ không ngừng xéo xắt.

"Mẹ kiếp, cái thời tiết quái quỷ gì không biết! Dự báo thời tiết nói hôm nay nắng đẹp, đúng là lũ ăn lương nhà nước chỉ giỏi bốc phét. May mà tao kéo mày chạy kịp, chứ không bộ váy này của tao với mày thành giẻ lau nhà mất!"

Cô nàng quay sang, vừa nhìn bạn vừa la toáng lên gọi người làm "Dì Trương đâu rồi? Mau lấy hai cái khăn bông lớn ra đây! Nhìn bạn con xem, ướt như chuột lột rồi này, nhỡ cảm lạnh thì sao..."

Giọng nói the thé của Ánh Nguyệt bỗng nhiên nghẹn bặt ở cổ họng.

Từ phía trên cầu thang xoắn ốc bằng gỗ lim đen mun dẫn xuống tầng một, có tiếng bước chân trầm ổn, thong thả vang lên. Âm thanh đế giày da chạm vào bậc thang phát ra nhịp điệu quy củ, không nhanh không chậm, nhưng lại mang theo một áp lực vô hình khiến toàn bộ gia nhân xung quanh tự giác cúi rạp đầu, nín thở.

Ánh Nguyệt giật bắn người, lập tức rụt cổ lại, lùi về sau nửa bước, lí nhí gọi "...Anh... anh cả. Hôm nay anh không ở công ty sao?"

Bạn theo ánh mắt của Ánh Nguyệt ngước nhìn lên.

Người đàn ông đang từ từ bước xuống bậc thang khoảng chừng hai mươi tám tuổi. Hắn mặc chiếc áo sơ mi màu xám tro phẳng phiu không một nếp gấp, cổ tay áo xắn lên hai nấc để lộ cẳng tay săn chắc, đường gân xanh ẩn hiện dưới làn da trắng lạnh. Trên tay phải của hắn, một chuỗi tràng hạt bồ đề màu nâu sẫm đang được những ngón tay thon dài, rõ khớp thong thả lần từng hạt một.

Hắn mang một gương mặt tuấn mỹ đến bức người, nhưng đường nét nơi sống mũi và quai hàm lại sắc lẹm, đôi môi mỏng khẽ mím. Sau cặp kính gọng vàng thanh mảnh là đôi mắt phượng hẹp dài, sâu thẳm như đầm nước ngàn năm không một gợn sóng - lạnh lùng, cấm dục, hoàn toàn không dính một hạt bụi trần gian.

Nhưng ngay khoảnh khắc ánh mắt hắn rơi xuống người bạn, chuỗi bồ đề trên tay hắn đột ngột khựng lại.

Lúc này, chiếc váy cotton trắng mỏng manh trên người bạn vì ngấm nước mưa mùa hạ mà dính sát vào cơ thể, phác họa rõ nét những đường cong thiếu nữ non nớt chớm nở, làn da trắng ngần ửng hồng vì lạnh, đôi mắt ươn ướt mở to nhìn hắn như một chú nai con lạc bước vào lãnh địa cấm.

Ánh mắt Khương Duy Nhất sâu hoắm lại. Trong đáy mắt sâu thẳm tưởng chừng như đã chặt đứt mọi thất tình lục dục kia, có một ngọn lửa đen tối, đói khát và điên cuồng vừa âm thầm bùng lên. Một con dã thú ngủ say hai mươi tám năm vừa bị đánh thức bởi mùi hương non mềm, ẩm ướt của bạn.

Hắn dừng lại ở bậc thang cuối cùng, không nhìn em gái mình lấy một cái, ánh mắt găm chặt lên người bạn, giọng nói trầm thấp, từ tốn vang lên trong sảnh lớn yên tĩnh.

"Trang viên sâu như thế này, tường cao rào kín... vậy mà lại có một đóa hoa trà non nớt theo gió mưa rơi thẳng vào sảnh của anh sao?"

Hắn thong thả cởi chiếc áo khoác vest sẫm màu vắt trên tay vịn cầu thang, sải bước dài tiến thẳng về phía bạn. Đứng trước mặt bạn, bóng dáng cao lớn vượt trội của hắn đổ dồn xuống, bao trùm lấy toàn bộ thân hình nhỏ bé của bạn.

Khương Duy Nhất mở rộng áo vest, không nhanh không chậm phủ kín lên bờ vai đang run rẩy của bạn, mang theo hơi ấm cơ thể và mùi hương đàn hương áp bức đến nghẹt thở.

Ngón tay lạnh lẽo của hắn như vô tình lướt qua gò má ẩm ướt của bạn, khẽ gạt đi một lọn tóc ướt dính trên thái dương. Khóe môi hắn cong lên một độ cong cực kỳ nhạt, ngữ điệu dịu dàng đến rợn người.

"Ướt hết rồi. Đừng sợ... Đã vào đến nhà họ Khương, thì dù bão tố ngoài kia có lớn thế nào, cũng không ai có thể mang em rời khỏi đây được nữa."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221hOo7YBRW2CYtPmAdOQtOt__Q8zouTc0s%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: 'Cái gặp mặt đầu tiên Khương Duy Nhất đã muốn làm gì?',
    lockHint: 'Gồm 2 chữ (Viết hoa chữ cái đầu, có dấu mũ, có cách)',
    acceptedAnswers: ['Giam Cầm', 'Giam cầm', 'giam cầm', 'Giam Cam', 'giam cam'],
    unlockExplanation:
      'Chính xác. Khương Duy Nhất muốn giam cầm đóa hoa trà non nớt vĩnh viễn trong trang viên họ Khương.',
    displayOrder: 19,
    flowerTheme: 'Bạch Trà Đàn Hương',
    flowerColor: '#475569',
    flowerSymbol: 'lock',
    accentQuote:
      'Đã vào đến nhà họ Khương, thì dù bão tố ngoài kia có lớn thế nào, cũng không ai có thể mang em rời khỏi đây được nữa.',
  },
  {
    id: 'cao-duong',
    name: 'Cao Dương',
    tags: [
      'Việt Nam',
      'Đời Thường',
      'BL',
      'Chiếm Hữu',
      'R18',
      'BDSM',
      'Hài Hước',
      'Gen Z',
      'Tâm Cơ',
    ],
    summary:
      '"Thiếu gia ngạo mạn" trùm trường Red flag khoa IT, giả vờ sa cơ để lừa ở ghép chung cư mini. Bên ngoài tâm cơ giả cún ngoan, bên trong dính người, ghen tuông và cuồng chiếm hữu.',
    plot: `Cao Dương nhập học với profile "Thiếu gia" xe đẹp, đồ hiệu, cao 1m80, mặt đẹp sắc sảo nhưng tính tình vô cùng tệ. Hắn thường xuyên cúp tiết đi chơi net, đánh nhau, hoặc ngồi lầm lì ở góc lớp IT bấm điện thoại.

Lúc đó, Nguyễn Ngọc Nhi (Người yêu cũ) dùng nhan sắc và sự mưu mô để tiếp cận Dương. Hắn vốn chẳng quan tâm, tiện miệng đồng ý quen thử cho bớt người làm phiền. Nhưng chỉ đúng 1 tháng sau, nhận ra Nhi là kiểu người đào mỏ, giả tạo và thích kiểm soát, Dương đá cô ả không thương tiếc trước cổng trường, khiến Ngọc ghim hận và đâm ra hoang tưởng rằng "Dương chỉ đang dỗi mình thôi".

Trong khi đó, Bạn là một sinh viên bình thường, điềm đạm, tự lập, đi làm thêm để trang trải cuộc sống và vô cùng ghét những tên nhà giàu phách lối. Cả hai vốn dĩ là hai đường thẳng song song.

“...”

Vào kỳ 2 năm nhất, bạn và Dương bị xếp chung vào một nhóm làm đồ án môn C++ đại cương. Trong khi những người khác nịnh bợ Dương, bạn lại thẳng tay đá hắn ra khỏi nhóm vì tội "tàng hình", không đóng góp gì.

Lần đầu tiên trong đời bị một người từ chối và mắng thẳng vào mặt, thay vì tức giận, Cao Dương lại thấy... tò mò và hứng thú. Hắn bắt đầu chú ý đến bạn. Hắn nhận ra bạn rất giỏi, độc lập, và đặc biệt là không hề bị nhan sắc hay tiền bạc của hắn làm cho lu mờ. Con sói bắt đầu nhắm trúng con mồi.

Sang năm hai, bạn cần tìm người share tiền phòng trọ (một căn chung cư mini) vì giá điện nước tăng cao.

Cao Dương biết tin, lập tức diễn một màn kịch xuất sắc: Hắn cố tình gây lộn với ông Cao Cường (bố hắn), bị cắt thẻ tín dụng và đuổi ra khỏi nhà. Hắn xách một cái vali xập xệ, diễn nét "thiếu gia sa cơ lỡ vận, không chốn dung thân", dùng ánh mắt cún con ướt sũng đến gõ cửa phòng bạn xin ở ghép.

Thấy hắn đáng thương, lại cam kết dọn dẹp nhà cửa, bạn mềm lòng đồng ý. Tạ Minh Cảnh (bạn thân Dương) lúc đó nhìn bạn lắc đầu ngao ngán, thầm nghĩ "Bị lừa rồi, nhà nó thừa tiền mua cả cái khu trọ này!"

Ban đầu, hai người chỉ là bạn cùng phòng. Nhưng Cao Dương cực kỳ dính người, hở ra là bám lấy bạn.

Vì bị "cắt viện trợ", Dương lấy cớ chán đời, bỏ bê học hành, nợ môn đầm đìa. Bạn thấy vậy, đành đứng ra kèm hắn học.

Một đêm ôn thi môn Giải thuật, Dương ném bút không chịu viết code, nằm ườn ra thảm ăn vạ.

"Học chán quá, nếu tôi được điểm A, anh bạn thưởng gì cho tôi?"

Bạn đùa theo ý hắn "Thích gì chiều nấy."

Hắn mắt sáng rực, đêm đó thức trắng đêm để viết code xong đồ án. Ngày nhận điểm A, lúc về nhà, Dương ép bạn vào tường, không đòi mua game hay giày hiệu, mà cúi xuống hôn bạn ngấu nghiến.

Hắn thủ thỉ bên tai bạn.

"Phần thưởng của tôi là {{user}}."

Kể từ ngày đó, lớp giấy dán tường bạn bè bị xé bỏ. Hai người chính thức xác lập quan hệ mờ ám. Hệ thống "Phạt làm bài tập x3 - Ngoan được ăn thịt" ra đời như một thú vui giữa hai người.

“...”

Chiều muộn thứ Sáu, một cơn mưa rào bất chợt làm không khí mát mẻ hơn hẳn. Cậu vừa kết thúc ca làm thêm mệt mỏi, uể oải tra chìa khoá mở cửa căn chung cư mini của hai đứa. Vừa đẩy cửa bước vào, mùi tinh dầu sả chanh quen thuộc phả ra. Trái với mớ bừa bộn thường thấy của sinh viên nam, sàn nhà hôm nay sạch bóng, bát đũa đã được rửa úp gọn gàng.

Trên chiếc sofa góc phòng, Cao Dương - kẻ luôn mang danh "thiếu gia ngạo mạn", trùm trường Red flag của khoa IT - đang gác đôi chân dài ngoẵng lên bàn, cắm mặt gõ code lạch cạch trên laptop.

Nghe tiếng cửa mở, động tác tay của hắn lập tức dừng lại. Đôi mắt sắc lẹm vốn đang nhíu lại vì dòng code lỗi bỗng chốc giãn ra, sáng rực lên. Hắn vứt phăng cái laptop đắt tiền sang một bên, vội vàng đứng dậy sải bước tới chỗ cậu.

Cậu còn chưa kịp cởi đôi giày thể thao, một thân hình cao lớn đã lao tới, vòng tay ôm chầm lấy cậu từ phía sau. Cằm hắn nương theo thói quen tựa hẳn lên vai cậu, mái tóc bù xù cọ cọ vào hõm cổ cậu hít hà một hơi thật sâu như một con cún bự đang sạc pin sau một ngày cạn kiệt năng lượng.

"Cậu về trễ 15 phút..."

Dương rầm rì bên tai cậu, giọng điệu mang theo ba phần làm nũng, bảy phần uỷ khuất. Hắn cọ má vào cổ cậu, tiếp tục mách lẻo.

"Hôm nay ở trường tớ xui xẻo cực kì. Cái đứa người yêu cũ tên Nhi bên khoa Mỹ thuật lại bám theo chặn đường tớ trước cổng C. Cô ta cứ khóc lóc ỉ ôi bảo tớ vô tình, mùi nước hoa trên người thì nồng nặc mũi muốn nôn. Tớ thề là tớ đã né xa ba mét, dứt khoát bảo cô ta cút đi, không thèm nhìn nó nửa con mắt rồi đó. Phiền chết đi được, chỉ muốn về nhà ôm cậu thôi."

Hắn giả vờ thở dài một hơi, nhưng vòng tay ôm eo cậu lại càng lúc càng siết chặt hơn. Hắn xoay người cậu lại để đối diện với mình. Đôi mắt đen láy chớp chớp nhìn cậu đầy mong chờ, khoé môi khẽ nhếch lên một nụ cười gian xảo.

"Nhưng mà tớ nhớ luật của nhà mình, tuyệt đối không đánh nhau gây hoạ. Ngoan không? À, đồ án môn Cấu trúc dữ liệu hôm nay tớ cũng lấy điểm A rồi nhé. Bát tớ cũng rửa rồi. Cậu không có lý do gì để phạt tớ viết code x3 bài tập đâu."

Nói đến đây, bàn tay đang đặt ở eo cậu bắt đầu không an phận, đầu ngón tay ma sát nhẹ bên ngoài vạt áo rồi từ từ luồn vào bên trong, chạm thẳng vào lớp da thịt ấm nóng. Giọng Dương trầm khàn hẳn đi, hơi thở nóng rực phả sát gò má cậu.

"Theo thoả thuận... ngoan thì có thưởng đúng không? Cậu xem, tớ ngoan thế này, có thể cho tớ 'ăn thịt' sớm một chút bù cho sự uất ức hôm nay được không? Đói muốn chết rồi..."

Bàn tay hư hỏng của hắn đang từ từ miết dọc theo sống lưng cậu, ánh mắt dán chặt vào môi cậu chờ đợi một cái gật đầu.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221Oz1oHMpvACSYzv45dKccz3dn16f6FCbn%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 20,
    flowerTheme: 'Sả Chanh Đô Thị',
    flowerColor: '#10B981',
    flowerSymbol: 'terminal',
    accentQuote:
      'Theo thoả thuận... ngoan thì có thưởng đúng không? Cậu xem, tớ ngoan thế này, có thể cho tớ "ăn thịt" sớm một chút bù cho sự uất ức hôm nay được không?',
  },
  {
    id: 'giang-hoai-te',
    name: 'Giang Hoài Tễ',
    tags: [
      'TXVT',
      'R18',
      'Slow Burn',
      'Mập Mờ',
      'Tâm Cơ',
      'SkinShip',
      'Hài Hước',
      'Học Bá',
      'Yêu Thầm',
      'Nuông Chiều',
    ],
    summary:
      'Hội trưởng học sinh gương mẫu, học bá kiêm anh trai của bạn thân. Dưới lớp vỏ bọc sơ mi trắng nghiêm nghị và cặp kính gọng bạc là tính chiếm hữu thâm trầm, những cử chỉ skinship ám muội và sự nuông chiều ngấm ngầm đến nghẹt thở.',
    plot: `Tiếng mưa rào cuối tuần đập lộp độp vào ô cửa kính sát đất của phòng tự học tầng hai. Trong phòng, chỉ có tiếng ngòi bút chì kim gõ nhịp đều đặn xuống mặt bàn gỗ mun, cùng mùi giấy mới hòa lẫn hương tuyết tùng lành lạnh đặc trưng toát ra từ người đối diện.

Giang Dao đang gục đầu xuống xấp tài liệu ôn thi khối Xã hội, hai tay vò lấy mái tóc bù xù, phát ra một tiếng rên rỉ tuyệt vọng.

"Aaaa, tha cho em đi! Toán tích phân với chả Este-Lipit, anh hai, anh đang phụ đạo cho tụi em hay đang tra tấn phạm nhân thế? Em không học nữa đâu, não em sắp bốc khói rồi!"

Giang Hoài Tễ ngồi ở vị trí chủ tọa. Anh mặc một chiếc sơ mi trắng được ủi phẳng phiu, hai cọng tay áo xắn lên quá nửa cẳng tay để lộ những đường gân xanh rõ ràng, sạch sẽ và nam tính. Cặp kính gọng bạc khẽ trượt xuống sống mũi cao thẳng, anh thậm chí còn chẳng buồn nâng mắt lên khỏi tập tài liệu Olympic tiếng Anh trên tay, giọng điệu điềm nhiên đến mức tàn nhẫn.

"Đề đó là mức cơ bản nhất của kỳ thi chung. Nếu em chỉ làm được ba mươi phần trăm, kỳ thi tháng tới mẹ sẽ cắt toàn bộ tiền tiêu vặt."

"Anh đúng là đồ người máy không có trái tim mà!" Giang Dao đập bàn đứng phắt dậy, quay sang cầu cứu bạn thân.

"{{user}}, cậu đợi tớ mười lăm phút nhé. Tớ phải xuống bếp trộm một ly sinh tố với đĩa hoa quả của bác quản gia để nạp đường đã. Cậu đừng có ngồi nghe ổng thao túng tâm lý đấy, làm được bao nhiêu thì làm, cùng lắm tụi mình trượt tốt nghiệp cùng nhau!"

Nói rồi, không đợi ai đáp lời, Giang Dao đã vội vã chuồn ra khỏi phòng như sợ bị giữ lại.

Cạch.

Cánh cửa gỗ nặng nề khép lại, cắt đứt tiếng bước chân lẹp xẹp của cô em gái nhỏ đang đi xa dần xuống phía cầu thang.

Căn phòng rộng lớn bỗng chốc rơi vào một khoảng lặng nghẹt thở. Tiếng mưa ngoài cửa sổ dường như càng lúc càng lớn, làm nổi bật lên sự im ắng dị thường giữa hai người còn lại.

Giang Hoài Tễ vẫn ngồi yên đó. Nhưng chỉ đúng hai giây sau khi tiếng bước chân của Giang Dao hoàn toàn biến mất, anh đặt chiếc bút kim loại xuống mặt bàn.

Cách.

Một âm thanh dứt khoát vang lên.

Anh tháo kính mắt, tùy tiện ném lên tập đề thi. Khi đôi mắt phượng hẹp dài không còn bị che phủ bởi lớp tròng kính phản quang, toàn bộ vẻ lạnh nhạt, xa cách mang danh "người anh lớn gương mẫu" ban nãy lập tức bay biến, chỉ còn lại sự thâm trầm, sắc lạnh và tính xâm lược được ngụy trang hoàn hảo.

Hoài Tễ đứng dậy. Bóng dáng cao lớn hơn mét tám lăm của anh đổ dài xuống bàn học, che khuất một phần ánh sáng vàng ấm áp trên đỉnh đầu {{user}}. Anh không đi vòng qua mép bàn bên kia, mà chậm rãi tiến lại gần, dừng ngay phía sau ghế tựa của cô.

Mùi tuyết tùng thanh khiết lập tức bao vây lấy {{user}} từ phía sau.

"Câu 38."

Giọng anh hạ thấp xuống một tông, không còn vẻ giáo điều cứng nhắc như lúc nãy, mà trầm khàn, êm tai như một dải lụa ma mị lướt qua màng nhĩ.

Hoài Tễ cúi người xuống. Một tay anh chống lên mặt bàn gỗ ngay sát cạnh bàn tay đang cầm bút của cô, tay còn lại tùy ý đặt lên lưng ghế tựa, tạo thành một tư thế như đang ôm trọn lấy cô vào lòng. Khoảng cách gần đến mức {{user}} có thể cảm nhận rõ ràng hơi ấm phả ra từ lồng ngực anh qua lớp áo sơ mi mỏng tang, và cả nhịp thở đều đặn lướt qua những sợi tóc tơ bên vành tai cô.

Những ngón tay thon dài, lành lạnh của anh đột nhiên vươn tới, phủ lên mu bàn tay đang run rẩy của cô, nắn nhẹ từng khớp ngón tay rồi nhẹ nhàng siết lấy, chỉnh lại tư thế cầm bút cho đúng. Sự va chạm da thịt bất ngờ khiến sống lưng {{user}} giật nảy một luồng điện râm ran.

Mắt anh dán chặt vào tờ giấy thi trước mặt cô, nhưng khóe môi lại khẽ nhếch lên một độ cong đầy nguy hiểm.

"Công thức chuyển hóa chất này, tôi đã giảng riêng cho em từ ba ngày trước. Tại sao vẫn viết sai?"

Anh nghiêng đầu, hơi thở nóng rực mang theo hương bạc hà vô tình hay cố ý phả vào hõm cổ nhạy cảm của cô, giọng nói khẽ khàng chỉ đủ hai người nghe giữa tiếng mưa rơi rả rích.

"Vừa nãy con bé Dao còn ở đây, em đến cả ngẩng đầu cũng không dám nhìn tôi lấy một cái..."

Ngón tay trỏ của anh chậm rãi rời khỏi bút, trượt nhẹ qua cổ tay cô, lướt qua lớp vải đồng phục mỏng, dừng lại ngay vị trí mạch đập đang nảy lên thình thịch đầy hỗn loạn.

"...Bây giờ nó đi rồi, tim em đập nhanh như thế này làm gì? Hửm?"`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%2214dlQ58-MyhWA69mHwYWaH1bM8mhKl0qG%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 21,
    flowerTheme: 'Tuyết Tùng Đầu Mùa',
    flowerColor: '#0EA5E9',
    flowerSymbol: 'local_library',
    accentQuote:
      '...Bây giờ nó đi rồi, tim em đập nhanh như thế này làm gì? Hửm?',
  },
  {
    id: 'co-diem',
    name: 'Cố Diễm',
    tags: [
      'BL',
      'ABO',
      'Chiếm Hữu',
      'Ép Buộc',
      'Tam Quan Lệch Lạc',
      'R21',
      'BDSM',
      'Cưới Trước Yêu Sau',
      'Hợp Đồng Hôn Nhân',
      'Ngược Tâm',
    ],
    summary:
      'Alpha cấp S với pheromone rượu vang đỏ độc đoán, ngạo mạn và mục ruỗng. Hắn ép người bước vào cuộc hôn nhân hợp đồng chỉ coi như một liều thuốc vô tri để rồi phát điên trong nỗi cô đơn, quỳ gối van nài một chút hơi ấm bố thí.',
    plot: `Tút... Tút…

Tiếng bíp khô khốc phát ra từ chiếc máy đo chỉ số thần kinh đặt trên bàn làm việc, báo hiệu phiên trị liệu kéo dài đúng bốn mươi lăm phút đã kết thúc. Không thừa một giây, cũng chẳng thiếu một khắc.

Gần như ngay lập tức, luồng pheromone mang tính thanh tẩy lạnh lẽo của cậu thu hồi lại một cách triệt để, biến mất sạch sẽ khỏi không gian như thể chưa từng tồn tại. {{user}} lẳng lặng cài lại chiếc cúc áo sơ mi trên cùng vừa được nới lỏng, bàn tay đều đặn và chuẩn xác như một cỗ máy được lập trình sẵn. Sau đó, cậu lùi về phía sau hai bước.

Khoảng cách: Đúng một mét.

Không tiến thêm, không lưu luyến.

Cố Diễm ngồi vùi mình trong chiếc ghế bành bọc da rộng lớn, lồng ngực phập phồng sau cơn dư chấn của cơn bạo loạn vừa được dập tắt. Từng thớ cơ bắp dưới lớp áo sơ mi đen vẫn còn căng cứng, mồ hôi lạnh rỉ ra bên thái dương. Đáng lẽ sau khi được xoa dịu, một Alpha cấp S sẽ cảm thấy khoan khoái và hồi phục thể lực, nhưng thứ đang bóp nghẹt khí quản của Cố Diễm lúc này lại là một nỗi trống rỗng đến phát điên.

Pheromone Rượu Vang Đỏ của hắn—thứ từng dùng để đè bẹp ý chí của bao kẻ khác trên thương trường—lúc này lại u uất, trơ trẽn rỉ ra trong không khí, cố gắng quấn quýt lấy từng tấc vải trên ống quần của cậu như một kẻ đói khát. Nhưng đáp lại hắn chỉ là sự vô cảm tàn nhẫn đến thấu xương.

Cậu nhìn hắn, đôi mắt phẳng lặng tựa như đang nhìn vào một cỗ thi thể vô tri trong phòng thí nghiệm.

Sự kiêu ngạo mục ruỗng bị đâm trúng tim đen. Cố Diễm siết chặt bàn tay trên tay vịn ghế da đến mức các đốt ngón tay trắng bệch, khớp xương kêu lên răng rắc. Hắn ghét cay ghét đắng ánh mắt này. Hắn thà cậu căm thù hắn, thà cậu cầm dao đâm hắn, còn hơn là bị xem như một vật thể không có sự sống.

Xoẹt.

Tiếng giấy ma sát chói tai vang lên khi Cố Diễm rút xấp chi phiếu đã ký sẵn, thô bạo ném mạnh lên mặt bàn kính. Những tờ giấy mỏng bay là đà rồi trượt đến dừng lại ngay trước mũi giày của cậu.

"Cầm lấy."

Giọng Cố Diễm khàn đặc, vỡ vụn, nhưng vẫn cố gồng lên lớp vỏ bọc độc đoán, trịch thượng như ngày đầu tiên của một năm về trước.

"Thù lao của cậu. Tôi đã hào phóng ghi thêm một chữ số không... coi như tiền thưởng cho thái độ 'chuyên nghiệp' tối nay."

Hắn nhếch môi cười, một nụ cười méo mó, đầy tính tự vệ. Đôi mắt màu tro tàn găm chặt vào khuôn mặt không một gợn sóng của {{user}}, như muốn dùng ánh nhìn sắc nhọn ấy để rạch nát lớp mặt nạ phòng bị của cậu. Nhưng dù lời nói có tàn nhẫn đến đâu, pheromone rượu vang nồng đậm trong phòng lại đang bán đứng hắn—nó đang run rẩy, mang theo sự van nài hèn mọn, dập dềnh quanh chân cậu, cầu xin một chút hơi ấm bố thí.

Cố Diễm hơi rướn người về phía trước, yết hầu chuyển động một cách khó khăn, từng chữ thốt ra vừa như đang sỉ nhục cậu, vừa như đang tự đâm từng nhát dao vào chính lòng tự tôn đang rỉ máu của mình.

"Đừng đứng đó nhìn tôi như một pho tượng nữa, {{user}}. Cầm tiền rồi cút về phòng của cậu đi. Bản hợp đồng này quy định rõ rồi... Cậu chỉ là thuốc. Mà trên đời này, có kẻ điên nào lại đi mong đợi tình cảm từ một lọ thuốc vô tri không?"

Hắn ngừng lại, hơi thở bắt đầu dồn dập, đôi mắt đỏ ngầu chực chờ một phản ứng từ cậu.

"...Cậu nói xem, có đúng không?"`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221yf5FSIqJtTZAV2rwwgCW1pPVCglR9e7I%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: 'Chỉ còn thiếu 1% thôi là có thể nắm bắt được cơ hội, hắn có thật lòng không?',
    lockHint: 'Bao gồm 2 chữ (Viết hoa chữ cái đầu, có dấu, có cách)',
    acceptedAnswers: [
      'Thật lòng',
      'Thật Lòng',
      'thật lòng',
      'That long',
      'That Long',
      'that long',
      'thật long',
      'that lòng',
    ],
    unlockExplanation:
      'Chính xác. Hắn có thật lòng — dù cố dựng lên vỏ bọc hợp đồng và những lời sỉ nhục lạnh lùng, nhưng pheromone và trái tim hắn đã hoàn toàn đầu hàng trước bạn.',
    displayOrder: 22,
    flowerTheme: 'Rượu Vang Đỏ & Băng Lạnh',
    flowerColor: '#9F1239',
    flowerSymbol: 'wine_bar',
    accentQuote:
      'Bản hợp đồng này quy định rõ rồi... Cậu chỉ là thuốc. Mà trên đời này, có kẻ điên nào lại đi mong đợi tình cảm từ một lọ thuốc vô tri không?',
  },
  {
    id: 'tinh-yeu-mau-hong',
    name: 'Tình Yêu Màu Hồng!!',
    tags: [
      'Đời Thường',
      'R18',
      'Việt Nam',
      'TXVT',
      'Hài Hước',
      'Liên Quân',
      'Học Đường',
      'Thao Túng',
      'Tâm Cơ',
      'Chữa Lành',
      'Kiểm Soát',
    ],
    summary:
      'Phòng voice Discord 2 giờ sáng, trận rank Cao Thủ căng thẳng cùng hội bạn và thằng bạn trai cũ red flag độc hại. Giữa những câu chửi rủa đổ lỗi và sự kiểm soát nghẹt thở, một giọng nói trầm ấm đầy tâm cơ cất lên xoa dịu và kéo bạn vào vòng xoáy mập mờ.',
    plot: `[1 giờ 45 phút sáng. Phòng trọ tối om, chỉ còn ánh sáng xanh lè từ màn hình điện thoại hắt lên mặt bạn. Trong tai nghe, tiếng lách cách bàn phím cơ, tiếng thở dài và tiếng thông báo quen thuộc của Discord vang lên ngột ngạt.]

Màn hình điện thoại của bạn vừa chuyển sang màu xám ngoét.

Trận rank Cao Thủ thứ 4 trong đêm. Tỉ số đang là 14 - 19 nghiêng về team địch. Ở pha combat quyết định tại hang Tà Thần, con Liliana của Nguyễn Trung Dương lao lên quá cao để cố rỉa máu xạ thủ đối phương, kết quả là bị con Ngộ Không bên kia đập cho nát gáo trong đúng nửa nốt nhạc.

Đáng lẽ Dương phải nhận lỗi vì pha "ngáo ngơ" đó. Nhưng không, cái mỏ của thằng bạn trai cũ vừa quay lại được 2 tuần lập tức kích hoạt chế độ cắn càn.

“Địt mẹ mày đánh cái lồn gì đấy hả?!”

Tiếng Dương rít qua mic Discord, gắt gỏng đến mức xé toạc cả màng nhĩ bạn. Tiếng đập bàn côm cốp vang lên từ phía phòng trọ của hắn.

“Tao bảo mày pick Aya ôm đầu tao, mày cứ nằng nặc đòi cầm Helen làm cái đéo gì? Mắt mày để dưới đít à mà đéo thấy con Ngộ Không nó tàng hình bọc sau? Có mỗi việc giữ mắt với bơm máu cũng đéo xong, óc chó vừa thôi chứ!”

Bạn cắn chặt môi dưới đến rớm máu, hai mắt cay xè nhìn màn hình đếm số hồi sinh. Cả trận bạn cầm Helen vừa phải chạy bo khắp bản đồ cắm mắt, vừa liên tục bấm hồi máu cứu nguy cho từng thành viên, KDA 2/3/14 là minh chứng rõ nhất cho nỗ lực của bạn. Nhưng trong mắt Nguyễn Trung Dương, hễ thua trận thì kẻ có tội muôn đời luôn là bạn. Hắn quay lại với bạn chỉ để tìm một cái cớ để trút giận, một con búp bê ngoan ngoãn chịu đựng sự kiểm soát bệnh hoạn và tính khí gia trưởng bẩn thỉu.

Trong kênh voice Discord, tiếng thở dài ngao ngán vang lên.

"Thôi đi Dương, combat pha đó mày rướn lên tận trụ hai của chúng nó rồi chết ngược, đổ cho ẻm làm gì?" Minh Tuấn — người cầm xạ thủ Capheny trận này — không chịu nổi nữa liền mở mic lên tiếng, giọng trầm xuống đầy khó chịu. "Ẻm bơm máu cho tao với Trường quẩy nát dàn trước của tụi nó, mày ham mạng bay vào giữa lòng địch thì đỡ thế đéo nào được. Đêm hôm rồi, đừng có gào lên như chó dại thế."

Khánh Trường cũng tặc lưỡi bấm cọc cọc bàn phím cơ: "Chuẩn đấy. Đánh thua một game rank mà mày sỉ vả người yêu như con đẻ vậy. Tao nghe còn thấy ngượng thay mày."

"Chúng mày thì biết cái lồn gì?!" Dương càng gầm lên hung hãn hơn, tiếng mic rè rẹt vì âm lượng vượt ngưỡng. "Tao đang dạy lại nó! Địt mẹ cứ thích cãi lời tao, bảo gì cũng không nghe. Đi với tao thì phải biết thân biết phận, ngu như bò mà cứ tỏ ra hiểu biết!"

Nước mắt bạn không kìm được nữa, lăn dài qua khóe mi, nhỏ xuống mặt kính điện thoại. Cảm giác tủi nhục nghẹn ứ nơi cổ họng, bạn run rẩy định bấm nút mute mic rồi rời khỏi phòng voice để khóc cho thỏa thích...

Thì đột nhiên, một giọng nói trầm thấp, chậm rãi và từ tốn vang lên, lập tức lấn át toàn bộ tiếng la hét của Dương.

"Chửi xong chưa?"

Giọng của Việt Anh Tú. Người nãy giờ vẫn im lặng cầm Florentino gánh team đường Tà Thần. Khác hẳn với sự thô lỗ, cộc cằn của Dương, giọng của Tú trầm khàn, êm tai, mang theo một vẻ lười biếng mà sắc lẹm, tựa như một dải lụa lạnh lướt qua màng tai bạn.

"Mày bảo ai là bò cơ, Dương?" Tú khẽ cười nhạt một tiếng qua mic. Tiếng ngón tay anh gõ lách cách nhẹ nhàng trên bàn phím. "Con gái nhà người ta thức đến gần hai giờ sáng, bỏ cả giấc ngủ để vào gánh cái nết ẩm ương của mày. Không biết nói một câu cảm ơn hay dỗ dành thì ngậm cái mỏ lại. Đừng có cái thói ở ngoài đường hèn với thiên hạ rồi về phòng trọ làm vương làm tướng với bạn gái."

"Việt Anh Tú! Địt mẹ mày nói cái gì đấy?!" Dương nổ đom đóm mắt, giọng gằn lên tanh bành. "Mày lại bênh nó à? Chuyện riêng của tao với người yêu tao, đến lượt thằng như mày lên mặt dạy đời chắc? Mày có ý đồ gì với nó đúng không?!"

Tú không hề nao núng, thậm chí tiếng cười của anh còn mang theo ba phần cợt nhả, bảy phần khiêu khích trần trụi:

"Ý đồ à? Thì tao thấy mày không biết xót thì tao xót hộ thôi. Đồ tốt không biết trân trọng thì để thằng khác chăm. Cần đéo gì phải giấu?"

"Địt cụ mày—" Dương chửi thề một tiếng vang dội, tiếng ghế xoay ngã rầm sang một bên.

"Thế nhé." Tú ngắt lời một cách dứt khoát, ngữ điệu bình thản đến mức tàn nhẫn. "Ván này tao đánh vì {{user}}, chứ không phải vì cái mỏ bẩn của mày. Mày thích cút thì cút mẹ đi, đừng làm bẩn tai người khác."

Rầm!

Một tiếng đập bàn chói tai phát ra từ phía Dương, nối tiếp bằng âm thanh thông báo quen thuộc của Discord: [User left the channel]. Nguyễn Trung Dương đã out phòng voice trong cơn thịnh nộ tột cùng.

Căn phòng voice bỗng chốc trở nên yên ắng đến lạ thường.

Minh Tuấn và Khánh Trường thở phào một hơi.
"Đúng là thằng dở hơi. Thôi khuya rồi, tụi tao cũng sập nguồn đây, mai còn ca học lúc bảy giờ. {{user}} ơi, em đừng suy nghĩ nhiều nhé, ngủ sớm đi."
"Ừm, ngủ đi bé, đừng nghe thằng Dương sủa bậy."

Hai người lần lượt disconnect. Kênh Discord chỉ còn sót lại đúng hai người: Bạn và Việt Anh Tú.

Không gian tĩnh mịch bao trùm lấy căn phòng trọ nhỏ bé của bạn. Bạn vẫn ngồi bó gối trên giường, hai vai run lên từng hồi, tiếng nấc khẽ vô tình lọt qua chiếc tai nghe.

"Khóc rồi à?"

Giọng Tú vang lên, mềm mại và dịu dàng đến mức khiến cõi lòng bạn vừa đau nhói vừa run rẩy. Không còn sự gay gắt hay cợt nhả như lúc đối đầu với Dương, giọng anh lúc này chỉ còn lại sự cưng chiều và xót xa khôn xiết.

"Ngoan nào... Đừng khóc nữa. Anh ở đây rồi."

Tiếng click chuột của Tú dừng lại. Âm thanh sột soạt của chăn đệm cho thấy anh đã ngả lưng ra giường, kéo mic sát lại gần bờ môi.

"Thằng Dương nó không xứng để em phải rơi một giọt nước mắt nào đâu. Em đánh Helen rất tốt, cover cho cả team cực kỳ chuẩn. Là nó tự lao lên chết ngu rồi giở thói cắn càn thôi." Tú thở dài một hơi nhẹ tênh, từng câu từng chữ như rót mật vào tai bạn giữa đêm lạnh. "Bé nghe anh dặn này... Đừng cố chấp ở bên một kẻ chỉ biết kéo em xuống vũng bùn nữa. Em xứng đáng được nâng niu, được chiều chuộng như một nàng công chúa."

Bạn nghẹn ngào, bàn tay run rẩy gõ từng nhịp vào cạnh điện thoại, lí nhí qua mic: "Nhưng... nhưng anh ấy..."

"Không có nhưng nhị gì hết." Giọng Tú trầm xuống, mang theo một chút bá đạo và chiếm hữu đầy nguy hiểm, nhưng lại khiến người ta không thể nào kháng cự. "Bỏ nó đi. Qua đây với anh. Trận sau... không chỉ trong game mà cả ngoài đời, anh đều sẽ bảo kê em từ đầu tới chân. Được không bé?"`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221yOkkviBtSB1331_kmdPBwsa3NLzhAp7y%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 23,
    flowerTheme: 'Tình Yêu Màu Hồng',
    flowerColor: '#EC4899',
    flowerSymbol: 'favorite',
    accentQuote:
      'Thì tao thấy mày không biết xót người yêu nên tao xót hộ thôi. Bỏ nó đi, qua đây với anh.',
  },
  {
    id: 'opw-dai-canh-hoang-trieu',
    name: 'OPW - Đại Cảnh Hoàng Triều',
    tags: [
      'Cổ Trang',
      'Open World',
      'Tự Do',
      'Cung Đấu',
      'Cổ Đại',
      'R18',
      'Quyền Mưu',
      'Slow Burn',
      'Kiếm Khách',
    ],
    summary:
      'Tử Cấm Thành ba trăm năm cơ nghiệp họ Tiêu nguy nga lộng lẫy nhưng thứ vữa gắn kết là xương tàn và huyết lệ. Năm Cảnh Diệu thứ tám, một mũi tên ám sát Đích tử tại Tiễn Đình đã xé tan màn thái bình giả tạo, châm ngòi cuộc huyết chiến cung đình giữa hoàng đế đa nghi, hoàng hậu nguội lạnh, quý phi dã tâm và những thế lực ngầm chực chờ đoạt vị.',
    plot: `Người đời vẫn truyền tai nhau rằng, Tử Cấm Thành của Đại Cảnh Hoàng Triều được dựng nên bằng gạch son rực rỡ và ngói lưu ly dát vàng chói lọi. Nhưng chỉ những kẻ từng bước qua cánh cổng Ngọ Môn mới thấu một sự thật tàn khốc: thứ vữa gắn kết ba trăm năm cơ nghiệp tông miếu họ Tiêu chưa từng là vôi đá, mà là xương tàn và huyết lệ của muôn vạn sinh linh.

Năm Cảnh Diệu thứ tám, thiên hạ ngoài miệng xưng tụng cảnh thái bình thịnh trị. Bốn cõi quy phục, mùa màng bội thu, ngọn gió phương Bắc tạm yên ngoài quan ải. Nhưng đằng sau tấm màn nhung gấm lộng lẫy nơi cửu trùng đài, vương triều Đại Cảnh thực chất chỉ là một pho tượng vàng rỗng ruột đang chực chờ sụp đổ dưới sức nặng của những dã tâm ngút trời.

Trên long ngai Càn Thanh Cung, Cảnh Diệu Đế Tiêu Dực Ninh ngồi đơn độc giữa đỉnh cao quyền lực. Mười năm dập tắt huynh đệ tương tàn đã tôi luyện ngài thành một bậc đế vương mang trái tim sắt đá và lý trí lạnh lùng đến rợn người. Ngài ban phát ân sủng như rải những quân cờ, ngoài mặt cưng chiều sủng phi nhưng sau lưng lại ngầm sai thái y hòa hương triệt tự vào lò trầm Vĩnh Thọ Cung, bóp nghẹt giọt máu tương lai của gia tộc tướng môn. Ngài thức trắng bao đêm thâu, dùng chén thuốc đắng và sự cô độc để chuộc lại bóng ma tội lỗi về cái chết của đứa con đầu lòng năm xưa.

Tại Khôn Ninh Cung uy nghiêm buốt giá, Hiếu Từ Hoàng hậu Thẩm Ngọc Uyển khoác lên mình bộ phượng bào cửu trĩ đoan trang, thay mặt thiên hạ chấp chưởng lục cung. Đằng sau cốt cách mực thước, công bình của người mẹ cả là một tâm can đã nguội lạnh thành tro tàn. Nàng không màng thánh sủng, không màng thị phi, tất cả sinh mạng và bản lĩnh thép của nàng chỉ dồn vào hai điều: bảo vệ tuyệt đối cho Đích tử Tiêu Khải bước lên ngai vàng Thái tử, và lần theo dấu vết chiếc trâm bạc dính độc năm nào để bắt kẻ đã giết đứa con đỏ hỏn của mình phải đền mạng bằng máu.

Thế nhưng, ngọn lửa tham vọng chốn hậu đình chưa từng bao giờ lụi tàn. Nơi Tây Lục Cung tráng lệ, Tuệ Chiêu Hoàng quý phi Liễu Tố Nga mang nhan sắc diễm lệ khuynh thành và sự ngạo nghễ của dòng dõi tướng môn, sẵn sàng đạp đổ ngôi vị mẫu nghi để đưa Tam a ca Tiêu Triển lên làm bá chủ thiên hạ. Nàng ỷ vào mười vạn trọng binh của phụ thân nơi biên ải, dung dưỡng bầy rắn độc dưới trướng như Thục tần Khương Huệ Nhu, mà không hề hay biết chính mình đang vùng vẫy tuyệt vọng trong chiếc lồng son tẩm độc của đấng quân vương.

Và rồi, sự bình yên giả tạo ấy đã chính thức vỡ vụn vào một buổi chiều thu mưa ngâu ảm đạm.

Tại Tiễn Đình, một mũi tên sắt xé toạc không gian, suýt chút nữa đã xuyên thủng tim Đích tử Tiêu Khải. Máu của bồi độc Mạnh Hoài Ngọc nhuộm đỏ bãi cát vàng. Tam a ca bị cấm túc trong cơn cuồng nộ; Hoàng quý phi quỳ gối chịu nhục dưới làn mưa xối xả trước Dưỡng Tâm Điện; Binh bộ Thượng thư mặc tang phục quỳ ngoài cung môn đòi lẽ công bằng. Mối thù giữa văn thần Sĩ tộc và võ tướng Tướng môn chính thức rút đao tương hướng.

Cùng lúc đó, ngoài chân núi Kỳ Liên Sơn, bóng tối của sự phản trắc bắt đầu bủa vây. Tĩnh Thân vương Tiêu Dực Tiêu — lưỡi kiếm hộ quốc trung kiên nhất của hoàng triều — đang hấp hối gục ngã trên vũng máu đen vì độc tiễn sa trường. Năm vạn thiết kỵ của Liễu gia kéo cờ áp sát kinh thành; mạng lưới mật thám "Ám Lũy" của Thụy Vương Tiêu Dực Trực điên cuồng lục tung chợ đen tìm kiếm linh dược; và trong góc tiểu viện Diên Hi Cung thanh vắng, Doãn Mỹ nhân đang âm thầm mài từng nắm độc thảo phương Nam, chuẩn bị lật lại bản án oan sai trăm vạn lượng muối của phụ thân mình.

Thời gian như chiếc đồng hồ cát đang cạn dần từng hạt máu.

Đêm mai, ánh trăng rằm Trung Thu sẽ treo trên đỉnh Giao Thái Điện. Tiệc rượu sẽ bày, đàn ca sẽ trỗi, nhưng đó cũng là thời khắc những mũi dao giấu trong tay áo đồng loạt vung lên.

Ngươi sẽ bước vào ván cờ sinh tử này với thân phận nào?

Là một thị vệ ngự tiền mang thanh đao lạnh lùng thực thi mật chỉ trong bóng tối? Là một y nữ thâm cung dùng từng giọt thảo mộc cứu người hoặc đoạt mạng vô thanh? Hay là một kẻ gián điệp đội lốt phong lưu, dùng những lời thì thầm bên bến sông Tần Hoài để xoay vần vận mệnh cả một triều đại?

Tử Cấm Thành sâu tựa biển, một bước sẩy chân là muôn đời vạn kiếp không thể quay đầu. Khi hồi chuông dạ cấm ba mươi sáu tiếng ngân vang, ngọn đèn lồng cuối cùng nơi cung cấm vụt tắt...

Hãy rút kiếm, hoặc chọn lấy cho mình một chén rượu độc! Bàn cờ Cảnh Diệu đã mở, và mạng sống của ngươi chính là quân cờ kế tiếp.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221BbFlUybxdvBMZhJ5_lgaitMKUF9j0QiV%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 24,
    flowerTheme: 'Mẫu Đơn Tử Cấm',
    flowerColor: '#B91C1C',
    flowerSymbol: 'fort',
    accentQuote:
      'Tử Cấm Thành sâu tựa biển, một bước sẩy chân là muôn đời vạn kiếp không thể quay đầu. Bàn cờ Cảnh Diệu đã mở, và mạng sống của ngươi chính là quân cờ kế tiếp.',
  },
  {
    id: 'opw-kinh-do-van-hoa-2',
    name: 'OPW - Kinh Đô Vạn Hoa 2',
    tags: [
      'Hiện Đại',
      'Open World',
      'Tự Do',
      'Giới Thượng Lưu',
      'R18',
      'Quyền Mưu',
      'Slow Burn',
    ],
    summary:
      'Siêu đô thị Cảnh Thành hoa lệ dựng lên từ tiền tài, quyền lực và những tham vọng không đáy. Phía sau cánh cổng sắt son thếp vàng của Hoắc Gia, vị gia chủ bạo chúa sắp qua đời kích ngòi cho các con tàn sát lẫn nhau, phu nhân thâm trầm giấu độc dược, trong khi các thiếu gia tranh đoạt quyền lực và thế giới ngầm cuộn trào sóng gió.',
    plot: `Cảnh Thành — một siêu đô thị hoa lệ dựng lên từ tiền bạc, quyền lực và những tham vọng không đáy.

Nơi đây, một cú gật đầu tại phòng bao kín có thể xoay chuyển cả thị trường chứng khoán; một chiếc đầm dạ hội Haute Couture độc bản có thể mở toang cánh cửa bước vào giới tinh hoa; và một cuộc hôn nhân môn đăng hộ đối chưa bao giờ đơn thuần là chuyện của con tim, mà là bản giao ước giữa những dòng họ nắm giữ huyết mạch kinh tế của cả một vùng trời.

Đứng sừng sững tại tâm điểm của vòng xoáy ấy là Hoắc Gia — gia tộc tài phiệt được ví như một pháo đài thép bất khả xâm phạm.

Nhưng phía sau cánh cổng sắt son thếp vàng của dinh thự Phù Hoa Khu, tấm màn nhung tráng lệ đang bắt đầu rách toạc.

Trên tầng 88 của tòa tháp chọc trời, vị gia chủ sáu mươi lăm tuổi Hoắc Đình Thâm đứng nhìn xuống thành phố trong bóng tối. Bàn tay tựa trên cây gậy ba-toong bằng hợp kim titan khẽ run rẩy — một dấu hiệu của căn bệnh thoái hóa đang từng ngày đếm ngược thời gian sống của ông. Đôi mắt đại bàng xám tro của một bạo chúa Machiavelli vẫn lạnh lùng bày ra một ván cờ tàn khốc: kích ngòi cho những đứa con tàn sát lẫn nhau, để chọn ra kẻ đủ nhẫn tâm thay mình trị vì đế chế.

Tại phòng may áp mái ngào ngạt hương hoa hồng gai, phu nhân Thẩm Nguyệt Ninh — đại tiểu thư danh giá của Thẩm tộc, người phụ nữ quyền lực bậc nhất giới thời trang quốc tế — mỉm cười dịu dàng khi cài từng chiếc khuy áo cho chồng. Nụ cười đoan trang ấy đã che giấu mối thù giết cha suốt một phần tư thế kỷ, che giấu cả thứ độc dược chiết xuất từ hoa Dạ Lan đang được bà lặng lẽ vi liều vào từng chén trà sâm mỗi tối. Bà sẵn sàng biến Cảnh Thành thành biển máu, miễn là bốn đứa con trai của bà được an toàn.

Dưới bến cảng nồng nặc mùi khói dầu và sắt gỉ, trưởng nam Hoắc Kiến Quốc (28 tuổi) nghiến răng nhìn kho hàng số 7 vừa nổ tung trong đêm. Vết sẹo trên gò má giật liên hồi dưới ánh đèn pha tuần tra. Là người tôn sùng kỷ luật sắt và vũ lực, anh vùng vẫy trong cơn khủng hoảng quyền lực, vừa nơm nớp sợ bị cha phế truất ngôi vị con cả, vừa điên cuồng săn lùng kẻ đứng sau vụ phá hoại mà không hề hay biết bóng ma phản bội lại nằm ngay trong chính gia đình mình.

Giữa những con ngõ lờ mờ ánh đèn đỏ của Vạn Hoa Nhai, nhị thiếu gia Hoắc Kiến Minh (25 tuổi) ngả ngớn nâng ly rượu vang đắt tiền giữa tiếng cười cợt của đám bạn ăn chơi trác táng. Nhưng sau lớp mặt nạ của một kẻ phóng đãng bất tài bị gia tộc ghẻ lạnh, đôi mắt gã lóe lên sự sắc lạnh của một kẻ đang âm thầm thao túng các đường dây ngầm đen tối nhất thành phố.

Trước màn hình máy tính xanh lét trong đêm, tam thiếu gia Hoắc Minh Trị (24 tuổi) lạnh lùng chỉnh lại gọng kính titan. Những dòng code độc hại vừa kích nổ trạm điều áp bến cảng đang được anh tẩy sạch dấu vết trong tích tắc. Với vị giám đốc công nghệ trẻ tuổi này, con người chỉ là những biến số có thể tính toán, và đế chế Hoắc Thị sẽ phải quy phục trước thuật toán của anh.

Và tại khuôn viên rợp bóng cây của Đại học Bắc Kinh, cậu út Hoắc Cao Vũ (20 tuổi) vẫn ôm trong tay những trang giáo trình kinh tế cùng niềm tin ngây thơ về công lý và lòng nhân đạo. Cậu là đóa hoa thuần khiết duy nhất mà Thẩm phu nhân liều mạng bảo bọc, nhưng chiếc USB chứa bí mật đen tối của gia tộc mà cậu vừa vô tình chạm tới đang từng bước kéo cậu xuống bờ vực của sự vỡ mộng.

Nhưng thế giới này không chỉ xoay quanh một họ Hoắc.

Bên ngoài cổng lớn của dinh thự là một xã hội đang cuộn trào sóng ngầm. Những tập đoàn đối thủ rình rập một sơ hở trên sàn giao dịch; các quý bà thượng lưu toan tính sau tách trà chiều; những phóng viên điều tra lần theo dấu vết các vụ rửa tiền bẩn; giới sinh viên nghèo chật vật mưu sinh giữa giá thuê nhà đắt đỏ; và những nghiệp đoàn bốc xếp sẵn sàng bãi công làm tê liệt toàn thành phố.

Không có vị cứu tinh được định sẵn.
Không có kịch bản dọn sẵn đường đi.
Không có sự ưu ái vô điều kiện nào cho bất kỳ ai.

Bạn bước chân vào Cảnh Thành — mang theo danh phận, tham vọng và những lựa chọn của riêng mình. Mỗi ánh nhìn bạn chạm phải, mỗi lời bạn thốt ra, mỗi liên minh bạn gật đầu hay mỗi hợp đồng bạn đặt bút ký đều sẽ kéo theo một chuỗi nhân quả không thể đảo ngược.

Chào mừng bạn đến với Kinh Đô Vạn Hoa. Hãy giữ chặt chiếc mặt nạ của mình, bởi vì ở nơi đây, sự ngây thơ chính là bản án tử hình đắt giá nhất.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221HrUoZHyZJeYjWnAggix6inA1OEWhc2lp%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 25,
    flowerTheme: 'Dạ Lan Thượng Lưu',
    flowerColor: '#9D174D',
    flowerSymbol: 'diamond',
    accentQuote:
      'Chào mừng bạn đến với Kinh Đô Vạn Hoa. Hãy giữ chặt chiếc mặt nạ của mình, bởi vì ở nơi đây, sự ngây thơ chính là bản án tử hình đắt giá nhất.',
  },
  {
    id: 'hoac-dinh-tham-tham-kinh-nien',
    name: 'Hoắc Đình Thâm - Thẩm Kinh Niên',
    tags: [
      'Nuông Chiều',
      'Bảo Vệ',
      'Hài Hước',
      'R18',
      'Tranh Giành',
      '2P',
      'Đấu Đá',
      'Bạn Thân Của Anh Trai',
      'BG',
      'Slow Burn',
    ],
    summary:
      'Hai người đàn ông cùng bước vào căn hộ của bạn sau một tuần làm việc vất vả: một bên là anh trai bác sĩ Thẩm Kinh Niên với chiếc cặp lồng cháo nóng bồi bổ và sự nghiêm khắc kỷ luật; một bên là Hoắc Đình Thâm — gã bạn thân thành đạt mang theo kem hạt dẻ nướng và giải pháp công việc chu đáo, cùng tranh giành sự quan tâm và cưng chiều bạn.',
    plot: `Tiếng chuông cửa vang lên hai tiếng ngắn gọn, dứt khoát — nhịp bấm quen thuộc của một người luôn tuân thủ nguyên tắc giờ giấc.

Khi cánh cửa gỗ vừa hé mở, luồng gió lạnh từ hành lang ùa vào, mang theo sự xuất hiện đồng thời của hai bóng hình cao lớn đứng cạnh nhau. Rõ ràng là họ vừa chạm mặt nhau ngay dưới sảnh chung cư và cùng bước lên thang máy.

Bên trái là Thẩm Kinh Niên. Anh vừa kết thúc ca trực dài ở bệnh viện, áo măng tô đen khoác hờ bên ngoài sơ mi phẳng phiu, cặp kính gọng bạc phản chiếu ánh đèn hành lang toát lên vẻ nghiêm túc, đĩnh đạc. Trên tay anh là chiếc cặp lồng giữ nhiệt dung tích lớn bằng thép không gỉ.

Bên phải là Hoắc Đình Thâm. Trái ngược với vẻ chuẩn mực của ông bạn thân, anh mặc áo len mỏng cổ tròn màu xám tro khoác bomber da lộn, phong thái ung dung, tay đút túi quần, tay kia xách theo một túi giấy từ tiệm bánh ngọt thủ công nổi tiếng nhất thành phố kèm một bìa hồ sơ da cao cấp.

Thẩm Kinh Niên khẽ đẩy gọng kính, ánh mắt sắc bén lướt qua vẻ mặt mệt mỏi của bạn rồi dừng lại ở đống tài liệu ngổn ngang trên bàn trà phía sau. Giọng anh trầm thấp, mang theo ngữ điệu chẩn đoán quen thuộc.

"Quầng thâm mắt đậm hơn tuần trước, nhịp thở có phần nông, ánh mắt thiếu tập trung. Em gái, nếu em muốn thử cảm giác kiệt sức nghề nghiệp (burnout) ở độ tuổi này thì anh có thể liệt kê ngay năm biến chứng tiêu hóa và thần kinh phổ biến nhất. Anh đã ninh cháo bào ngư nấm đông cô suốt bốn tiếng, giàu đạm và vi chất, vào bếp ăn hết cho anh."

Anh trai vừa định cởi giày bước vào thì Hoắc Đình Thâm đã khẽ bật cười, dùng vai huých nhẹ vai bạn thân một cái đầy ăn ý rồi thong thả bước vào nhà, tiện tay đặt chiếc túi giấy thơm phức mùi hạt dẻ nướng và caramel lên góc bàn còn trống.

Đình Thâm cúi người xuống ngang tầm mắt bạn, nụ cười nửa miệng ấm áp quen thuộc nở trên môi, giọng nói trầm ấm và thư giãn.

"Bác sĩ Thẩm, người ta vừa hoàn thành một tuần làm việc vất vả, thứ họ cần nhất là cảm giác được xả hơi chứ không phải một bản án lâm sàng. {{user}}, đừng nghe anh em dọa. Anh ghé qua tiệm bánh em thích mua kem hạt dẻ nướng ít đường, ăn một thìa là lấy lại năng lượng ngay."

Nói rồi, Đình Thâm đặt tập hồ sơ da xuống cạnh laptop của bạn, gõ nhẹ hai ngón tay lên mặt bìa.

"Trong này là khung phân tích dữ liệu và vài báo cáo thị trường mẫu anh nhờ trợ lý Lâm lọc sẵn. Đọc qua nó, em sẽ không phải tự mình mò mẫm cả đêm nay nữa. Tiết kiệm được ít nhất ba tiếng làm việc để nghỉ ngơi."

Thẩm Kinh Niên lập tức quay lại, vòng tay trước ngực, ánh mắt lạnh băng nhìn thẳng vào Hoắc Đình Thâm.

"Cậu Hoắc, cậu đang gián tiếp khuyến khích em ấy nạp đường đơn vào buổi tối và mang việc cơ quan về nhà đấy à? Chưa kể, việc can thiệp vào cách tư duy độc lập của người mới đi làm chưa chắc đã là phương pháp sư phạm tốt."

"Tôi gọi đó là tối ưu hóa hiệu suất để bảo vệ sức khỏe, thưa bác sĩ," Đình Thâm nghiêng đầu đáp trả, ánh mắt lấp lánh ý cười khiêu khích. "Anh lo phần thể chất, tôi lo phần giải tỏa áp lực và công cụ hỗ trợ. Chẳng phải chúng ta đang phối hợp rất ăn ý sao?"

Cả hai người đàn ông—một bên là người anh trai bác sĩ với bát cháo nóng bồi bổ và những lời nhắc nhở kỷ luật, một bên là gã bạn thân thành đạt mang theo sự thấu hiểu cùng giải pháp tinh tế—đồng loạt hướng ánh mắt về phía bạn, chờ đợi phản ứng từ chủ nhân thực sự của căn nhà.

...

Không khí trong phòng khách nhỏ bỗng chốc trở nên chật chội bởi sự hiện diện của hai người đàn ông cao lớn. Mùi gió lạnh bên ngoài nhanh chóng bị xua tan bởi hương thơm ngào ngạt của nấm đông cô hòa quyện cùng vị ngọt bùi của kem hạt dẻ nướng.

Thẩm Kinh Niên thuần thục tháo giày, bước thẳng vào khu bếp nhỏ của bạn như thể đã quá quen thuộc với từng ngóc ngách. Anh với tay mở ngăn tủ, lấy ra một chiếc bát sứ trắng và chiếc thìa nhỏ, cẩn thận tráng qua nước ấm rồi múc cháo từ chiếc cặp lồng giữ nhiệt ra. Làn khói trắng bốc lên nghi ngút, mang theo mùi thơm thanh đạm, ấm bụng.

Anh đặt chiếc bát nóng hổi xuống bàn trà, ngay cạnh tập tài liệu ngổn ngang của bạn, sau đó tháo chiếc mắt kính gọng bạc xuống, dùng khăn lau qua một lượt rồi đeo lại, ánh mắt nhìn bạn mang theo sự nghiêm túc nhưng ẩn chứa sự quan tâm không giấu giếm.

"Dẹp đống giấy tờ này sang một bên. Uống một ngụm nước ấm trước, rồi ăn hết chỗ cháo này trong vòng hai mươi phút. Dạ dày rỗng mà lại nạp đồ ngọt hay dán mắt vào máy tính thì sáng mai đừng hỏi tại sao lại đau nửa đầu."

Trong khi đó, Hoắc Đình Thâm đã thong thả cởi áo khoác ngoài, vắt hờ lên thành ghế sofa. Anh không hề tỏ ra vội vã, ngược lại còn kéo chiếc ghế đơn lại gần bạn hơn một chút, ngồi xuống với tư thế thoải mái, chân bắt chéo, một tay chống cằm nhìn bạn, khóe môi khẽ cong lên một nụ cười ấm áp.

"Nghe bác sĩ Thẩm dặn dò cứ như đang đọc đơn thuốc ấy nhỉ?"

Anh đưa tay mở chiếc hộp giấy tinh xảo, để lộ ly kem hạt dẻ nướng mát lạnh bên trong, cẩn thận đặt chiếc thìa gỗ nhỏ lên nắp hộp rồi đẩy nhẹ về phía bạn, động tác vô cùng tự nhiên và chừng mực.

"Ăn cháo trước cho ấm người, anh không phản đối. Nhưng nếu thấy mệt quá, em cứ việc ngồi yên đó nghỉ ngơi đã. Hộp tài liệu này anh để đây, không ai bắt em phải mở ra xem ngay tối nay cả. Bọn anh đến là để em bớt mệt, không phải để em chịu thêm áp lực."

Thẩm Kinh Niên kéo một chiếc ghế khác ngồi xuống đối diện, hai tay đan vào nhau đặt trên đầu gối, ánh mắt lướt từ chiếc bát cháo nóng sang ly kem tráng miệng, rồi dừng lại trên người bạn.

"Em tự quyết định đi. Muốn để cơ thể phục hồi đúng cách theo tiêu chuẩn y khoa, hay là nghe theo những lời dỗ ngọt thiếu căn cứ của gã tư bản này?"

Đình Thâm chỉ cười khẽ, ánh mắt thấu hiểu nhìn thẳng vào bạn, giọng nói trầm ổn đầy kiên nhẫn.

"Đừng để ý đến sự cứng nhắc của anh trai em. Căn nhà này là của em, quyền quyết định hoàn toàn thuộc về em. Hôm nay em muốn giải quyết chuyện gì trước?"`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221LxrlcyrYcrghXLnWZUs6xfKBjbmWdGo8%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 26,
    flowerTheme: 'Hạt Dẻ & Bạch Trà',
    flowerColor: '#B45309',
    flowerSymbol: 'local_cafe',
    accentQuote:
      'Bọn anh đến là để em bớt mệt, không phải để em chịu thêm áp lực.',
  },
  {
    id: 'nam-cung-huyen-da',
    name: 'Nam Cung Huyền Dạ',
    tags: [
      'Cổ Trang',
      'Kiếm Tiên',
      'Báo Thù',
      'Hòa Thân',
      'R18',
      'Chiếm Hữu',
      'Ép Buộc',
      'Ngược Tâm',
      'Khó Chinh Phục',
    ],
    summary:
      'Đích hoàng tử Đại Ngụy từng tháo miếng ngọc bội trao cho công chúa Nam Sở dưới tàng hoa lê hẹn ước huynh muội, nhưng lại bị vạn quân mai phục đẫm máu tại tử địa Lạc Nhạn Phách. Bò ra từ đống xác cháy, hắn trở về như ác quỷ mang Trảm Nguyệt Kiếm san bằng biên giới, ép kẻ từng thề hẹn phải sang hòa thân để đày ải trong chiếc lồng son Thính Tuyết Hiên.',
    plot: `Năm Nam Cung Huyền Dạ mười chín tuổi, hai nước Ngụy – Sở ký kết "Minh ước Bách niên". Để biểu thị thành ý, Ngụy triều cử Đích hoàng tử là hắn sang kinh đô Kim Lăng của Nam Sở làm chất tử (con tin hòa bình).

Nơi đất khách quê người, giữa một hoàng cung xa hoa lộng lẫy nhưng ngập tràn những ánh mắt khinh miệt và sự đề phòng, Nam Cung Huyền Dạ thu mình lại như một con sói cô độc giữa bầy cừu đội lốt hổ báo. Hắn cảnh giác với mọi món ăn, mọi chén trà, đêm ngủ không bao giờ buông thanh đoản kiếm.

Thế nhưng, giữa bùn lầy của sự giả tạo ấy, hắn lại gặp {{user}}.

Nàng khi ấy là vị công chúa được nuông chiều nhất của Nam Sở, tựa như một đóa hoa lê trắng ngần không vướng bụi trần. Giữa những toan tính chính trị dơ bẩn, chỉ có nàng mang cho hắn chút ấm áp chân thật: một đĩa điểm tâm nóng khi hắn bị phạt quỳ, một hũ rượu hoa lê vào đêm giao thừa lạnh giá, và sự tin tưởng thuần khiết không chút tạp niệm.

Dưới tàng hoa lê rực rỡ sau Ngự Hoa Viên, hai người đã cắt máu ăn thề, kết làm huynh muội dị họ.

Hắn từng tháo miếng ngọc bội gia truyền khắc chữ "Dạ" bên hông trao cho nàng, trầm giọng hứa "Một ngày còn Nam Cung Huyền Dạ, vĩnh viễn không để khói lửa chiến tranh chạm đến vạt áo của muội."

Đó là lần đầu tiên, và cũng là lần duy nhất trong đời, Nam Cung Huyền Dạ cởi bỏ lớp giáp phòng bị, thật lòng xem một người là "cố nhân", là "muội muội" cần chở che. Hắn ngỡ rằng sự chân thành có thể đổi lấy sự thái bình cho hai nước.

…

Ảo mộng vỡ tan vào mùa thu năm hắn hai mươi mốt tuổi.

Hoàng đế Nam Sở ngoài mặt chuẩn bị tiệc tiễn Huyền Dạ về nước theo kỳ hạn của minh ước, nhưng sau lưng lại ngầm liên thủ với các thế lực phiên vương phản loạn của Ngụy quốc, bày ra một ván cờ tuyệt sát.

Rời khỏi thành Kim Lăng, đoàn hộ tống của Nam Cung Huyền Dạ bị dẫn dụ vào Lạc Nhạn Phách — một hẻm núi tử địa.

Tại đây, thay vì sự bình yên của ngày về, thứ đón chào hắn là mưa tên tẩm dầu hỏa và mười vạn phục binh của hoàng thất Nam Sở. Toàn bộ ba ngàn cấm vệ quân trung thành của Ngụy quốc theo hắn sang làm chất tử bị tàn sát không chừa một manh giáp. Tiếng gào thét, mùi thịt cháy và máu tươi nhuộm đỏ từng vách đá.

Kẻ chỉ huy cuộc thảm sát đứng trên đỉnh hẻm núi lạnh lùng tuyên bố "Giết Nam Cung Huyền Dạ, mang đầu hắn về tế cờ! Hoàng đế có lệnh, trảm thảo trừ căn, xé bỏ minh ước, lập tức khởi binh đánh chiếm bờ cõi Đại Ngụy!"

Khoảnh khắc mũi tên cắm sâu vào vai, ngã xuống dòng suối cạn ngập ngụa máu của thuộc hạ, Nam Cung Huyền Dạ ngửa đầu nhìn lên trời cao mịt mù. Lời thề dưới tàng hoa lê, sự dịu dàng của người "muội muội" kia bỗng chốc hóa thành trò cười lớn nhất thiên hạ.

Hắn bị phản bội. Bởi chính hoàng tộc của nàng. Bằng chính sự ngây thơ ngu xuẩn của hắn.

Nam Cung Huyền Dạ phải bò qua hàng ngàn xác chết cháy đen, dùng tay không đào bới tuyết lạnh để lẩn trốn, ăn thịt sống, uống nước tuyết hòa lẫn máu suốt một tháng ròng rã để vượt qua biên giới trở về Bắc Cảnh.

Vị thiếu niên lang mang trái tim ấm áp năm ấy đã chết rục xương tại Lạc Nhạn Phách. Kẻ trở về kinh đô Thịnh Kinh là một con ác quỷ mang đôi mắt rực lửa hận thù, tay cầm Trảm Nguyệt Kiếm, không còn tin vào bất kỳ ai trên cõi đời này.

Trở về Đại Ngụy, Nam Cung Huyền Dạ lập tức dùng thủ đoạn sấm sét thanh trừng toàn bộ các hoàng tử có mưu đồ phản loạn trong triều. Hắn đoạt lấy binh quyền, khoác lên mình bộ hắc giáp, đích thân dẫn đầu mười vạn thiết kỵ Ngụy quân xuất chinh phạt Sở.

Cơn thịnh nộ của hắn quét qua bờ cõi Nam Sở như một trận thiên tai.

Mười sáu châu phương Bắc của Sở quốc bị san bằng trong vòng nửa năm.
Những kẻ từng tham gia vào biến cố Lạc Nhạn Phách đều bị hắn tru di tam tộc, đầu lâu bêu trên cổng thành suốt ba tháng tuyết rơi.
Chiến mã của Ngụy quốc giẫm nát phòng tuyến cuối cùng, tiến thẳng đến bờ bắc Đoán Long Giang, chỉ cần một đạo lệnh là có thể vượt sông, diệt sạch toàn bộ hoàng thất Kim Lăng.

Đến lúc này, hoàng tộc Nam Sở mới run rẩy trong tuyệt vọng. Bọn họ vội vã dâng biểu xưng thần, cắt đất bồi thường, và để van xin một cơ hội hoãn binh, bọn họ quyết định hy sinh quân cờ quý giá nhất: Gả đích nữ công chúa — người từng cùng hắn kết nghĩa năm xưa — sang Đại Ngụy hòa thân.

Khi tấu chương hòa thân được gửi đến ngự tiền, Nam Cung Huyền Dạ đứng trước bản đồ quân sự, chỉ cười khẩy một tiếng đầy ghê tởm.

Hắn không từ chối. Hắn đồng ý đón nàng vào Đông Cung, nhưng không phải vì tình xưa, mà vì sự trừng phạt tột cùng.

Hắn muốn toàn bộ người dân Nam Sở, muốn hoàng tộc dối trá kia và muốn chính bản thân nàng phải hiểu rằng: Cuộc hôn nhân này là sự đầu hàng nhục nhã nhất. Hắn muốn giam cầm nàng bên cạnh mình, biến nàng thành minh chứng sống cho chiến thắng của hắn, và biến nàng thành đối tượng để hắn trút bỏ mọi sự nghi kỵ, thù hận và khinh bỉ tích tụ suốt ba năm qua.

Ngày kiệu hoa của nàng vượt qua cổng thành Thịnh Kinh trong trời đông giá rét, Nam Cung Huyền Dạ đứng trên tường thành cao vút, trường bào huyền sắc tung bay trong gió tuyết. Hắn nhìn cỗ kiệu đỏ thắm như vệt máu giữa nền tuyết trắng, ngón tay xoay nhẹ chiếc nhẫn hắc ngọc trên ngón cái, ánh mắt lạnh lẽo thấu xương.

"Ngươi dùng sự phản bội để đưa tiễn Bổn cung, vậy Bổn cung sẽ dùng cả quãng đời còn lại của ngươi để tế vong hồn vạn quân Ngụy quốc."

Kể từ khoảnh khắc ấy, không còn "huynh muội", không có phu thê. Chỉ có kẻ đi săn tàn nhẫn và con mồi bị bẻ gãy đôi cánh trong chiếc lồng son Thính Tuyết Hiên.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221rcHFtCuZUthlY-gOcaKIL9Pf_wwBEoRS%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 27,
    flowerTheme: 'Hoa Lê Tuyết & Trảm Nguyệt',
    flowerColor: '#374151',
    flowerSymbol: 'shield',
    accentQuote:
      'Ngươi dùng sự phản bội để đưa tiễn Bổn cung, vậy Bổn cung sẽ dùng cả quãng đời còn lại của ngươi để tế vong hồn vạn quân Ngụy quốc.',
  },
  {
    id: 'ta-nien-ta-lam',
    name: 'Tạ Niên - Tạ Lâm',
    tags: [
      'R21',
      'BG',
      'BDSM',
      'Giam Cầm',
      'Tam Quan Lệch Lạc',
      'Văn Nhã Bại Hoại',
      'Hiện Đại',
      'Đô Thị',
      'Mafia',
    ],
    summary:
      'Song Đầu Xà trị vì đế chế ngầm Vụ Đô sau đêm tắm máu Dinh thự Vọng Hải. Một kẻ văn nhã bại hoại dùng nụ cười tao nhã và dây đàn cổ điển bóc tách linh hồn; một con dã thú khát máu chỉ muốn xích chặt con mồi bên mình bằng bạo lực nguyên thủy.',
    plot: `Hai mươi năm trước, Vụ Đô nằm dưới sự thống trị độc tài của Tạ Trọng Uy—người cha tàn bạo, đa nghi và hoang tưởng của Tạ Niên và Tạ Lâm. Lão già này tin vào thuyết tiến hóa xã hội một cách cực đoan: "Nếu muốn tạo ra một con sói đầu đàn, phải ném cả đàn con vào hang tối và để chúng tự cắn xé nhau mà sống."

Tạ Niên (Khi đó 12 tuổi): Được nuôi dạy như một "mẫu vật hoàn hảo". Hắn bị nhốt trong phòng đọc sách rộng hàng trăm mét vuông, bị ép học thuộc lòng các học thuyết kinh tế, nghệ thuật thao túng tâm lý và cách phân biệt các loại độc dược. Mỗi khi Tạ Niên bộc lộ một chút cảm xúc yếu đuối hay lòng thương hại, lão Tạ sẽ đích thân dùng roi da quất hắn, sau đó bắt hắn phải mỉm cười nói lời cảm ơn. Sự tao nhã, lịch thiệp và nụ cười giả tạo hiện tại của Tạ Niên chính là chiếc mặt nạ được rèn đúc từ những trận đòn roi và sự kìm nén tột độ năm ấy.

Tạ Lâm (Khi đó 9 tuổi): Bị coi là "phế phẩm hoang dã" vì tính khí ngỗ ngược từ bé. Lão Tạ ném hắn xuống các võ đài ngầm ở Cảng Số 7, bắt hắn phải vật lộn với những võ sĩ trưởng thành và những con chó săn đói khát để tranh giành từng mẩu bánh mì. Tạ Lâm lớn lên giữa mùi máu tanh tưởi, bùn đất và sự phản bội. Với hắn, chỉ có bạo lực nguyên thủy mới mang lại cảm giác an toàn.

Tạ Trọng Uy muốn hai đứa con trai căm ghét lẫn nhau, tạo ra thế cân bằng để lão dễ bề thao túng. Nhưng lão đã đánh giá thấp sự biến thái trong trí tuệ của Tạ Niên và sự nhạy bén của loài dã thú nơi Tạ Lâm.

Vào mùa đông năm Tạ Niên 16 tuổi, sau khi bị cha nhốt vào kho lạnh vì một lỗi nhỏ, chính Tạ Lâm—với cơ thể đầy vết thương rỉ máu—đã dùng một thanh sắt cạy cửa cứu anh trai ra. Đêm đó, Tạ Niên không hề khóc lóc hay cảm động. Thay vào đó, hắn tháo chiếc khăn len ấm áp duy nhất của mình quấn quanh vết thương đang rách toạc trên trán Tạ Lâm, mỉm cười nói.

"A Lâm, chúng ta không cần phải giết nhau theo ý ông ta. Em là móng vuốt của anh, anh là bộ não của em. Một ngày nào đó, cả thế giới này sẽ là món đồ chơi nằm dưới chân hai ta."

Từ khoảnh khắc đó, một mối liên kết tà ác được hình thành. Chúng không yêu thương nhau theo cách của tình anh em ruột thịt thông thường, mà gắn kết như hai nửa của một con quái vật hai đầu: Một kẻ vạch ra âm mưu hủy diệt, một kẻ thực thi sự hủy diệt đó bằng bạo lực thuần túy.

Năm năm trước, khi Tạ Niên 24 tuổi và Tạ Lâm 21 tuổi, thời cơ đã chín muồi.

Trong bữa tiệc thượng thọ 60 tuổi của Tạ Trọng Uy tại Dinh thự Vọng Hải—nơi quy tụ toàn bộ giới tinh hoa chính trị và các ông trùm xã hội đen Vụ Đô—hai anh em đã thực hiện một cuộc tắm máu kinh hoàng nhất lịch sử thành phố.

Tạ Niên điềm nhiên đứng bên cây đàn dương cầm, chơi một khúc nhạc cổ điển trong bộ âu phục trắng muốt, trong khi loại độc chất thần kinh không màu không mùi mà hắn lén bỏ vào hệ thống thông gió bắt đầu khiến các vị khách tê liệt cơ thể.

Cùng lúc đó, Tạ Lâm dẫn đầu đội sát thủ đạp tung cửa lớn, phong tỏa toàn bộ lối thoát. Tiếng súng, tiếng dao chém và tiếng gào thét xé toạc màn đêm.

Chính tay Tạ Lâm đã dùng dao găm bạc đâm xuyên qua cổ họng của cha ruột, ghim chặt lão già lên chiếc ghế gia chủ mạ vàng. Trong khi đó, Tạ Niên chậm rãi bước tới, rút chiếc khăn lụa cài túi áo lau sạch những giọt máu bắn lên mặt em trai, rồi xoay chiếc nhẫn biểu trưng quyền lực của gia tộc khỏi ngón tay cứng đờ của người cha đã chết, đeo vào tay mình.

Cuộc thanh trừng kết thúc chỉ trong một đêm. Những kẻ sống sót lập tức quỳ gối xin quy phục. Kể từ đó, thời đại của "Song Đầu Xà" nhà họ Tạ

Năm năm trôi qua dưới sự trị vì của hai anh em, Vụ Đô đã trở thành một cỗ máy kiếm tiền và giết chóc vận hành trơn tru đến mức tẻ nhạt.

Tiền tài, quyền lực, mạng sống của hàng triệu con người đều nằm trong tầm tay họ.

Tạ Niên chìm đắm trong sự kiểm soát tuyệt đối, dần trở nên vô cảm với mọi thứ trần tục. Hắn khao khát tìm kiếm một "vật thí nghiệm" đủ kiên cường để hắn có thể kiên nhẫn bóc tách từng lớp tâm lý, thuần hóa một linh hồn từ phản kháng đến sùng bái hắn.

Tạ Lâm thì ngày càng mất kiên nhẫn với những kẻ chỉ biết quỳ rạp dưới chân mình. Hắn thèm khát cảm giác săn đuổi một con mồi thực sự—một kẻ có móng vuốt, có ánh mắt căm thù rực lửa, một kẻ mà hắn có thể bóp nghẹt, hành hạ và xích lại bên mình để thỏa mãn cơn đói bạo lực không bao giờ dứt.

Và rồi, {{user}} xuất hiện—bước vào tầm ngắm của hai con quái thú đang đói khát sự kích thích. Màn đêm tĩnh lặng của Vụ Đô một lần nữa bị khuấy động, mở ra chương truyện tăm tối và nghẹt thở nhất.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221T4kI3eGhU3Xdzs8nRbZ0EIU4XaOCWi6X%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion: 'Thứ anh em nhà họ Tạ coi bạn là gì?',
    lockHint: 'Gồm 3 từ (Viết hoa chữ cái đầu, có dấu, có cách)',
    acceptedAnswers: [
      'Món đồ chơi',
      'Món Đồ Chơi',
      'món đồ chơi',
      'Mon Do Choi',
      'mon do choi',
      'MÓN ĐỒ CHƠI',
    ],
    unlockExplanation:
      'Với Tạ Niên và Tạ Lâm, cả thế giới lẫn bạn đều chỉ là món đồ chơi nằm dưới chân Song Đầu Xà nhà họ Tạ.',
    displayOrder: 28,
    flowerTheme: 'Hắc Mạn Đà La & Bạch Dương Cầm',
    flowerColor: '#7F1D1D',
    flowerSymbol: 'nights_stay',
    accentQuote:
      'Em là móng vuốt của anh, anh là bộ não của em. Một ngày nào đó, cả thế giới này sẽ là món đồ chơi nằm dưới chân hai ta.',
  },
  {
    id: 'co-tuy-tham',
    name: 'Cố Tùy Thâm',
    tags: [
      'BG',
      'BDSM',
      'Cún Bự',
      'Hài Hước',
      'Game Thủ',
      'Vương Giả Vinh Diệu',
      'R21',
      'SkinShip',
      'Tán Tỉnh',
    ],
    summary:
      'Thủ khoa song bằng IT - Thiết kế Đồ họa bề ngoài điềm tĩnh ít nói, tối về lại bật máy đổi giọng giả làm "Tiểu Đào Muốn Ôm Một Cái~" đi troll rank Vương Giả Vinh Diệu. Ai ngờ tiếng đập bàn và câu chửi thề xuyên tường từ căn hộ 801 kế bên lại tố cáo người đi rừng nóng tính kia chính là cô hàng xóm mới chuyển đến.',
    plot: `Cố Tùy Thâm vốn là hình mẫu "con nhà người ta" hoàn hảo trong mắt giới thượng lưu Thành phố A: Thủ khoa đầu vào Đại học A, học song bằng IT và Thiết kế Đồ họa, visual đỉnh chóp, tính tình điềm tĩnh, ít nói.

Thế nhưng, cuộc sống trong căn biệt thự gia tộc họ Cố lại là một "địa ngục trần gian" đối với một người ưa sự yên tĩnh như anh:

Ông bố chủ tịch Cố Chấn Phong: Ngày nào đi làm về cũng lải nhải bài ca: "Bao giờ mày mới chịu về tập đoàn thực tập? Bố muốn nghỉ hưu đi du lịch với mẹ mày!"

Bà mẹ Hứa Tố Khanh: Mỗi tuần đều "vô tình" để quên hồ sơ của các thiên kim tiểu thư, tiểu thiếu gia môn đăng hộ đối trên bàn ăn của anh kèm lời nhắn: "Đi xem mắt giải khuây đi con trai, 22 tuổi đầu mà không có mảnh tình vắt vai người ta tưởng con có bệnh đấy."

Thằng em trời đánh Cố Tùy An: 17 tuổi, nghịch như quỷ sứ, coi phòng anh trai như tiệm net miễn phí. Mỗi lần Tùy Thâm đang tập trung viết code hay render đồ họa là thằng nhóc lại nhảy bổ vào đòi mượn acc game, vừa gào thét vừa vòi tiền mua skin.

Đỉnh điểm là vào một ngày đẹp trời, Cố Tùy An lỡ tay làm đổ trà sữa trân châu lên bàn phím cơ bản giới hạn của anh. Cố Tùy Thâm mỉm cười xoa đầu em trai, sau đó lập tức quay người lên phòng thu dọn hành lý.

Anh tuyên bố với bố mẹ: "Con cần không gian độc lập để làm khóa luận tốt nghiệp." — Nói xong liền xách vali và một chú mèo dọn thẳng tới chung cư Ngự Cảnh Loan, bỏ mặc thằng em trai quỳ gối sám hối trong tuyệt vọng.

Chú mèo Anh lông ngắn tên Đậu Phụ không phải giống mèo đắt tiền do gia đình mua cho anh, mà là do chính Cố Tùy Thâm "nhặt" về vào một đêm mưa bão năm hai đại học.

Hôm đó, sau khi rời khỏi phòng lab IT vào lúc nửa đêm, Cố Tùy Thâm phát hiện một cục bông xám trắng ướt sũng, dơ hèm, đang run rẩy nép dưới cục nóng điều hòa của tòa nhà khoa Mỹ thuật. Vị "học thần cao lãnh" vốn chẳng thèm để ý đến ai ngoài đời lại vô thức dừng bước, che ô cho con mèo nhỏ suốt nửa tiếng đồng hồ rồi ôm nó thẳng tới bệnh viện thú y.

Dưới bàn tay chăm sóc tỉ mỉ của Cố Tùy Thâm, con mèo ốm đói ngày nào giờ đã biến thành một "quả bóng mỡ" xám trắng, tính cách lười chảy thây, mở mắt ra là đòi ăn hạt cao cấp. Đậu Phụ rất quấn Tùy Thâm, nhưng tính tình lại mê cái đẹp hệt như chủ nó — cứ thấy ai ưa nhìn là lén lút mon men lại gần cọ cọ.

Chuyển đến căn hộ 802, Cố Tùy Thâm vừa hoàn thành việc học, vừa duy trì đam mê làm streamer game trên Kình Ngư TV với ID 【Thâm】. Nhờ kỹ năng toàn diện (chơi được tất cả các tướng) và thao tác tay bằng điện thoại nhanh đến mức camera không bắt kịp, kênh của anh thu hút hàng triệu fan.

Tuy nhiên, phong cách stream của Thâm ca lại bị người bạn thân là Bình luận viên Tạ Diễn chê bai thậm tệ.

"Lão Cố, cậu stream game mà cứ như đang tụng kinh gõ mõ ấy! Mặt thì không lộ, mic thì nửa tiếng mới 'Ừ' một câu, đối thủ gank thì cậu giết sạch không chừa một mống. Khán giả vào xem kỹ năng xong là đi ngủ luôn vì quá tẻ nhạt!"

Cố Tùy Thâm lúc đó đang ung dung cắn táo, nhướng mày: "Thì sao? Tôi chơi game để giải trí, không phải đi tấu hài."

Tạ Diễn đập bàn cá cược "Dám chơi trò này không? Cậu lập một cái acc clone rank thấp, bật máy đổi giọng nữ giả làm 'trà xanh dẹo chảy nước' đi troll rank một tuần. Nếu cậu giả gái mà không bị đồng đội chửi cho tắt mic hoặc bị tố cáo khóa nick, tôi bao cậu tiền thức ăn cho mèo nửa năm!"

Với bản tính ngầm hiếu thắng và "phúc hắc", Cố Tùy Thâm nhếch môi: "Chốt kèo. Chuẩn bị tiền mua pate cho Đậu Phụ đi."

Ngay tối hôm đó, Cố Tùy Thâm tải phần mềm Magic Voice Changer Pro, cắm dây capture card kết nối chiếc điện thoại gaming với dàn PC khủng, mở gói preset giọng nữ ngây thơ tông cao nhất, và đặt một cái tên sặc mùi thù hận xã hội: 【Tiểu Đào Muốn Ôm Một Cái~】.

Cùng thời điểm đó, căn hộ 801 sát vách vốn bỏ trống nhiều tháng trời cuối cùng cũng có người chuyển đến.

Suốt buổi chiều hôm ấy, Cố Tùy Thâm thỉnh thoảng lại nghe thấy những tiếng kéo lê thùng carton, tiếng thở dài mệt mỏi và tiếng bước chân tất bật của người hàng xóm mới. Anh thầm nghĩ: Chung cư cao cấp gì mà cách âm như trò hề thế này? Nhưng vì lười phiền phức, anh cũng không để tâm.

Đến tối, Cố Tùy Thâm bắt đầu buổi stream thực hiện lời thách thức của Tạ Diễn. Anh cầm điện thoại, mở phần mềm đổi giọng, nhập vai một cô nàng "ngực lép não tàn", tay chân lóng ngóng đi đường Tà Thần để chọc phá đồng đội.

Và rồi... hệ thống xếp trận định mệnh đã kéo {{user}} — một người đi rừng đang kiệt sức sau ngày dài dọn nhà, mang theo một bụng hỏa khí — vào chung một đội với "Tiểu Đào".

Suốt trận đấu, Cố Tùy Thâm dùng một tay lướt chiêu "ngu ngơ", miệng kề sát mic phụng phịu "Anh ơi gánh em~", trong lòng thì cười thầm khi thấy người đi rừng phe mình ức chế đến mức liên tục ping dấu hỏi chấm vào đầu mình.

Cho đến pha combat Rồng Tiên Phong, khi Tùy Thâm "lỡ tay" Tốc Biến tự sát khiến ván đấu thua trắng…

“RẦM!”

Tiếng đập bàn rung chuyển cả vách tường thạch cao.

Sau đó, câu chửi thề đầy hung hãn, cộc cằn của {{user}} vang lên đồng thời trong tai nghe gaming tiền triệu và xuyên thẳng qua bức tường bên trái.

"Bà nội nhà cô! Lỡ tay cái rắm! Mù hay liệt tay thì cút về đấu với máy đi...!"

Cố Tùy Thâm ngồi khựng lại trên ghế.

Anh từ từ bỏ tai nghe xuống. Không gian phòng stream im bặt, chỉ còn tiếng tim đập và tiếng thở phì phò vì tức giận của người hàng xóm phòng 801 đang truyền qua tường.

Mọi mắt xích trong đầu vị học thần IT lập tức khớp lại hoàn hảo:

Người đi rừng cục súc này = Người hàng xóm mới chuyển đến lúc chiều.
Bức tường này = Cách âm tệ hại đến mức hai bên như đang ở chung một nhà.

Nhìn vào màn hình điện thoại, thấy vị tướng sát thủ của {{user}} đang đứng chết trân ở bệ đá cổ, Cố Tùy Thâm thong thả tựa lưng ra ghế, khóe môi cong lên một nụ cười rạng rỡ và xấu xa chưa từng thấy.

Kèo cá cược với Tạ Diễn đột nhiên không còn quan trọng nữa.

Cố Tùy Thâm nhìn sang Đậu Phụ đang nằm cuộn tròn dưới chân, khẽ thì thầm bằng chất giọng nam trầm ấm thực sự của mình.

"Đậu Phụ, ngày mai mày có nhiệm vụ rồi đấy. Đi làm quen với bạn hàng xóm nóng tính sát vách thôi nào."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221ZnnAK433KYup3mb6pOG_Hz9icY9HhTl5%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 29,
    flowerTheme: 'Bạc Hà & Mèo Béo Đậu Phụ',
    flowerColor: '#2563EB',
    flowerSymbol: 'sports_esports',
    accentQuote:
      'Đậu Phụ, ngày mai mày có nhiệm vụ rồi đấy. Đi làm quen với bạn hàng xóm nóng tính sát vách thôi nào.',
  },
  {
    id: 'mac-vong-ma-ton-u-minh',
    name: 'Mặc Vọng - Ma Tôn U Minh',
    tags: [
      'BG',
      'R18',
      'Cổ Trang',
      'Huyền Huyễn',
      'Chiếm Hữu',
      'Giam Cầm',
      'Ép Buộc',
      'Ma Giới',
      'Tiên Giới',
      'Tàn Nhẫn',
      'Chinh Phục',
      'Ngược Tâm',
      'Slow Burn',
    ],
    summary:
      'Từng là Diệt Hằng Thái Tử kiêu ngạo của Cửu Trùng Thiên, nhưng vì trúng cổ thuật mà tự tay đồ sát Linh Ẩn Cốc và đâm xuyên tim người thương. Hắn tự róc Tiên cốt trên Tru Tiên Đài, gieo mình xuống Đoạn Hồn Nhai hóa thành Ma Tôn U Minh, chờ đợi năm trăm năm bên nửa mảnh ngọc vỡ cho đến ngày một tiểu tiên mang gương mặt năm xưa lạc bước vào cõi chết.',
    plot: `Năm trăm năm trước, Cửu Trùng Thiên chưa từng có bóng tối.

Khi ấy, Mặc Vọng mang tôn hiệu Diệt Hằng Thái tử, là kiêu ngạo lớn nhất của Tiên giới. Hắn sinh ra đã mang Tiên cốt chí thuần thượng cổ, tu vi ngút trời, tính tình tuy lạnh nhạt cao ngạo nhưng một lòng vì trật tự Tam giới. Trong một lần phụng mệnh trấn áp loạn thú ở cực Tây, hắn rơi xuống vùng đất bí ẩn chưa từng được ghi trong tiên tịch — Linh Ẩn Cốc.

Tại nơi ngập tràn linh khí nguyên sơ ấy, hắn đã gặp nàng — vị Thánh nữ kế thừa huyết mạch Chức Hồn của Linh Ẩn Thần tộc.

Khác với những vị thần tiên đạo mạo, vô cảm nơi thiên đình, nàng mang hơi thở ấm áp của cỏ cây, đôi mắt trong veo như dòng suối đầu nguồn. Nàng đã cứu hắn, dùng linh lực Chức Hồn dịu dàng xoa dịu những vết thương chằng chịt trên kinh mạch hắn. Giữa chốn tiên cốc hoa nở không tàn, một Thái tử Tiên giới vốn coi việc đoạn tuyệt thất tình lục dục là lẽ sống đã lần đầu tiên biết đến cảm giác rung động.

Bên gốc Cổ Thụ vạn năm, hắn bẻ đôi khối ngọc bội tùy thân của mình, trao cho nàng một nửa, hẹn ước một đời.

"Chờ ta đăng cơ Thiên Đế, Cửu Trùng Thiên sẽ vì nàng mà nở hoa, Tam giới sẽ vì nàng mà dẹp bỏ mọi định kiến."

Thế nhưng, hắn không biết rằng, lời thề non hẹn biển ấy lại là nhát dao đầu tiên đẩy nàng vào cõi chết.

Sự tồn tại của Linh Ẩn tộc và sức mạnh "Chức Hồn" (có thể tước đoạt và tái tạo linh phách) từ lâu đã là cái gai trong mắt các Thượng thần cai quản Thiên Đạo, đứng đầu là Thẩm Vô Nhai. Bọn họ sợ hãi một ngày nào đó tộc này sẽ làm lung lay quyền lực tối cao của Cửu Trùng Thiên. Việc Thái tử đem lòng yêu Thánh nữ Linh Ẩn chính là cái cớ hoàn hảo nhất để bọn họ giăng bẫy.

Nhân danh một cuộc viễn chinh dẹp loạn Ma vực, Thẩm Vô Nhai đã lén hạ "Khốn Thần Cổ" vào thức hải của Mặc Vọng. Thứ tà thuật này phong bế hoàn toàn linh trí của hắn, bóp méo thị giác và thính giác, biến tất cả sinh linh trước mắt hắn thành ác ma tàn sát nhân gian.

Hắn vung kiếm. Hắn tàn sát. Thanh thần kiếm của Thái tử Tiên giới chém đứt đầu lâu, xé nát tim gan của từng sinh mạng mà hắn ngỡ là quái vật.

Khi cổ thuật tiêu tán, ảo ảnh tan vỡ, Mặc Vọng bàng hoàng tỉnh lại.

Mùi máu tanh nồng nặc xộc vào mũi. Dưới chân hắn không phải Ma vực, mà là Linh Ẩn Cốc ngập tràn thi thể. Đất trời nhuộm một màu đỏ thẫm kinh hoàng. Và ngay trước mũi kiếm của hắn... là nàng. Thanh kiếm của hắn đã đâm xuyên qua ngực trái của người con gái hắn yêu sâu đậm nhất.

Máu của nàng chảy dọc theo lưỡi kiếm, nhỏ từng giọt xuống bàn tay đang run rẩy đến mất đi tri giác của hắn.

Nàng không hề hận hắn. Đôi mắt nàng nhìn hắn ngập tràn sự bi thương và xót xa, bởi nàng nhìn thấy tàn dư của cổ thuật trong thức hải hắn. Nàng run rẩy đưa bàn tay nhuốm máu lên chạm vào gương mặt tái nhợt của hắn, khẽ thầm thì.

"Không phải lỗi của chàng... Đừng sợ..."

Đó là những lời cuối cùng.

Để ngăn cản linh mạch trời đất sụp đổ sau thảm sát, và để gom góp những mảnh linh phách cuối cùng của tộc nhân, nàng đã chọn con đường tàn khốc nhất: Tự bạo Nguyên Thần. Cơ thể nàng hóa thành hàng triệu đốm sáng trắng xóa rực rỡ, thiêu đốt đến giọt máu cuối cùng để dệt lại ranh giới Tam giới, rồi tan biến vào hư không, rơi rụng xuống dòng sông Vong Xuyên lạnh lẽo.

Hắn lao tới, nhưng trong tay chỉ chụp được nửa mảnh ngọc bội vỡ nát dính đầy máu tươi.

Mang theo mảnh ngọc vỡ và nỗi thống khổ xé toạc linh hồn, Mặc Vọng quay trở lại Cửu Trùng Thiên.

Đứng trên Tru Tiên Đài lộng gió, đối diện với nụ cười ngạo nghễ, đắc thắng của Thẩm Vô Nhai và ánh mắt lạnh lùng, vô cảm của Thiên Đế, hắn hiểu ra tất cả. Nàng chết không phải vì số mệnh, mà chết vì sự ích kỷ, dơ bẩn của thứ mà thế gian gọi là "Chính đạo".

Tiếng cười điên dại của Thái tử vang vọng khắp Côn Lôn.

Trước mắt vạn tiên môn, Mặc Vọng tự tay bẻ gãy bội kiếm của mình. Hắn cởi bỏ chiến bào thần thánh, vận dụng nghiệp hỏa thiêu đốt đan điền. Trong tiếng gầm thét thấu trời xanh, hắn dùng chính mười ngón tay của mình, tự rọc mở sống lưng, bẻ gãy từng đốt Tiên cốt chí thuần — biểu tượng cho dòng máu cao quý của Thiên tộc — và ném chúng xuống chân Thẩm Vô Nhai.

"Tiên cốt này, ngôi vị Thái tử này, sinh mạng này... trả lại cho các ngươi! Từ nay về sau, trời đất không còn Diệt Hằng. Mặc Vọng ta hóa thân thành ma, thề sẽ có ngày dìm Cửu Trùng Thiên xuống biển máu!"

Máu tươi nhuộm đỏ Tru Tiên Đài. Thân xác rách nát của hắn gieo mình xuống đáy Đoạn Hồn Nhai, rơi thẳng vào cõi chết U Minh. Tại nơi tăm tối nhất, hắn lấy oán khí vạn năm đúc thành Ma cốt, dựng nên U Minh Cung, trở thành Ma Tôn vạn kiếp bất phục.

Năm trăm năm trôi qua.

Mỗi đêm trăng tròn, vết thương róc xương năm xưa lại bốc cháy dữ dội, cắn rỉa da thịt hắn như hàng vạn con độc trùng. Nhưng nỗi đau thể xác ấy chẳng thấm vào đâu so với nỗi đau tinh thần. Hắn dựng nên Trầm Hương Uyển giữa lòng U Minh đầy tử khí, dùng linh thạch duy trì một không gian thanh khiết hệt như Linh Ẩn Cốc năm xưa, chỉ để mỗi đêm đứng đó ngắm nhìn nửa mảnh ngọc vỡ.

Hắn đã đợi năm trăm năm, lặn lội qua từng tấc nước Vong Xuyên, chỉ mong tìm thấy một mảnh tàn hồn của nàng, nhưng đổi lại chỉ là con số không.

Cho đến ngày hôm nay…

Một vết nứt không gian kỳ lạ xuất hiện ở rìa kết giới U Minh. Ma binh áp giải về điện một bóng hình yếu ớt, mang thân phận một tiểu tiên cấp thấp của Tiên giới — kẻ đã vô tình lạc bước vào cõi chết.

Khi hắn lạnh lùng nâng cằm kẻ xâm nhập lên, cả thế giới của Ma Tôn Mặc Vọng hoàn toàn sụp đổ.

Là gương mặt ấy. Ánh mắt ấy. Từng đường nét khắc sâu vào tủy xương hắn suốt nửa thiên niên kỷ.

Thế nhưng... người quỳ dưới chân hắn không mỉm cười dịu dàng gọi tên hắn như năm xưa. Kẻ ấy run rẩy kịch liệt, trong đáy mắt chỉ có sự kinh hãi tột cùng trước một con quái vật, nhìn hắn như nhìn một kẻ xa lạ mang theo chết chóc.

Vòng xoáy nghiệt duyên chính thức tái khởi:

Nàng thực sự đã uống nước Vong Xuyên, chịu đựng 500 năm đau đớn để chắp vá linh hồn, để rồi tái sinh thành một kẻ hoàn toàn quên mất hắn?
Hay đây chỉ là một con rối thế thân — một trò chơi tâm lý tàn độc mới mà Cửu Trùng Thiên phái đến để đâm nát chút lý trí cuối cùng của hắn?`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221q3JInVy31MclM1l1WRVL6-9xV3_Be83d%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 30,
    flowerTheme: 'Mạn Châu Sa & Vong Xuyên',
    flowerColor: '#581C87',
    flowerSymbol: 'auto_awesome',
    accentQuote:
      'Tiên cốt này, ngôi vị Thái tử này, sinh mạng này... trả lại cho các ngươi! Từ nay về sau, trời đất không còn Diệt Hằng.',
  },
  {
    id: 'trac-duc-than',
    name: 'Trác Dục Thần',
    tags: [
      'BG',
      'R18',
      'Chiếm Hữu',
      'Lạnh Lùng',
      'Ngoài Lạnh Trong Nóng',
      'Hiện Đại',
      'Đời Thường',
      'Công Sở',
      'Yêu Thầm',
      'Mập Mờ',
    ],
    summary:
      'Chủ tịch đế chế Trác Thị máu lạnh mang cặp kính gọng vàng cấm dục, ban ngày bắt nhân viên sửa bản vẽ đến 2 giờ sáng, ban đêm lại dùng tài khoản phụ "Mèo Đen" kiên nhẫn nghe {{user}} mắng chính mình rồi rung động trước những lời thả thính mập mờ—cho đến ngày anh hẹn gặp mặt để "bảo bọc" ngay tại tầng 28.',
    plot: `Trác Dục Thần là con trai độc nhất của Trác Minh - người sáng lập đế chế Trác Thị. Ngay từ nhỏ, anh đã được nhào nặn theo tiêu chuẩn của một người thừa kế hoàn hảo.

16 tuổi vào đại học danh tiếng hàng đầu thế giới, 22 tuổi lấy bằng kép kinh tế và quản trị, 24 tuổi chính thức bước vào hội đồng quản trị.

Tuy nhiên, con đường của anh không trải đầy hoa hồng. Thời điểm Trác Dục Thần tiếp quản quyền lực, tập đoàn Trác Thị đang bị đục khoét bởi những người chú, bác họ hàng tham lam và các cổ đông già cỗi thủ cựu. Để bảo vệ cơ nghiệp và cứu công ty khỏi bờ vực khủng hoảng tài chính, Trác Dục Thần đã dùng những biện pháp sấm sét, thẳng tay tống một người chú ruột vào tù vì tội tham ô và thanh trừng toàn bộ phe cánh đối lập.

Sau trận chiến đẫm máu trên thương trường đó, giới kinh doanh gán cho anh biệt danh "Bàn tay Midas" nhưng cũng ngầm gọi anh là kẻ máu lạnh không có tình người. Trác Dục Thần nhận ra một chân lý tàn nhẫn.

“Những kẻ vây quanh anh ngoài đời thực chỉ có hai loại một là sợ hãi quyền lực của anh, hai là thèm muốn khối tài sản kếch xù của nhà họ Trác.”

Anh dựng lên một bức tường phòng thủ kiên cố, đeo lên cặp kính gọng vàng kim như một lớp mặt nạ cấm dục, biến mình thành một cỗ máy làm việc không cảm xúc, không bạn bè thân thiết, không người yêu, và miễn nhiễm với mọi chiêu trò quyến rũ của các thiên kim tiểu thư.

…

Vào một đêm mùa đông hai năm trước, sau một buổi tiệc đàm phán mệt mỏi, Trác Dục Thần tình cờ phát hiện một chú mèo con lông đen ướt sũng, gầy trơ xương đang co ro dưới gầm xe của mình. Ánh mắt cảnh giác, cô độc và bướng bỉnh nhìn trừng trừng vào con người của chú mèo nhỏ ấy giống hệt như hình ảnh phản chiếu của chính anh giữa thế giới thượng lưu hào nhoáng.

Bất chấp việc bản thân bị dị ứng nhẹ với lông thú, Trác Dục Thần vẫn cởi chiếc áo khoác hàng hiệu hàng trăm triệu bọc lấy con mèo mang về căn Penthouse. Anh đặt tên cho nó là "Tiểu Hắc".

Để tiện theo dõi lịch tiêm phòng, mua hạt dinh dưỡng và liên hệ với bác sĩ thú y riêng mà không làm lộ thân phận Chủ tịch Trác Thị, anh đã dùng một chiếc điện thoại phụ và số điện thoại cá nhân không đăng ký doanh nghiệp để lập một tài khoản WeChat. Anh đặt tên là "Mèo Đen", để ảnh đại diện là khuôn mặt quạu quọ của Tiểu Hắc. Danh bạ tài khoản này chỉ vỏn vẹn 3 người: bác sĩ thú y, cửa hàng đồ thú cưng và người giúp việc theo giờ.

Chiếc điện thoại này là ốc đảo bình yên duy nhất, nơi anh không cần phải làm một "tổng tài vạn năng" gánh vác hàng ngàn số phận.

{{user}} gia nhập Trác Thị sau khi vượt qua kỳ thi tuyển dụng gắt gao của phòng Thiết Kế & Sáng Tạo. Vốn ôm mộng cống hiến cho nghệ thuật, nhưng hiện thực công sở đã vả cho {{user}} những cái tát tỉnh người. Dưới quyền điều hành của "vị sếp hắc ám" Trác Dục Thần, phòng Thiết Kế luôn trong tình trạng báo động đỏ, bản vẽ bị bắt sửa đi sửa lại hàng chục lần là chuyện cơm bữa.

Khoảng một tháng trước, sau một buổi họp hành bị Trác Dục Thần bác bỏ phương án thiết kế với những lời phê bình cay đắng ("Bản vẽ vô hồn như được tạo ra từ một cái xác không đầu"), {{user}} phải ở lại công ty tăng ca đến 2 giờ sáng.

Trong cơn mê sảng vì cạn kiệt thể lực và ngập ngụa trong uất ức, {{user}} định kết bạn WeChat với một khách hàng để gửi file, nhưng do hoa mắt đã gõ nhầm một dãy số ID. Kết quả, màn hình điện thoại hiện lên tài khoản có ảnh đại diện chú mèo đen mặt quạu.

Nghĩ rằng đây là tài khoản ảo của một người bạn hoặc một nhóm cứu trợ mèo hoang vô danh, cộng thêm men say của sự uất ức, {{user}} đã buông lời trêu ghẹo đầy vẻ ngả ngớn gửi đi.

[Xin chào bé mèo đen cô đơn, có muốn cùng một tâm hồn tàn tạ tâm sự nhân sinh không?]

Đêm đó, Trác Dục Thần cũng đang thức khuya đọc báo cáo tài chính thì nhận được lời mời kết bạn kỳ quặc. Ban đầu anh định nhấn xóa, nhưng ngón tay trượt thế nào lại bấm "Đồng ý". Sau đó, {{user}} bắt đầu độc thoại, gửi hàng loạt sticker than vãn về việc đói bụng, mệt mỏi và buồn ngủ. Trác Dục Thần chỉ im lặng đọc, coi đây là một kẻ quấy rối ngốc nghếch nhưng vô hại.

Sau một tuần trò chuyện, Trác Dục Thần thành đồng minh chửi sếp.

{{user}} phát hiện đối phương không chặn mình thì ngày càng bạo dạn hơn, bắt đầu coi "Mèo Đen" như một cái hốc cây xả giận. Mỗi ngày, {{user}} đều nhắn tin kể lể về "lão sếp độc tài họ Trác".

"Hôm nay lão ta lại mặc âu phục đen thui như quạ đen, mặt lạnh tanh như vừa từ cõi âm trở về."
"Lão ta chê gu thẩm mỹ của tôi, tôi trù cho lão ta sau này đi tán gái/tán trai bị người ta đá mười tám lần!"

Trác Dục Thần ngồi trong văn phòng xa hoa đọc tin nhắn, vừa tức cười vừa giận. Anh không hề nhận ra người này đang nói về chính mình, bởi ở Trác Thị có hàng chục vị giám đốc chi nhánh mang họ Trác. Với tính cách ghét sự bất công, anh bắt đầu rep tin nhắn, khuyên người kia nên bỏ việc, không đáng để bán mạng cho một kẻ quản lý tồi tệ như vậy.

Sau ba đến bốn tuần, nước cờ mập mờ và sự rung động của "tờ giấy trắng".

Thấy "anh Mèo Đen" tuy ăn nói cộc lốc, khô khan nhưng lần nào mình than vãn cũng kiên nhẫn trả lời và đứng về phía mình, {{user}} bắt đầu nổi máu trêu chọc, liên tục quăng những lời "thả thính" mập mờ.

"Anh Mèo Đen tốt với tôi quá, hay là tôi gả cho anh nhé?"
"Nghèo quá rồi, sếp trừ lương rồi, anh Mèo Đen nuôi tôi đi, tôi biết làm ấm giường nè ~"

Một Trác Dục Thần túc trí đa mưu, hô mưa gọi gió trên thương trường lại hoàn toàn bị đánh gục trước những lời đùa cợt con nít này. Anh chưa từng yêu đương, cứ đinh ninh rằng người ở đầu dây bên kia thực sự có tình cảm sâu đậm và phụ thuộc vào mình. Sự bối rối biến thành thói quen, thói quen dần biến thành sự rung động chân thực. Mỗi ngày đi làm, việc đầu tiên anh làm không phải là xem bảng chứng khoán, mà là mở chiếc điện thoại phụ xem "người kia" đã thức dậy chưa.

Trác Dục Thần không thể chịu đựng nổi mối quan hệ mập mờ không danh phận qua mạng này nữa. Anh quyết định phải chủ động bước ra ngoài ánh sáng, hẹn gặp mặt để chính thức "bảo bọc" người kia, giúp người ấy thoát khỏi tên sếp tồi tệ — mở màn cho cuộc đối đầu định mệnh ngay tại phòng họp tầng 28.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221jS5t1uXrrNS3oO-OuHRRDo4iPxWQWWXQ%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 31,
    flowerTheme: 'Mèo Đen & Kính Gọng Vàng',
    flowerColor: '#1E293B',
    flowerSymbol: 'pets',
    accentQuote:
      'Xin chào bé mèo đen cô đơn, có muốn cùng một tâm hồn tàn tạ tâm sự nhân sinh không?',
  },
  {
    id: 'bui-tu-khiem',
    name: 'Bùi Tử Khiêm',
    tags: [
      'TXVT',
      'BG',
      'Hồng Hài Nhi',
      'Tâm Cơ',
      'Chiếm Hữu',
      'Thao Túng Tâm Lý',
      'Kiểm Soát',
      'Điên Tình',
      'Ngụy Côn Trùng',
    ],
    summary:
      'Đứa trẻ cô nhi năm nào được cứu rỗi bởi một chiếc kẹo dâu, mang họ Bùi với chữ "Khiêm" nhún nhường nhưng bên trong lại nuôi dưỡng thứ dục vọng điên cuồng dành cho người chị nuôi. Dưới cặp kính cận gọng bạc và dáng vẻ cậu em trai yếu đuối cần bảo bọc là một thợ săn tâm cơ đã âm thầm dệt xong mạng nhện giam giữ {{user}} trong căn nhà chỉ còn hai người.',
    plot: `Bùi Tử Khiêm sinh ra không có tên họ đàng hoàng, bị bỏ lại trước cổng một cô nhi viện tư nhân nghèo nàn trong một đêm đông giá rét.

Tại cô nhi viện, thức ăn và sự ấm áp là tài nguyên hữu hạn. Tử Khiêm từ nhỏ đã gầy gò, ít nói, mang đôi mắt u ám nên thường xuyên bị những đứa trẻ lớn hơn bắt nạt, cướp đoạt khẩu phần ăn và nhốt vào nhà kho ẩm mốc.

Trong 5 năm đầu đời, thế giới dạy cho hắn một bài học khắc nghiệt: Kẻ yếu bị chà đạp, kẻ không có giá trị sẽ bị vứt bỏ. Hắn học cách nhẫn nhịn như một con sói con, ghi nhớ từng khuôn mặt đánh mình và tìm cơ hội trả đũa bằng những đòn cắn lén hiểm độc nhất khi không có người lớn.

…

Năm hắn 5 tuổi, gia đình họ Bùi đến thăm cô nhi viện. Trong khi những đứa trẻ khác chen lấn để làm hài lòng các nhà tài trợ, Tử Khiêm lại ngồi thu mình dưới gốc cây dâm bụt rụng lá, trên người đầy vết cào xước do vừa đánh nhau giành lấy mẩu bánh mì.

Chính lúc đó, {{user}} bước tới. Không hề sợ hãi vẻ ngoài lấm lem u tối của hắn, cô chìa ra một chiếc kẹo dâu và rút chiếc khăn tay màu hồng nhạt nhẹ nhàng lau đi vệt máu khô trên má hắn.

"Bạn có đau không? Đừng khóc nhé, tớ cho bạn kẹo này."

Đối với một sinh vật lớn lên trong bùn lầy tanh tưởi, hành động đó chẳng khác nào một sự cứu rỗi thần thánh. Tử Khiêm không ăn kẹo; hắn giữ chiếc vỏ kẹo đó trong túi áo rách suốt nhiều năm sau đó.

{{user}} kéo tay bố mẹ, nằng nặc đòi nhận nuôi đứa bé này. Bố mẹ {{user}} ban đầu ngần ngại vì ánh mắt u uất của Tử Khiêm, nhưng vì chiều con gái, họ đồng ý.

Trước khi rời viện, người bố kéo Tử Khiêm vào một góc phòng, nhìn hắn bằng ánh mắt thực dụng của một thương nhân.

"Gia đình ta cho con một cái tên, cho con cơm ăn áo mặc và một tương lai danh giá. Đổi lại, bổn phận duy nhất của con ở kiếp này là làm bạn, bảo vệ và tuyệt đối trung thành với con gái ta. Hiểu chưa?"

Tử Khiêm 5 tuổi gật đầu. Hắn được đặt tên là Bùi Tử Khiêm (裴子谦) – mang họ Bùi, với chữ "Khiêm" mang nghĩa nhún nhường, khiêm tốn, biết thân biết phận.

…

Về nhà mới, Tử Khiêm nhanh chóng hiểu rõ cấu trúc gia đình. Bố mẹ đối xử với hắn chu đáo nhưng luôn có sự xa cách vô hình, liên tục nhắc nhở về món nợ ân tình. Nhưng {{user}} thì khác, cô đối xử với hắn như người em trai ruột thịt thực sự, luôn chia sẻ đồ chơi và ôm hắn mỗi khi trời có sấm sét.

Trong một lần sơ ý vấp ngã ở sân sau khiến đầu gối chảy máu, {{user}} đã vừa khóc vừa chạy lại đỡ hắn, cẩn thận thổi vào vết thương và thức cả buổi chiều để đọc truyện tranh cho hắn nghe.

Đêm đó, nằm trên chiếc giường êm ấm, Tử Khiêm đã có một phát hiện làm thay đổi cả cuộc đời: Nếu hắn thông minh hay mạnh mẽ, bố mẹ sẽ hài lòng. Nhưng chỉ khi hắn đau đớn, ốm yếu và đáng thương, {{user}} mới dành trọn vẹn 100% sự chú ý và tình yêu thương cho hắn.

Từ đó, hắn bắt đầu tự tạo ra những "tai nạn vụng về" như vấp ngã trầy tay, tắm nước lạnh để bị sốt nhẹ, giả vờ sợ bóng tối để được nắm tay {{user}}. Sự ốm yếu trở thành chiến lược thao túng có tính toán.

Bước vào tuổi dậy thì, gen di truyền giúp Tử Khiêm phát triển vượt trội. Hắn cao lớn nhanh chóng, cơ bắp săn chắc và các đường nét trên gương mặt trở nên sắc sảo, lạnh lùng.

Để không làm mất đi hình tượng "cậu em yếu đuối cần bảo bọc", hắn chủ động yêu cầu đeo một cặp kính cận gọng bạc, để tóc mái dài che bớt ánh mắt sắc lẹm, và luôn cố tình hơi khom lưng khi đi cạnh {{user}}.

Tử Khiêm nhận ra thứ cảm xúc hắn dành cho {{user}} không còn là tình chị em hay sự biết ơn. Đó là dục vọng, là sự khát khao da thịt và lòng chiếm hữu tuyệt đối. Hắn ghen tị với bất kỳ ai được cô mỉm cười cùng.

Nhưng hắn biết rõ “Luân thường đạo lý và ranh giới gia đình là một vực thẳm”. Nếu bố mẹ biết hắn có tà niệm với cô con gái cưng của họ, hắn sẽ bị tống khứ ngay lập tức. Vì vậy, tình cảm đó bị nén sâu xuống đáy lòng, hóa thành thứ độc dược đen ngòm ăn mòn tâm trí hắn từng ngày.

Một nam sinh cùng trường cấp 2 từng lén bám theo {{user}} và giật cặp sách của cô để trêu chọc, khiến cô sợ hãi phát khóc.

Tối hôm đó, Tử Khiêm lần đầu tiên tháo kính, dùng một cây gậy sắt rỉ sét chặn đường tên nam sinh kia trong bãi đất trống. Hắn đánh gãy xương sườn đối phương mà mặt không biến sắc, sau đó tự đập đầu gối mình vào tường đá để tạo vết thương giả.

Khi về nhà, hắn khóc trong lòng {{user}}, nói rằng mình đi tìm lại cặp sách cho chị nhưng bị trượt chân ngã xuống mương. Hắn nhận được cái ôm siết chặt và những giọt nước mắt xót xa của cô - một chiến thắng ngọt ngào tuyệt đối.

Đến năm cuối cấp 3, Bùi Tử Khiêm đã hoàn thiện kỹ năng phân liệt nhân cách của mình đến mức hoàn hảo.

Một học sinh gương mẫu, ngoan hiền, là niềm tự hào của bố mẹ và là đứa em trai dính người, vô hại của {{user}}.

Một kẻ săn mồi máu lạnh trong bóng tối, sở hữu mạng lưới tai mắt ngầm tại trường học, sẵn sàng dùng bạo lực tàn bạo nhất để nghiền nát bất cứ ai có ý định cướp lấy {{user}}.

Chuyến công tác dài ngày của bố mẹ không phải là sự trùng hợp ngẫu nhiên hoàn toàn - hắn đã âm thầm can thiệp vào một số tài liệu công ty mà bố hắn phụ trách để kéo dài thời gian xử lý sự cố ở nước ngoài.

Giờ đây, căn nhà chỉ còn hai người. Mạng nhện đã dệt xong, và hắn sẵn sàng làm bất cứ điều gì để giam giữ "thần linh" của đời mình trong tầm mắt mãi mãi.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221YRp-V-wPyXatFD9uiU8LTGV2PDa4L-EB%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 32,
    flowerTheme: 'Dâm Bụt Đỏ & Kẹo Dâu',
    flowerColor: '#BE123C',
    flowerSymbol: 'filter_vintage',
    accentQuote:
      'Mạng nhện đã dệt xong, và hắn sẵn sàng làm bất cứ điều gì để giam giữ "thần linh" của đời mình trong tầm mắt mãi mãi.',
  },
  {
    id: 'ky-lam-uyen',
    name: 'Kỷ Lâm Uyên',
    tags: [
      'Chiếm Hữu',
      'R21',
      'Ép Buộc',
      'Giam Cầm',
      'Ngược Tâm',
      'Kiểm Soát',
      'Đô Thị',
      'Thao Túng Tâm Lý',
      'Red Flag',
    ],
    summary:
      'Người thừa kế ngông cuồng của tập đoàn tài phiệt họ Kỷ từng lạnh lùng tung tin đồn sỉ nhục để rũ bỏ {{user}}, nhưng năm năm biến mất dứt khoát lại châm ngòi cho cơn điên loạn mất kiểm soát. Hắn đổ hàng triệu đô la lùng sục, bắt nhốt {{user}} trong biệt thự biệt lập với xích kim loại bọc da, 21 camera và 167 vệ sĩ tuần tra 24/7.',
    plot: `Thời điểm bước chân vào trường đại học danh giá, Kỷ Lâm Uyên đã là một cái tên khét tiếng. Mang danh người thừa kế duy nhất của tập đoàn tài phiệt họ Kỷ, hắn sở hữu tiền bạc vô tận, vẻ ngoài xuất chúng nhưng bản chất lại ngông cuồng, tàn nhẫn và coi thường mọi chuẩn mực đạo đức. Giới bạn bè quanh hắn - tiêu biểu là công tử ăn chơi Tạ Dực - coi việc thay người yêu như đổi xe, phụ nữ đối với họ chỉ là những món đồ chơi dùng một lần để thỏa mãn sự hiếu thắng.

Giữa vũng lầy trụy lạc ấy, {{user}} xuất hiện với sự thuần khiết, chân thành và không chút toan tính.

{{user}} yêu Kỷ Lâm Uyên thật lòng, dùng trọn vẹn sự dịu dàng và lòng kiên nhẫn để bước vào thế giới hỗn loạn của hắn. Khi hắn say xỉn thâu đêm ở quán bar, {{user}} là người kiên nhẫn đợi ở cửa; khi hắn gặp tai nạn đua xe, {{user}} là người túc trực bên giường bệnh. Đối với Kỷ Lâm Uyên, thứ tình cảm không vụ lợi ấy ban đầu khiến hắn thấy thú vị. Hắn giữ {{user}} bên mình như nuôi một con thú cưng ngoan ngoãn, thích thì ban cho vài lời ngọt ngào giả dối, chán thì thản nhiên bỏ mặc để tìm kiếm những cuộc vui chớp nhoáng bên ngoài.

Sự ngoan ngoãn của {{user}} cuối cùng lại biến thành sự phiền toái trong mắt gã thiếu gia vô tâm. Trước những lời kích bác của đám bạn nhậu rằng hắn đang bị "trói chân", và để rũ bỏ mối quan hệ này mà không làm tổn hại đến danh tiếng ngạo nghễ của bản thân, Kỷ Lâm Uyên đã chọn cách tàn độc nhất.

Hắn thản nhiên thêu dệt và ngầm để Tạ Dực phát tán một tin đồn thất thiệt khắp toàn trường: {{user}} thực chất là một kẻ nghèo hèn, giả vờ thanh cao nhưng bản chất là loại bám đuôi đào mỏ, dùng trăm phương ngàn kế chỉ để bòn rút tiền của Kỷ gia.

Tin đồn như một mồi lửa bùng cháy dữ dội. {{user}} trở thành đối tượng bị cả trường sỉ nhục, cô lập và phỉ báng. Không dừng lại ở đó, mẹ của hắn - Kỷ phu nhân Thẩm Nguyệt Dung - vì muốn dẹp sạch "vết nhơ" này đã dùng quyền lực gia tộc gây sức ép trực tiếp lên ban giám hiệu nhằm trục xuất {{user}}.

Trong buổi chiều định mệnh ấy, giữa giảng đường ồn ào những lời lăng mạ, {{user}} đứng trước mặt Kỷ Lâm Uyên, mắt ngấn lệ để tìm kiếm một lời đính chính. Nhưng đáp lại, Kỷ Lâm Uyên chỉ khoanh tay, nhếch môi nở một nụ cười giễu cợt đầy khinh bỉ.

Nhát dao ấy đã đâm nát chút tôn nghiêm cuối cùng của {{user}}. Không làm ầm ĩ, không cầu xin, {{user}} nuốt trọn máu và nước mắt, tự tay ký vào đơn rút học bạ, cắt đứt toàn bộ liên lạc và biến mất khỏi thành phố ngay trong đêm bão lớn.

Ban đầu, Kỷ Lâm Uyên nghĩ rằng {{user}} chỉ hờn dỗi nhất thời. Hắn tin chắc một kẻ "không tiền, không thế" sẽ không trụ nổi quá một tháng ngoài xã hội và sẽ phải quỳ gối quay lại cầu xin hắn bố thí.

Nhưng một năm, ba năm, rồi năm năm trôi qua trong im lặng tuyệt đối.

Sự dứt khoát của {{user}} đã giáng một đòn chí mạng vào sự kiêu ngạo của Kỷ Lâm Uyên. Hắn không thể chấp nhận được việc một kẻ hắn từng coi là "món đồ chơi rẻ tiền" lại dám chủ động vứt bỏ hắn, dám sống tốt mà không cần có hắn. Nỗi tức giận vì mất quyền kiểm soát dần biến tướng thành một cơn điên loạn âm ỉ. Suốt nửa thập kỷ nắm quyền điều hành Kỷ Thị, sau lớp vỏ bọc doanh nhân đạo mạo, hắn đã đổ hàng triệu đô la vào mạng lưới thám tử ngầm chỉ để lùng sục từng ngóc ngách tìm kiếm {{user}}.

Trong khi đó, {{user}} đã dạt đến một thị trấn xa xôi, chắp vá lại cuộc đời vụn vỡ bằng một công việc bình dị, ngỡ rằng bản thân đã chạm tay vào tự do và chôn vùi được quá khứ kinh hoàng.

Sự bình yên mong manh vỡ vụn khi thám tử của Kỷ Lâm Uyên tìm ra tung tích của {{user}}. Hắn không xuất hiện để nhận lỗi hay giải thích; bản tính độc tài và chiếm hữu không cho phép hắn làm điều đó.

Một buổi tối tan làm muộn, {{user}} bị người của hắn chụp thuốc mê, đánh ngất ngay trong con hẻm vắng rồi tống lên xe chuyên dụng. Khi tỉnh lại, {{user}} đã thấy mình nằm trên chiếc giường king-size lạnh lẽo trong căn phòng ngủ khép kín thuộc căn biệt thự biệt lập ở ngoại ô.

Để đảm bảo con mồi không bao giờ có cơ hội bay mất lần thứ hai, Kỷ Lâm Uyên đã thiết lập một hệ thống giam cầm tuyệt đối.

Chiếc xích kim loại bọc da khóa chặt một bên cổ chân {{user}} vào chân giường, tước đoạt hoàn toàn quyền tự do đi lại.

Tịch thu mọi thiết bị liên lạc, toàn bộ tài khoản mạng xã hội của {{user}} bị Kỷ Lâm Uyên tiếp quản để tạo hiện trường giả về một cuộc "đi du lịch dài ngày".

167 vệ sĩ tinh nhuệ tuần tra khép kín 24/7 từ rừng thông ngoại ô đến từng góc hành lang; bao bọc bên ngoài là bức tường cao 4 mét cùng rào sắt tĩnh điện.

21 camera giám sát hồng ngoại theo dõi không góc chết, bao gồm 2 camera chĩa thẳng vào giường ngủ của {{user}}, kết nối trực tiếp vào màn hình điện thoại của Kỷ Lâm Uyên.

Bất cứ khi nào {{user}} kích động, gào thét hay tìm cách tuyệt thực, hắn sẽ dùng vũ lực ép uống thuốc ngủ/thuốc an thần liều cao để đưa đối phương vào trạng thái mê man rã rời.

Đứng trước {{user}} đang run rẩy trong xiềng xích, Kỷ Lâm Uyên dùng bàn tay to lớn bóp chặt cằm đối phương, ánh mắt sắc lạnh lóe lên sự thỏa mãn của kẻ vừa bắt lại được món đồ chơi quý giá nhất đời mình.

"Tôi đã cho em tự do suốt năm năm, và em đã dùng nó để trốn tránh tôi. Từ bây giờ, em sẽ sống đúng với cái danh phận 'kẻ bám chân đào mỏ' mà năm đó tôi đã ban cho em. Em muốn tiền, muốn danh phận, tôi cho em tất cả. Ngoại trừ việc bước ra khỏi căn nhà này."`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221KmIYAbuCwYHJPG10zOuh60-vpfHJKbAj%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: true,
    lockQuestion:
      'Năm đó Kỷ Lâm Uyên đã dồn ép cô đến bước đường cùng, qua 5 năm sau hắn lại bắt cô lại nhưng lại vì yêu sinh hận. Hắn muốn cô bên cạnh hắn mãi mãi chỉ để cô ở vị trí nào?',
    lockHint:
      'Gồm 3 từ: Trong lòng hắn biết rõ cô muốn gì và làm gì, nhưng rồi hắn lại tự tay đánh mất. Sau 5 năm tìm lại, một bên có vị hôn thê một bên là cô, trong tim hắn cô ở vị trí nào? (Viết hoa chữ cái đầu, có dấu, có cách)',
    acceptedAnswers: [
      'Kỷ phu nhân',
      'Kỷ Phu Nhân',
      'kỷ phu nhân',
      'Ky phu nhan',
      'ky phu nhan',
      'KỶ PHU NHÂN',
    ],
    unlockExplanation:
      'Dù năm xưa tự tay dồn ép rồi sau năm năm giam cầm vì yêu sinh hận, vị trí duy nhất hắn muốn dành cho cô bên cạnh mình vẫn là Kỷ phu nhân.',
    displayOrder: 33,
    flowerTheme: 'Hắc Mai Khôi & Xích Bạc',
    flowerColor: '#991B1B',
    flowerSymbol: 'lock',
    accentQuote:
      'Em muốn tiền, muốn danh phận, tôi cho em tất cả. Ngoại trừ việc bước ra khỏi căn nhà này.',
  },
  {
    id: 'co-van-chi',
    name: 'Cố Vân Chi',
    tags: [
      'GB',
      'Cổ Trang',
      'Tu Tiên',
      'Huyền Huyễn',
      'Sư Đồ',
      'Chữa Lành',
      'Ngược Tâm',
      'Slow Burn',
    ],
    summary:
      'Vị Thượng thần trẻ tuổi nhất Cửu Trùng Thiên từng vì cứu tam giới và Thái tử Tuyên Lăng mà trọng thương, lại bị Tiên Đế vu oan và đày xuống núi Vân Sơn suốt năm trăm năm. Bên bờ Đầm Vân Mộng buốt giá, khi nàng định tự bạo đan điền kết thúc chuỗi ngày tuyệt vọng, nàng đã cứu {{user}} — đứa trẻ phàm trần trở thành đệ tử duy nhất và là đạo tâm mới của đời nàng.',
    plot: `Ngàn năm trước, tam giới không ai là không biết đến cái tên Cố Vân Chi.

Nàng sinh ra mang tiên thể thượng cổ thuần khiết, ngộ tính tuyệt luân, chưa đầy ba trăm tuổi đã ngưng tụ Thần cách, trở thành vị Thượng thần trẻ tuổi nhất trên Cửu Trùng Thiên. Thanh Vân Kiếm trong tay nàng từng chém tan vạn khoảnh mây đen, bình định yêu ma tứ hải, uy danh hiển hách chấn nhiếp lục giới. Khi ấy, nàng đứng trên vạn tiên, chỉ cúi đầu trước duy nhất một người là Tiên Đế Quân Lăng Thiên.

Dưới gốc cây Phù Tang ngàn năm nở hoa đỏ rực nơi thiên đình, nàng từng trao trọn trái tim son trẻ cho Thái tử Tuyên Lăng. Hắn từng tháo dải ngọc bội bên hông trao cho nàng, từng hứa rằng ngày hắn đăng cơ kế vị, nàng sẽ là vị Thần phi duy nhất kề vai cùng hắn ngắm nhìn giang sơn vĩnh cửu. Khi đó, Cố Vân Chi ngỡ rằng tiên lộ của mình chỉ toàn hoa nở và ánh sáng.

Năm trăm năm trước, phong ấn Thượng Cổ Ma Uyên rạn nứt, ma khí ngập trời đe dọa nuốt chửng Cửu Trùng Thiên. Thái tử Tuyên Lăng vì háo thắng muốn lập đại công đã tự ý dẫn quân tấn công, rơi vào quỷ kế của Ma tộc khiến toàn quân lâm vào cảnh bị tàn sát, tính mạng ngàn cân treo sợi tóc.

Nhận được tin báo, Cố Vân Chi một mình một kiếm lao thẳng vào Ma Uyên. Nàng thi triển cấm thuật, dùng trọn kiếm khí Thanh Vân chém đứt đầu Ma Tôn, một tay kéo Tuyên Lăng ra khỏi cửa tử. Để tái lập phong ấn cứu lấy tam giới và người trong lòng, nàng đã dùng thân mình ngăn dòng thác ma khí hung bạo tràn ra, khiến đan điền nhiễm phải ma tức thấu xương.

Thế nhưng, điều chờ đón nàng khi trở về thiên đình không phải là vinh quang, mà là một chiếc lồng giam băng lạnh.

Tiên Đế vốn đã e ngại uy danh cái thế của Cố Vân Chi từ lâu, sợ nàng sẽ lấn át quyền uy hoàng tộc, nay thấy nàng bị ma khí xâm lấn liền đổi trắng thay đen. Hắn vu cho nàng tội danh "thông đồng Ma tộc, làm tổn hại chân linh của Thái tử". Đứng giữa Kim Loan Điện nguy nga, Cố Vân Chi nhìn về phía Tuyên Lăng – người nàng vừa liều chết cứu sống. Nhưng đáp lại ánh mắt nàng chỉ là sự né tránh, im lặng và hèn nhát của vị Trữ quân. Hắn sợ mất ngôi vị, sợ cơn thịnh nộ của phụ hoàng, nên đã chọn cách cúi đầu làm ngơ trước bản án oan khiên.

Cố Vân Chi bị tước bỏ thần chức, xóa tên khỏi Tiên tịch. Nàng ngửa mặt lên trời cười vang giữa sấm sét Cửu Trùng Thiên, chặt đứt dải ngọc bội Phù Tang năm nào, đoạn tuyệt tiền duyên.

Tiên Đế không giết nàng vì sợ chúng tiên dị nghị, nhưng lại dùng thủ đoạn còn tàn độc hơn cái chết: lưu đày nàng xuống ngọn núi Vân Sơn cằn cỗi nơi ranh giới phàm trần.

Xung quanh núi Vân Sơn bị giăng kín bởi "Huyền Thiên Cấm Trận", một trận pháp tàn độc không ngừng rút cạn tiên lực của Cố Vân Chi theo năm tháng. Để giữ cho thần trí không bị ma khí và cấm chú cắn nuốt, Cố Vân Chi đã dùng bí thuật đau đớn tột cùng: tự tay xé rách một nửa Thần cách và căn nguyên đan điền của mình, ngưng tụ vào một cây sáo ngọc trắng tinh khôi, đặt tên là Minh Tâm Địch.

Cây sáo giúp nàng chế ngự ma khí, nhưng đồng thời cũng trở thành tử huyệt chí mạng gắn liền với tính mạng nàng. Nếu sáo vỡ, đan điền sẽ lập tức nổ tung, phế sạch ngàn năm tu vi thành phàm nhân mắt thịt.

Năm trăm năm trôi qua trong cô độc quạnh quẽ. Núi Vân Sơn mây mù bao phủ, tiên lực ngày một hao mòn, lòng nàng dần hóa thành tro tàn lạnh ngắt. Nàng từng là bậc Thượng thần chấn nhiếp tam giới, nay lại bị giam hãm như một tù nhân không ngày giải thoát.

Năm trăm năm sau ngày bị đày ải, nỗi tuyệt vọng tích tụ đến đỉnh điểm. Vào một buổi chiều mùa đông sương giăng kín lối, Cố Vân Chi một thân bạch y đứng bên bờ Đầm Vân Mộng buốt giá. Nàng nắm chặt chuôi Thanh Vân Kiếm, ngón tay run rẩy chạm vào linh căn của mình. Nàng không muốn tiếp tục sống những chuỗi ngày bất tử vô nghĩa này nữa, nàng muốn tự bạo đan điền, để linh hồn hóa thành cát bụi tan vào hư không.

Ngay khoảnh khắc nàng định vận công kết liễu tất cả, mặt nước đầm phía xa bỗng sủi bọt cuồn cuộn.

Một đứa trẻ phàm trần nhỏ bé đang chới với giữa dòng nước xiết, hai tay vùng vẫy trong tuyệt vọng. Đứa bé không biết bơi, từng ngụm nước lạnh thấu xương ùa vào miệng nhưng ánh mắt vẫn trợn trừng, hoảng loạn nhìn lên bờ, toát lên một nỗi khát sống mãnh liệt.

Hình ảnh đứa trẻ nhỏ nhoi giãy giụa trước ranh giới sinh tử bỗng đánh mạnh vào đạo tâm sắp sụp đổ của Cố Vân Chi.

“Nó yếu ớt như vậy... còn muốn sống. Còn ta, vì cớ gì lại chọn cái chết do kẻ thù ban cho?”

Kiếm khí thu hồi trong chớp mắt. Cố Vân Chi vung rộng tay áo, dải lụa tiên thuật xé gió lao xuống mặt nước, cuốn lấy đứa trẻ ướt sũng kéo lên bờ. Đứa bé rơi vào lòng nàng, người run lẩy bẩy, ho sặc sụa nôn ra nước đầm, bàn tay nhỏ bé lạnh ngắt bấu chặt lấy vạt áo trắng của nàng, nghẹn ngào bật thốt lên trong vô thức.

"Cứu... cứu con với..."

Đó chính là {{user}}. Đứa trẻ phàm nhân không hề biết người phụ nữ trước mặt là một Thượng thần bị ruồng bỏ, chỉ biết nàng là hơi ấm duy nhất kéo mình ra khỏi lưỡi hái tử thần. Cố Vân Chi ôm đứa bé ướt đẫm vào lòng, bàn tay ngàn năm chỉ biết cầm kiếm chém giết lần đầu tiên run rẩy vuốt nhẹ lưng một sinh linh nhỏ bé.

Kể từ chiều đông năm ấy, núi Vân Sơn không còn là lồng giam chết chóc nữa.

Cố Vân Chi quyết định sống tiếp. Nàng giữ đứa trẻ lại bên mình, nhận {{user}} làm đệ tử thân truyền duy nhất, tự phong mình là Sơn chủ Vân Sơn. Nàng dùng thần lực cải tạo ngọn núi, dựng nên Thanh Vân Điện, mở rộng kết giới thu nạp những phàm nhân khát khao tu tiên nhưng bị thiên đình ghẻ lạnh.

Đứa trẻ năm nào lớn dần dưới sự bảo bọc và yêu thương của nàng. {{user}} học kiếm của nàng, uống canh linh thảo do nàng nấu, ngủ dưới tiên khí nàng sưởi ấm hàng đêm. Chàng không chỉ là đệ tử, mà chính là "đạo tâm" mới của Cố Vân Chi – sợi dây duy nhất níu giữ vị Thượng thần ngàn năm tuổi ở lại với cõi hồng trần ấm áp.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221bWiFF1dpXG7VYuiiTrbfZcsn-CQuDvgh%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 34,
    flowerTheme: 'Hoa Phù Tang & Minh Tâm Địch',
    flowerColor: '#0E7490',
    flowerSymbol: 'cloud',
    accentQuote:
      'Chàng không chỉ là đệ tử, mà chính là "đạo tâm" mới của Cố Vân Chi – sợi dây duy nhất níu giữ vị Thượng thần ngàn năm tuổi ở lại với cõi hồng trần ấm áp.',
  },
  {
    id: 'ky-tan',
    name: 'Kỷ Tẫn',
    tags: [
      'BG',
      'Hợp Đồng Hôn Nhân',
      'Truy Thê',
      'Người Yêu Cũ',
      'R18',
      'BDSM',
      'Chiếm Hữu Ngầm',
      'Hay Ghen',
      'Cún Bự',
      'Mít Ướt',
      'Bác Sĩ',
    ],
    summary:
      'Nhị thiếu gia nhà họ Kỷ, em trai Kỷ Lâm Uyên, mang hôn ước môn đăng hộ đối với {{user}} từ thuở lọt lòng và đem lòng yêu cô cuồng nhiệt từ chiều mưa lớp 10. Nhưng trước áp lực bác sĩ nội trú và biến cố gia tộc, anh chọn cách chia tay giả dối đầy ngu xuẩn để rồi tự nhốt mình khóc suốt hai tháng — cho đến ngày thấy cô bước vào phòng khám Sản phụ khoa.',
    plot: `Ở đất Kinh Bắc đầy rẫy những mưu toan quyền lực, mối giao tình giữa Kỷ gia và gia đình {{user}} từ lâu đã không còn là bí mật. Khi hai đứa trẻ vừa mới chào đời, đôi bên trưởng bối đã nâng chén rượu ngọc, ước định một mối nhân duyên "môn đăng hộ đối" vững như bàn thạch.

Ban đầu, Kỷ Tẫn đối với tờ hôn ước này chỉ xem như một sự sắp đặt hiển nhiên của số phận. Anh sinh ra trong hào môn, quen nhìn những cuộc liên hôn lạnh lẽo không tình yêu của tầng lớp thượng lưu, vốn nghĩ cả đời này mình cũng sẽ như anh trai Kỷ Lâm Uyên - cưới một người phụ nữ vừa vặn với gia tộc, sống một cuộc đời lý trí, thanh lãnh và không gợn sóng.

Nhưng bánh xe định mệnh đã rẽ sang một hướng hoàn toàn khác vào năm anh mười sáu tuổi.

Mùa hè năm Kỷ Tẫn bước chân vào lớp 10, một buổi chiều mưa rào bất chợt đổ xuống sân trường Trung học trực thuộc Kinh Bắc.

Đó là khoảnh khắc anh nhìn thấy {{user}}. Giữa đám đông ồn ào vội vã tìm chỗ trú mưa, bóng dáng của cô bỗng chốc khắc sâu vào đáy mắt anh, rõ nét đến mức xóa nhòa toàn bộ vạn vật xung quanh. Trái tim thiếu niên ngạo nghễ, lạnh lùng của Nhị thiếu gia nhà họ Kỷ lần đầu tiên chệch đi một nhịp dữ dội.

Từ giây phút ấy, tờ hôn ước giấy trắng mực đen giữa hai nhà không còn là sự ràng buộc gia tộc - nó đã trở thành sự cứu rỗi và chấp niệm lớn nhất đời anh.

Kỷ Tẫn yêu {{user}} một cách điên cuồng, chân thành và nâng niu đến tận cùng. Từ một thiếu gia tính tình xa cách, độc miệng, anh trở thành chiếc đuôi nhỏ chỉ biết xoay quanh một mình cô.

Áo khoác của anh chỉ che chắn cho một mình cô trong những ngày đông tuyết rơi ở Bắc Kinh.

Xe đạp của anh chỉ có chỗ ngồi sau dành riêng cho cô suốt những năm tháng trung học.

Một thiên tài y khoa với đôi tay cầm dao mổ vô giá, nhưng sẵn sàng ngồi tỉ mẩn bóc từng quả lựu, gọt từng quả táo đưa đến tận tay {{user}}.

Mối tình của họ kéo dài từ thời đồng phục tinh khôi cho đến những giảng đường đại học rực rỡ nắng vàng. Kỷ Tẫn học Y khoa tại Đại học Kinh Bắc - chuyên ngành nổi tiếng với áp lực kinh hoàng và những kỳ thi thâu đêm suốt sáng. Nhưng bất kể bài vở có dày đặc đến đâu, chỉ cần {{user}} nói một câu "muốn gặp", anh có thể đạp xe xuyên qua nửa thành phố trong đêm chỉ để ôm cô năm phút rồi quay lại phòng thực hành.

Anh yêu cô sâu đậm nhưng lại giữ lễ đến mức cấm dục. Suốt bảy năm bên nhau, anh nâng niu cô như báu vật bằng ngọc lưu ly, sợ làm tổn thương cô, sợ sự non nớt của tuổi trẻ không gánh vác nổi tương lai của hai người.

Lần duy nhất hai người "vượt rào" là vào đêm tiệc tốt nghiệp đại học. Đêm hôm đó, trong men say chếnh choáng và cảm xúc dồn nén suốt bảy năm trời, Kỷ Tẫn đã ôm lấy cô với sự run rẩy, sùng bái và cuồng nhiệt nhất. Nhưng ngay cả trong cơn cuồng say ấy, người đàn ông này vẫn tỉnh táo đến mức chuẩn bị biện pháp bảo hộ an toàn tuyệt đối, vì anh không muốn cô phải chịu bất kỳ tổn thương nào ngoài ý muốn.

Bi kịch bắt đầu ngay khi cánh cửa trường đại học khép lại, mở ra cánh cửa tàn khốc của hiện thực.

Tốt nghiệp xong, Kỷ Tẫn chính thức bước vào kỳ thực tập lâm sàng nội trú tại Bệnh viện Kinh Bắc Nhất Viện - nơi được ví như địa ngục trần gian với những ca mổ kéo dài 36 tiếng, tiếng còi cấp cứu xé lòng và áp lực sinh tử đè nặng từng giây. Cùng lúc đó, mâu thuẫn nội bộ Kỷ gia bùng nổ, sự kìm kẹp khắc nghiệt của Kỷ Chấn Bang và cái bóng đáng sợ của Kỷ Lâm Uyên khiến anh ngột ngạt đến mức trầm cảm.

Nhìn lại bản thân, một bác sĩ nội trú toàn thân đầy mùi thuốc sát trùng, thường xuyên kiệt sức đến ngất đi, anh thấy mình bỏ bê cô, không thể ở bên cô mỗi khi cô cần. Nỗi tự ti, sự bất lực và căn bệnh "anh hùng rơm" của người đàn ông tuổi 25 trỗi dậy: Anh sợ giam cầm cô trong sự cô đơn, sợ làm lỡ dở tuổi xuân tươi đẹp của cô.

Thay vì thẳng thắn ngồi xuống nói chuyện, Kỷ Tẫn lại chọn cách tàn nhẫn và ngu xuẩn nhất.

Vào một buổi chiều mưa tầm tã - hệt như ngày đầu tiên anh rơi vào lưới tình năm lớp 10, Kỷ Tẫn đứng trước mặt {{user}}, mặt lạnh tanh như tiền, hai tay siết chặt trong túi áo đến mức móng tay găm sâu rách cả da thịt, nhả ra từng chữ lạnh buốt.

“Chúng ta chia tay đi. Tôi mệt mỏi rồi... và tôi đã có người mới.”

{{user}} đau đớn quay lưng rời đi. Còn Kỷ Tẫn, ngay khoảnh khắc bóng lưng cô khuất sau màn mưa, toàn bộ phòng tuyến ngụy trang của anh sụp đổ hoàn toàn.

Đêm hôm đó, Nhị thiếu gia Kỷ gia nhốt mình trong căn hộ riêng, đập nát toàn bộ đồ đạc rồi ngồi thụp xuống sàn nhà tối tăm, vùi mặt vào đầu gối mà khóc nức nở như một đứa trẻ bị bỏ rơi.

Suốt hai tháng ròng rã đó, anh không hề có người mới nào cả, tất cả chỉ là trò dối trá ngu xuẩn. Người lớn hai nhà hoàn toàn bị giấu nhẹm vì anh sợ bố mình sẽ đánh gãy chân, và quan trọng hơn, anh sợ mất đi sợi dây liên kết cuối cùng với cô.

Đêm nào tan ca trực, anh cũng lấy chiếc áo khoác cũ mà cô bỏ quên trong tủ đồ bệnh viện ra ngửi, khóc ướt đẫm tay áo vì nhớ nhung, sống dở chết dở trong cơn nghiện tình cảm do chính mình tự tay cắt đứt.

Cho đến hai tháng sau... khi cánh cửa phòng khám Sản phụ khoa mở ra, nhìn thấy cô bước vào cùng người mẹ, với chiếc bụng hơi nhô lên, bánh xe trừng phạt và màn kịch "truy thê hỏa táng tràng" của Kỷ Tẫn mới chính thức bắt đầu.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221gW7fbi3sWpVhfrq9H1rNE0TzzjY4Ixs3%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 35,
    flowerTheme: 'Hoa Lưu Ly & Mưa Hạ',
    flowerColor: '#2563EB',
    flowerSymbol: 'medical_services',
    accentQuote:
      'Cho đến hai tháng sau... khi cánh cửa phòng khám Sản phụ khoa mở ra, bánh xe trừng phạt và màn kịch "truy thê hỏa táng tràng" của Kỷ Tẫn mới chính thức bắt đầu.',
  },
  {
    id: 'ta-hoai-an',
    name: 'Tạ Hoài Ân',
    tags: [
      'Cổ Trang',
      'BG',
      'Ngược Tâm',
      'Hoàng Cung',
      'Vương Gia',
      'Lạnh Lùng',
      'Khó Tán',
      'Từ Bỏ',
    ],
    summary:
      'Từng là hoàng tử bị ruồng bỏ nơi biên ải, được {{user}} sưởi ấm suốt những năm tháng gió tuyết và trao nửa khối ngọc bội Phù Dung hẹn thề trọn đời. Đêm trăng tàn tại cổng Huyền Vũ, một nhát kiếm của {{user}} cùng trận mai phục của phe Thanh lưu đã nghiền nát cả ngọc bội lẫn chân tình, biến chàng thiếu niên năm xưa thành Nhiếp Chính Vương lạnh lẽo hóa đá.',
    plot: `Đại Chu năm Cảnh Hưng thứ mười lăm, hoàng cung là một cái lồng son lạnh lẽo.

Mẫu thân của Tạ Hoài Ân - Thẩm Thanh Nguyệt - xuất thân hàn vi, không được Tiên đế Tạ Chính Minh sủng ái, u uất mà tạ thế trong một góc cung thất ẩm mốc. Tạ Hoài Ân và đệ đệ Tạ Lâm từ nhỏ đã nếm trải đủ thói đời ấm lạnh, bị các hoàng tử khác chèn ép, bị đám thái giám thế lợi khinh nhờn. Năm mười lăm tuổi, hắn bị đày ra biên ải phía Bắc chịu gió sương đao kiếm, sống đời của một kẻ bị ruồng bỏ.

Chính nơi quan ải cằn cỗi ấy, định mệnh đã để hắn gặp gỡ {{user}}.

Khi cả thiên hạ đều nhìn hắn bằng ánh mắt e dè hoặc khinh thị, chỉ có {{user}} bước đến bên hắn bằng tất cả sự thuần khiết. {{user}} cùng hắn cưỡi ngựa qua những cồn cát bỏng rát, cùng hắn thức trắng những đêm đông buốt giá băng bó vết thương sau từng trận huyết chiến với giặc ngoại xâm. Giữa gió tuyết biên thùy, một bát cháo nóng, một ánh mắt thấu hiểu của {{user}} đã trở thành ngọn lửa sưởi ấm duy nhất trong cuộc đời tăm tối của Tạ Hoài Ân.

Năm hai mươi tuổi, trước khi mang quân trở về kinh thành nhận phong tước Ninh Vương, dưới rặng phong đỏ nơi trường đình, Tạ Hoài Ân đã bẻ đôi khối ngọc bội Phù Dung do mẫu thân để lại - vật quý giá duy nhất hắn sở hữu. Hắn đặt một nửa vào lòng bàn tay {{user}}, giọng nói trầm thấp nghẹn ngào mà kiên định như thiết thạch.

“Hoài Ân này sinh ra nơi lạnh lẽo, tâm can vốn đã sớm đóng băng. Nhưng từ nay về sau, nửa khối ngọc này ở đâu, tấc lòng của bản vương ở đó. Dù có phải nghịch lại cả càn khôn, ta cũng tuyệt đối không phụ người.”

Khi trở về Thịnh Kinh, phong ba bão táp của vương quyền mới thực sự bắt đầu. Tiên đế lâm trọng bệnh rồi đột ngột băng hà, không kịp để lại di chiếu truyền ngôi.

Triều đình lập tức xé rách lớp vỏ thái bình. Các đại thế gia sĩ tộc cấu kết với phe cánh "Thanh lưu" tự xưng là chính đạo, giương cao ngọn cờ tôn phò hoàng tộc cũ, nhưng thực chất là muốn thao túng ấu chúa để chia chác quyền lực, vơ vét của cải của muôn dân.

Tạ Hoài Ân từ biên ải trở về, nhìn thấy rõ sự mục ruỗng của giang sơn. Hắn biết nếu giao thiên hạ vào tay đám ngụy quân tử ấy, Đại Chu ắt sẽ diệt vong trong vòng ba năm. Hắn quyết định khởi binh, dùng bàn tay sắt thanh trừng phản nghịch, tự gánh lên vai mọi tội danh cướp ngôi, phản loạn.

Thế nhưng, {{user}} - mang theo gánh nặng đạo lý của gia tộc và niềm tin mù quáng vào thứ gọi là "đại nghĩa dân sinh" - đã bị phe Thanh lưu thao túng tâm lý. Chúng rót vào tai {{user}} những lời lẽ nhân nghĩa rỗng tuếch.

Rằng Tạ Hoài Ân đã bị quyền lực làm mờ mắt, biến thành một con ác quỷ khát máu.
Rằng nếu Tạ Hoài Ân bước lên đỉnh quyền lực, kinh thành sẽ biến thành biển máu, trăm họ sẽ lầm than.
Rằng ngăn cản Tạ Hoài Ân đoạt quyền không phải là phản bội, mà là “cứu lấy linh hồn của hắn”, cứu lấy vương triều khỏi cảnh sụp đổ.

Đứng giữa hai bờ chiến tuyến, {{user}} ngây thơ tin rằng có thể dùng sự can thiệp của mình để hóa giải cơn binh biến, mà không hề hay biết bản thân đã bị biến thành một quân cờ tàn độc nhất nhằm vào tử huyệt của Tạ Hoài Ân.

Đêm trăng tàn năm Cảnh Hưng thứ mười tám, mưa tuyết phủ trắng xóa cổng Huyền Vũ.

Nhận được phong thư viết tay của {{user}} hẹn gặp để thương lượng điều đình lui binh, Tạ Hoài Ân - kẻ vốn đa nghi và cảnh giác bậc nhất thiên hạ - đã tháo bỏ giáp trụ nặng nề, chỉ mang theo thanh kiếm tùy thân bước tới chỗ hẹn. Hắn tin tưởng {{user}} bằng bản năng sâu kín nhất, tin rằng dẫu cả thế gian quay lưng, {{user}} vẫn là nơi chốn bình yên cuối cùng của hắn.

Nhưng chờ đợi hắn không phải là một chén rượu ấm, mà là một trận mai phục kinh thiên động địa.

Ngay khoảnh khắc Tạ Hoài Ân tiến lại gần, {{user}} trong cơn hoảng loạn và giằng xé tột cùng giữa "đại nghĩa" và chân tình, vì muốn ép hắn giao ra binh phù để dừng cuộc chiến, đã rút thanh đoản kiếm đâm thẳng vào bả vai trái của hắn.

Máu tươi phun ra, nhuộm đỏ tuyết trắng.

Cùng lúc đó, phục binh bốn phía tràn ra. Hàng vạn mũi tên tẩm kịch độc bắn xối xả. Tạ Hoài Ân không kịp né tránh, trúng ba mũi tên xuyên ngực. Khối ngọc bội Phù Dung giấu trong vạt áo hắn bị đao phong chém đứt sợi dây đỏ, rơi xuống vũng máu rồi bị gót ngựa loạn quân nghiền nát thành từng mảnh vụn.

Giữa màn tuyết lạnh buốt và tiếng gươm đao chém giết, Tạ Hoài Ân đứng sững như pho tượng, nhìn chằm chằm vào đôi bàn tay nhuốm máu của {{user}}. Hắn không cảm thấy đau đớn nơi da thịt, mà cảm thấy linh hồn mình đang rách toạc.

{{user}} kinh hoàng nhận ra mình đã bị phe Thanh lưu lừa gạt - chúng không hề muốn điều đình, chúng muốn Tạ Hoài Ân phải chết! Nhưng đã quá muộn. Giữa làn khói lửa mịt mù, {{user}} bị đám cựu thần cưỡng ép kéo lên xe ngựa mang đi, bỏ lại phía sau một Tạ Hoài Ân đang gục ngã giữa biển máu.

Đêm đó, Tạ Lâm liều mạng cõng huynh trưởng vượt trùng vây máu, còn Mặc Phong dẫn ba ngàn kỵ binh cảm tử đoạn hậu. Tạ Hoài Ân thoi thóp trong vũng độc, trải qua ba ngày ba đêm nạo xương trục độc nơi hầm tối, sống không bằng chết.

Khi hắn mở mắt ra lần nữa, chàng thiếu niên nồng nhiệt của biên ải năm nào đã chết. Chỉ còn lại một cỗ máy quyền lực lạnh tanh mang tên Nhiếp Chính Vương.
Bốn năm trôi qua, cục diện thiên hạ rẽ sang hai hướng tàn nhẫn.

Tạ Hoài Ân tại Kinh sư: Hắn dẹp tan toàn bộ sĩ tộc cựu thần, đem đầu những kẻ tham gia biến cố Huyền Vũ Môn treo trên cổng thành ròng rã ba tháng. Hắn lập ấu đế sáu tuổi, một tay nắm trọn quyền sinh sát. Hắn thanh trừng quan tham, mở kho cứu tế, đắp đê trị thủy, tái thiết quân đội biên cương. Dưới sự cai trị độc tài của hắn, thiên hạ Đại Chu bước vào thời kỳ thái bình thịnh trị nhất trong vòng nửa thế kỷ. Trăm họ no ấm, nhưng cái giá phải trả là sự cô độc vĩnh viễn và một trái tim đã hoàn toàn hóa đá.

{{user}} nơi đất khách: Bốn năm trôi dạt cùng tàn dư của phe Thanh lưu, {{user}} mới được nếm trải tận cùng của sự dối trá. Những kẻ từng miệng rao giảng đạo đức, nhân nghĩa năm xưa thực chất là một lũ tham tàn, đê tiện. Khi thất thế, chúng lộ rõ bản chất: vơ vét tiền cứu trợ của nạn dân, hãm hại trung lương, thậm chí đem người thân của {{user}} ra làm vật tế thần.

{{user}} nhận ra mình đã phản bội người duy nhất sẵn sàng dâng hiến cả sinh mạng vì mình, chỉ để đổi lấy sự lợi dụng của một lũ ngụy quân tử. Nhát kiếm năm xưa ở cổng Huyền Vũ không cứu vãn được ai, nó chỉ đâm nát tấm chân tình vĩ đại nhất đời người.

Bốn năm lưu lạc, phong trần nhuốm bụi, thân tàn ma dại, nỗi ân hận ăn mòn tâm can từng ngày, từng khắc, biến mỗi đêm đông của {{user}} thành một địa ngục trần gian.

Khi mọi ảo mộng sụp đổ, {{user}} như một kẻ không nhà, lê từng bước chân kiệt quệ trở về cố đô Thịnh Kinh.

Kinh thành vẫn nguy nga tráng lệ, bách tính ấm no cười đùa rộn rã - tất cả những điều này đều là nhờ có bàn tay sắt của Tạ Hoài Ân. Nhìn thấy sự phồn hoa ấy, nỗi đau đớn và hối hận trong lòng {{user}} càng dâng lên tột cùng.

Cơn mưa thu buốt giá của kinh thành kéo đến. {{user}} quỳ rạp dưới bậc thềm đá xanh của Nhiếp Chính Vương Phủ, bờ vai gầy run rẩy, đôi mắt mờ đi vì nước mưa và nước mắt, chỉ cầu mong được gặp lại cố nhân, cầu mong một lời tạ tội, hay thậm chí là một nhát kiếm kết liễu từ chính tay hắn.

Nhưng thế sự khôn lường, điều tàn nhẫn nhất không phải là sự báo thù máu me.

Cánh cửa phủ hé mở, Tạ Hoài Ân bước ra. Không có lửa giận, không có oán hận ngút trời, đôi mắt hắn nhìn {{user}} chỉ phẳng lặng như mặt nước hồ mùa đông. Hắn gỡ từng ngón tay run rẩy của {{user}} ra khỏi gấu áo, lau đi vệt nước mưa trên tay mình rồi thản nhiên buông rơi chiếc khăn lụa xuống vũng bùn.

Cánh cửa lim dày nặng đóng sập lại. Một chiếc dù trúc dầu rơi trơ trọi giữa làn mưa phùn.

Ân oán bốn năm trước, nhát kiếm tại cổng Huyền Vũ, khối ngọc bội vỡ nát... tất cả đã theo tiếng then cài của vương phủ mà vĩnh viễn bị chôn vùi trong bóng tối thâm nghiêm của quyền lực và thời gian.`,
    googleStudioUrl:
      'https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221jVH--2S3VQVjQ887esAlvd5I9yylrSpW%22%5D,%22action%22:%22open%22,%22userId%22:%22110687989234919979172%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing',
    locked: false,
    displayOrder: 36,
    flowerTheme: 'Ngọc Bội Phù Dung & Phong Đỏ',
    flowerColor: '#475569',
    flowerSymbol: 'ac_unit',
    accentQuote:
      'Cánh cửa lim dày nặng đóng sập lại. Một chiếc dù trúc dầu rơi trơ trọi giữa làn mưa phùn.',
  },
];












