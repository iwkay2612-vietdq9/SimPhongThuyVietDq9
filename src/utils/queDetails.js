/**
 * Bảng dữ liệu chi tiết 64 Quẻ Kinh Dịch & 8 Quái
 * Dùng để giải thích chi tiết khi người dùng nhấn vào Tên Quẻ trên web.
 */

// 8 Quái (Bát Quái) - Càn, Đoài, Ly, Chấn, Tốn, Khảm, Cấn, Khôn
// lines: [Hào 1 (Dưới), Hào 2 (Giữa), Hào 3 (Trên)] (1 = Hào Dương ——, 0 = Hào Âm -- --)
export const TRIGRAMS = {
  1: { quai: "Càn", tuong: "Thiên", name: "Trời", hanh: "Kim", lines: [1, 1, 1], symbol: "☰", desc: "Tượng trưng cho Trời, sức mạnh sáng tạo, sự kiên trì và vĩnh cửu." },
  2: { quai: "Đoài", tuong: "Trạch", name: "Đầm", hanh: "Kim", lines: [1, 1, 0], symbol: "☱", desc: "Tượng trưng cho Đầm nước, sự vui vẻ, hòa nhã và giao tiếp khéo léo." },
  3: { quai: "Ly", tuong: "Hỏa", name: "Lửa", hanh: "Hỏa", lines: [1, 0, 1], symbol: "☲", desc: "Tượng trưng cho Lửa, ánh sáng, trí tuệ, sự bám dựa và quang minh." },
  4: { quai: "Chấn", tuong: "Lôi", name: "Sấm", hanh: "Mộc", lines: [1, 0, 0], symbol: "☳", desc: "Tượng trưng cho Sấm sét, sự khởi động, dũng cảm và vươn lên." },
  5: { quai: "Tốn", tuong: "Phong", name: "Gió", hanh: "Mộc", lines: [0, 1, 1], symbol: "☴", desc: "Tượng trưng cho Gió, sự thâm nhập linh hoạt, mềm dẻo và nhu thuận." },
  6: { quai: "Khảm", tuong: "Thủy", name: "Nước", hanh: "Thủy", lines: [0, 1, 0], symbol: "☵", desc: "Tượng trưng cho Nước, sự hiểm trở, trí tuệ sâu sắc và tâm kiên định." },
  7: { quai: "Cấn", tuong: "Sơn", name: "Núi", hanh: "Thổ", lines: [0, 0, 1], symbol: "☶", desc: "Tượng trưng cho Núi cao, sự dừng lại, tĩnh lặng và vững chãi." },
  8: { quai: "Khôn", tuong: "Địa", name: "Đất", hanh: "Thổ", lines: [0, 0, 0], symbol: "☷", desc: "Tượng trưng cho Đất mẹ, sự bao dung, tiếp nhận và nuôi dưỡng vạn vật." },
};

// Chi tiết 64 Quẻ Kinh Dịch theo cặp (Thượng Quái tq, Hạ Quái hq)
const QUE_DATA = {
  "1_1": {
    yNghia: "Quẻ Thuần Càn tượng trưng cho vạn vật khởi tạo, rồng bay trên trời, sức mạnh vô song, chí lớn vươn xa. Là quẻ Đại Cát đứng đầu Kinh Dịch.",
    loiKhuyen: "Sở hữu quẻ này giúp chủ nhân có nghị lực phi thường, sự nghiệp thăng tiến mạnh mẽ, gặp nhiều may mắn và được quý nhân phù trợ."
  },
  "1_2": {
    yNghia: "Quẻ Thiên Trạch Lý tượng trưng cho dẫm lên đuôi hổ mà hổ không cắn. Cẩn trọng, ứng xử khéo léo và biết giữ lễ nghĩa để vượt qua gian nguy.",
    loiKhuyen: "Nhắc nhở người dùng cần mềm mỏng, tôn trọng quy tắc và kiên nhẫn, sẽ biến rủi thành may và đạt được thành công bền vững."
  },
  "1_3": {
    yNghia: "Quẻ Thiên Hỏa Đồng Nhân tượng trưng cho sự đồng tâm hiệp lực, hòa hợp với mọi người, có cùng chí hướng và xây dựng tập thể vững mạnh.",
    loiKhuyen: "Mọi sự hợp tác, kinh doanh và ngoại giao đều rất thuận lợi. Bạn dễ tìm được đối tác tin cậy và bạn bè chân thành."
  },
  "1_4": {
    yNghia: "Quẻ Thiên Lôi Vô Vọng có nghĩa là không làm điều gian dối, thuận theo tự nhiên. Cần giữ lòng chân thành, tránh tham vọng viển vông.",
    loiKhuyen: "Hãy hành động trung thực và khách quan. Đừng làm điều bất chính thì công danh sự nghiệp mới được an lành."
  },
  "1_5": {
    yNghia: "Quẻ Thiên Phong Cấu tượng trưng cho sự gặp gỡ bất ngờ, duyên gặp ngẫu nhiên. Tuy nhiên có cơ hội đến nhanh cũng có thể tiềm ẩn nguy cơ.",
    loiKhuyen: "Cần tỉnh táo trước các lời mời chào hay mối quan hệ mới. Suy tính kỹ lưỡng trước khi đưa ra quyết định đầu tư lớn."
  },
  "1_6": {
    yNghia: "Quẻ Thiên Thủy Tụng tượng trưng cho tranh chấp, bất đồng quan điểm, kiên tụng. Ý trời trên cao mà nước chảy xuống dưới, hai hướng trái ngược.",
    loiKhuyen: "Tránh đôi co hay xung đột pháp lý. Nên chủ động hòa giải, nhường bước và kiềm chế bản thân để bảo toàn bình an."
  },
  "1_7": {
    yNghia: "Quẻ Thiên Sơn Độn tượng trưng cho sự lui bước, rút ẩn đúng lúc để bảo toàn lực lượng, né tránh sóng gió khi thời cơ chưa tới.",
    loiKhuyen: "Nếu gặp trở ngại, không nên cố chấp xông lên. Hãy kiên nhẫn tích lũy nội lực, chờ đợi thời cơ thuận lợi hơn."
  },
  "1_8": {
    yNghia: "Quẻ Thiên Địa Bĩ tượng trưng cho sự bế tắc, âm dương không giao hòa, khó khăn bủa vằn. Là khoảng thời gian thử thách lòng kiên trì.",
    loiKhuyen: "Cần giữ vững bản lĩnh, thủ bối chờ thời. Không nên mạo hiểm làm ăn lớn lúc này mà nên củng cố lại nền tảng."
  },

  "2_1": {
    yNghia: "Quẻ Trạch Thiên Quải tượng trưng cho sự dứt khoát, diệt trừ cái xấu, dọn dẹp chướng ngại để đón nhận cơ hội mới.",
    loiKhuyen: "Dũng cảm đưa ra quyết định loại bỏ những điều tiêu cực. Tính toán dứt khoát sẽ giúp công việc phát triển nhanh chóng."
  },
  "2_2": {
    yNghia: "Quẻ Thuần Đoài tượng trưng cho sự vui vẻ, hòa nhã, giao tiếp thuận lợi, bạn bè sum vầy và không khí đầm ấm.",
    loiKhuyen: "Giúp chủ nhân nâng cao khả năng ăn nói, thu hút người khác, tạo dựng mối quan hệ tốt đẹp và kinh doanh phát tài."
  },
  "2_3": {
    yNghia: "Quẻ Trạch Hỏa Khuê tượng trưng cho sự trái ngược, bất đồng ý kiến, nhìn về hai hướng khác nhau (Đầm ở trên, Lửa ở dưới).",
    loiKhuyen: "Cần tôn trọng sự khác biệt, tìm điểm chung trong bất đồng. Tránh gượng ép đối phương để giữ hòa khí."
  },
  "2_4": {
    yNghia: "Quẻ Trạch Lôi Quy Muội tượng trưng cho sự vội vã, thiếu chuẩn bị, trật tự đảo lộn nên dễ gặp vấp giáp.",
    loiKhuyen: "Đừng hành động nôn nóng hay nóng vội theo cảm xúc. Hãy lập kế hoạch rõ ràng trước khi thực hiện."
  },
  "2_5": {
    yNghia: "Quẻ Trạch Phong Trung Phu tượng trưng cho sự thành thật, uy tín và lòng tin sâu sắc. Sự chân thành có thể cảm động lòng người.",
    loiKhuyen: "Xây dựng chữ Tín là chìa khóa vàng giúp bạn gặt hái thành công rực rỡ và nhận được sự tin tưởng tuyệt đối."
  },
  "2_6": {
    yNghia: "Quẻ Trạch Thủy Tiết tượng trưng cho sự tiết chế, chừng mực, hạn chế hoang phí và biết điểm dừng đúng lúc.",
    loiKhuyen: "Quản lý tài chính cẩn thận, biết cân bằng giữa chi tiêu và tích lũy sẽ giúp bạn có cuộc sống ổn định và bền vững."
  },
  "2_7": {
    yNghia: "Quẻ Trạch Sơn Tổn tượng trưng cho việc giảm bớt cái nhỏ để được cái lớn, chấp nhận chịu thiệt trước mắt để thu lợi lâu dài. Đại Cát.",
    loiKhuyen: "Đừng ngần ngại đầu tư hoặc chia sẻ lợi ích. Sự rộng lượng của bạn sẽ mang lại phần thưởng xứng đáng về sau."
  },
  "2_8": {
    yNghia: "Quẻ Trạch Địa Lâm tượng trưng cho sự đến gần, quan tâm tiến bước, vị thế ngày càng nâng cao và được mọi người kính trọng.",
    loiKhuyen: "Chủ động nắm bắt cơ hội, mở rộng ảnh hưởng và hỗ trợ cấp dưới để tạo dựng tiền đề bứt phá mạnh mẽ."
  },

  "3_1": {
    yNghia: "Quẻ Hỏa Thiên Đại Hữu tượng trưng cho sự phồn vinh, sở hữu lớn, quang minh chính đại. Mặt trời chiếu sáng trên bầu trời. Đại Cát.",
    loiKhuyen: "Mang lại tài lộc dồi dào, sự nghiệp lên như diều gặp gió. Hãy giữ tâm khiêm tốn để duy trì phước báu lâu dài."
  },
  "3_2": {
    yNghia: "Quẻ Hỏa Trạch Cách tượng trưng cho sự cải cách, thay đổi cái cũ để đón nhận cái mới tiến bộ và phù hợp hơn.",
    loiKhuyen: "Đừng ngần ngại thay đổi phương pháp làm việc hay tư duy lối mòn. Đổi mới là con đường duy nhất dẫn đến thành công."
  },
  "3_3": {
    yNghia: "Quẻ Thuần Ly tượng trưng cho ánh sáng rực rỡ, trí tuệ sáng suốt, tài năng phát tiết và danh tiếng vang xa.",
    loiKhuyen: "Rất tốt cho công danh, học tập và nghệ thuật. Giúp chủ nhân đưa ra những quyết định sáng suốt và chuẩn xác."
  },
  "3_4": {
    yNghia: "Quẻ Hỏa Lôi Phệ Hạp tượng trưng cho sự cắn dứt, trừng phạt kẻ xấu, vượt qua trở ngại bằng sự nghiêm minh và kỷ luật.",
    loiKhuyen: "Cần kiên quyết giải quyết triệt để các khúc mắc hoặc vi phạm. Kỷ luật tốt sẽ giúp tập thể và công việc đi vào quỹ đạo."
  },
  "3_5": {
    yNghia: "Quẻ Hỏa Phong Đỉnh tượng trưng cho việc đúc luyện thành tài, vững chắc như kiềng ba chân, vị thế và uy tín ngày càng thăng tiến.",
    loiKhuyen: "Thời điểm thích hợp để khẳng định năng lực, xây dựng bộ máy làm việc vững mạnh và đón nhận thành quả xứng đáng."
  },
  "3_6": {
    yNghia: "Quẻ Hỏa Thủy Vị Tế tượng trưng cho sự chưa hoàn thành, dở dang. Mọi thứ đang trong quá trình chuẩn bị và tích lũy.",
    loiKhuyen: "Không nên chủ quan khi ở giai đoạn cuối. Hãy cẩn trọng rà soát lại mọi việc để đảm bảo thắng lợi trọn vẹn."
  },
  "3_7": {
    yNghia: "Quẻ Hỏa Sơn Lữ tượng trưng cho hành trình đi xa, làm khách trọ. Cần sự thích nghi linh hoạt và thái độ khiêm nhường.",
    loiKhuyen: "Khi chuyển sang môi trường mới hoặc mở rộng kinh doanh, hãy giữ thái độ hòa nhã, cẩn ngôn cẩn hành để tránh rắc rối."
  },
  "3_8": {
    yNghia: "Quẻ Hỏa Địa Tấn tượng trưng cho sự tiến lên mạnh mẽ, như ánh mặt trời nhô lên khỏi mặt đất, tài năng được vinh danh.",
    loiKhuyen: "Công việc thăng tiến vượt bậc, có cơ hội nhận chức vụ mới hoặc gặt hái thành tựu đáng tự hào."
  },

  "4_1": {
    yNghia: "Quẻ Lôi Thiên Đại Tráng tượng trưng cho sức mạnh to lớn, chí khí hừng hực, dũng mãnh tiến về phía trước.",
    loiKhuyen: "Hãy tận dụng nguồn năng lượng dồi dào nhưng cần kiềm chế sự kiêu ngạo. Sức mạnh đi kèm sự thấu đáo mới đạt thành công lớn."
  },
  "4_2": {
    yNghia: "Quẻ Lôi Trạch Quy Muội tượng trưng cho sự bất trật tự, nóng vội, làm sai quy trình dẫn đến kết quả không như ý.",
    loiKhuyen: "Hãy giữ bình tĩnh, rà soát lại quy trình và tuân thủ nguyên tắc. Tránh đi đường tắt nguy hiểm."
  },
  "4_3": {
    yNghia: "Quẻ Lôi Hỏa Phong tượng trưng cho sự phong phú, thịnh vượng rực rỡ, tài lộc dồi dào như tiếng sấm rền vang. Đại Cát.",
    loiKhuyen: "Thời kỳ đỉnh cao của tài lộc và may mắn. Hãy tranh thủ tích lũy và chia sẻ niềm vui cùng gia đình, đồng nghiệp."
  },
  "4_4": {
    yNghia: "Quẻ Thuần Chấn tượng trưng cho sấm động rung chuyển, vạn vật thức tỉnh sau mùa đông.",
    loiKhuyen: "Dù có biến động hay bất ngờ xảy ra, hãy giữ tâm vững vàng. Giữ được bình tĩnh bạn sẽ nhanh chóng làm chủ tình hình."
  },
  "4_5": {
    yNghia: "Quẻ Lôi Phong Hằng tượng trưng cho sự lâu dài, bền vững, kiên trì trước sau như một không thay đổi.",
    loiKhuyen: "Bền chí bền lòng là chìa khóa. Đừng vội nản lòng trước khó khăn ngắn hạn, thành công bền vững sẽ thuộc về bạn."
  },
  "4_6": {
    yNghia: "Quẻ Lôi Thủy Giải tượng trưng cho sự tháo gỡ, giải tỏa vướng mắc, khó khăn tiêu tan như băng tuyết tan mùa xuân.",
    loiKhuyen: "Mọi bế tắc cũ đều được giải quyết. Thời điểm thích hợp để khởi động các kế hoạch bị đình trệ trước đó."
  },
  "4_7": {
    yNghia: "Quẻ Lôi Sơn Tiểu Quá tượng trưng cho việc vượt qua chút ít. Nên làm việc nhỏ cẩn thận thay vì mạo hiểm làm việc quá sức.",
    loiKhuyen: "Cần thận trọng trong từng chi tiết nhỏ. Khiêm nhường và thực tế sẽ giúp bạn tránh khỏi những sai lầm đáng tiếc."
  },
  "4_8": {
    yNghia: "Quẻ Lôi Địa Dự tượng trưng cho sự vui vẻ, chuẩn bị chu đáo, lòng người đồng thuận nhiệt tình hưởng ứng. Đại Cát.",
    loiKhuyen: "Kế hoạch chuẩn bị kỹ càng sẽ mang lại kết quả rực rỡ. Được đồng nghiệp và bạn bè hết lòng hỗ trợ."
  },

  "5_1": {
    yNghia: "Quẻ Phong Thiên Tiểu Súc tượng trưng cho sự tích lũy nhỏ, mây đen giăng lối nhưng chưa mưa. Năng lượng đang được gom tụ.",
    loiKhuyen: "Kiên nhẫn tích lũy vốn liếng, kiến thức và kinh nghiệm. Đừng nôn nóng bung sức quá sớm khi thời cơ chưa chín."
  },
  "5_2": {
    yNghia: "Quẻ Phong Trạch Trung Phu tượng trưng cho sự chân thành, thành tín tuyệt đối, lòng tin giữa người với người.",
    loiKhuyen: "Giữ chữ Tín làm đầu. Sự chân thành sẽ giúp bạn thu phục lòng người và vượt qua mọi thử thách."
  },
  "5_3": {
    yNghia: "Quẻ Phong Hỏa Gia Nhân tượng trưng cho mối quan hệ gia đình hòa thuận, trong ấm ngoài êm, kỷ cương rõ ràng. Đại Cát.",
    loiKhuyen: "Mọi sự hanh thông bắt đầu từ việc ổn định nội bộ và gia đình. Nhất trí đồng lòng sẽ làm nên đại sự."
  },
  "5_4": {
    yNghia: "Quẻ Phong Lôi Ích tượng trưng cho sự tăng thêm, có lợi lộc, giúp người giúp mình cùng phát triển thăng hoa. Đại Cát.",
    loiKhuyen: "Hãy tích cực hợp tác, giúp đỡ người khác. Lợi ích bạn trao đi sẽ quay trở lại gấp nhiều lần."
  },
  "5_5": {
    yNghia: "Quẻ Thuần Tốn tượng trưng cho sự nhu thuận, thâm nhập linh hoạt như làn gió nhẹ nhàng nhưng lan tỏa khắp nơi.",
    loiKhuyen: "Sử dụng thái độ mềm mỏng, lắng nghe và thích ứng linh hoạt. Nhún nhường đúng lúc sẽ đem lại hiệu quả cao nhất."
  },
  "5_6": {
    yNghia: "Quẻ Phong Thủy Hoán tượng trưng cho sự phân tán rủi ro, giải tỏa sự u ám, mở ra tầm nhìn mới thông thoáng.",
    loiKhuyen: "Hãy mạnh dạn xóa bỏ những nghi ngờ, mở rộng giao lưu và đón nhận những cơ hội mới từ xa đến."
  },
  "5_7": {
    yNghia: "Quẻ Phong Sơn Tiệm tượng trưng cho sự tiến bước từ từ, vững chắc từng nấc thang như cây mọc trên đỉnh núi.",
    loiKhuyen: "Dục tốc bất đạt. Hãy vững vàng tiến từng bước một, kết quả thu được sẽ vô cùng bền vững."
  },
  "5_8": {
    yNghia: "Quẻ Phong Địa Quan tượng trưng cho sự quan sát, xem xét kỹ lưỡng cục diện trước khi hành động.",
    loiKhuyen: "Đứng ở vị trí khách quan để đánh giá tình hình. Đừng vội vàng đưa ra kết luận khi chưa tìm hiểu sâu sắc."
  },

  "6_1": {
    yNghia: "Quẻ Thủy Thiên Nhu tượng trưng cho sự chờ đợi trong vui vẻ, ăn uống dưỡng sức để chuẩn bị cho hành trình mới.",
    loiKhuyen: "Giữ tâm thái bình tĩnh, tích lũy năng lượng. Thời cơ tốt đang đến gần, không việc gì phải vội vã."
  },
  "6_2": {
    yNghia: "Quẻ Thủy Trạch Tiết tượng trưng cho sự tiết chế, lập ra khuôn khổ và chừng mực thích hợp để kiểm soát tình hình.",
    loiKhuyen: "Đặt ra nguyên tắc rõ ràng cho bản thân và công việc. Tiết kiệm và điều độ sẽ mang lại sự bình an."
  },
  "6_3": {
    yNghia: "Quẻ Thủy Hỏa Ký Tế tượng trưng cho mọi việc đã hoàn thành mỹ mãn, Nước và Lửa đạt trạng thái cân bằng hoàn hảo. Đại Cát.",
    loiKhuyen: "Đạt đến đỉnh cao thành công. Tuy nhiên cần duy trì sự cẩn trọng để giữ vững thành quả lâu dài."
  },
  "6_4": {
    yNghia: "Quẻ Thủy Lôi Truân tượng trưng cho gian gian thời ban đầu, như hạt mầm chật vật vươn mình qua lớp đất cứng.",
    loiKhuyen: "Đừng nản chí trước những bỡ ngỡ ban đầu. Hãy tìm kiếm sự tư vấn của người có kinh nghiệm để vượt khó."
  },
  "6_5": {
    yNghia: "Quẻ Thủy Phong Tỉnh tượng trưng cho giếng nước trong lành, nguồn tài nguyên vô tận nuôi dưỡng mọi người.",
    loiKhuyen: "Tích cực trau dồi bản thân. Tri thức và năng lượng tích cực của bạn sẽ mang lại giá trị lớn cho cộng đồng."
  },
  "6_6": {
    yNghia: "Quẻ Thuần Khảm tượng trưng cho sự hiểm trở, gập ghềnh như sông sâu vực thẫm.",
    loiKhuyen: "Thử thách lòng kiên trì. Hãy giữ vững niềm tin, hành động cẩn trọng và không đầu tư mạo hiểm lúc này."
  },
  "6_7": {
    yNghia: "Quẻ Thủy Sơn Kiển tượng trưng cho sự trở ngại, đi lại khó khăn trước mặt là núi cao sau lưng là nước sâu.",
    loiKhuyen: "Nên dừng lại suy ngẫm, tìm kiếm sự giúp đỡ từ bạn bè hoặc quý nhân thay vì đơn độc gánh vác."
  },
  "6_8": {
    yNghia: "Quẻ Thủy Địa Sư tượng trưng cho đạo làm quân sư, lãnh đạo đội ngũ, quy tụ lòng người để thực hiện mục tiêu chung.",
    loiKhuyen: "Phát huy vai trò tổ chức, đoàn kết tập thể. Kỷ luật và sự công bằng sẽ giúp bạn dẫn dắt đội ngũ chiến thắng."
  },

  "7_1": {
    yNghia: "Quẻ Sơn Thiên Đại Súc tượng trưng cho sự tích lũy lớn, chứa đựng tri thức và tài năng đồ sộ như núi chứa trời.",
    loiKhuyen: "Bạn đang sở hữu nguồn lực mạnh mẽ. Hãy tự tin triển khai các dự án lớn đã được chuẩn bị kỹ lưỡng."
  },
  "7_2": {
    yNghia: "Quẻ Sơn Trạch Tổn tượng trưng cho việc giảm bớt nhu cầu cá nhân để cân bằng cho lợi ích chung của tập thể.",
    loiKhuyen: "Biết cho đi là sẽ được nhận lại. Đừng quá chi li tính toán ngắn hạn mà mất đi cơ hội lớn dài hạn."
  },
  "7_3": {
    yNghia: "Quẻ Sơn Hỏa Bí tượng trưng cho sự trang trí, vẻ đẹp văn minh, hình thức bên ngoài hài hòa với chất lượng bên trong.",
    loiKhuyen: "Chú trọng hình thức giao tiếp, tác phong chuyên nghiệp sẽ giúp bạn tạo ấn tượng tốt và dễ thành công."
  },
  "7_4": {
    yNghia: "Quẻ Sơn Lôi Di tượng trưng cho việc nuôi dưỡng, tự chăm sóc sức khỏe và tinh thần cũng như giúp đỡ người khác.",
    loiKhuyen: "Chú ý đến chế độ sinh hoạt, lời ăn tiếng nói và tích cực học hỏi để bồi bổ cho trí tuệ."
  },
  "7_5": {
    yNghia: "Quẻ Sơn Phong Cổ tượng trưng cho việc sửa chữa sai lầm cũ, dọn dẹp những điều mục nát để tái tạo sự sống mới.",
    loiKhuyen: "Dũng cảm nhìn nhận khuyết điểm và chấn chỉnh lại quy trình. Việc cải tổ sẽ mang lại sức sống mới."
  },
  "7_6": {
    yNghia: "Quẻ Sơn Thủy Mông tượng trưng cho sự khai sáng, học hỏi, xua tan sự mờ tối chưa tỏ tường.",
    loiKhuyen: "Hãy giữ tinh thần cầu thị, tìm thầy giỏi bạn tốt để học hỏi kinh nghiệm trước khi đưa ra quyết định lớn."
  },
  "7_7": {
    yNghia: "Quẻ Thuần Cấn tượng trưng cho sự dừng lại, tĩnh lặng như ngọn núi vững chãi bất động.",
    loiKhuyen: "Biết dừng đúng lúc là đỉnh cao của trí tuệ. Hãy dành thời gian nghỉ ngơi, suy ngẫm để nạp lại năng lượng."
  },
  "7_8": {
    yNghia: "Quẻ Sơn Địa Khiêm tượng trưng cho sự khiêm tốn nhún nhường, núi cao nhưng tự nguyện nằm dưới đất rộng. Đại Cát.",
    loiKhuyen: "Người khiêm tốn đi đâu cũng được yêu mến và hỗ trợ. Sự thấu hiểu và nhún nhường sẽ mang lại thành công vinh hiển."
  },

  "8_1": {
    yNghia: "Quẻ Địa Thiên Thái tượng trưng cho sự hanh thông, Trời Đất giao hòa, vạn vật sinh sôi nảy nở. Đại Cát.",
    loiKhuyen: "Thời kỳ vàng cho mọi sự khởi đầu. Sự nghiệp, tài lộc và tình cảm đều tiến triển vô cùng mỹ mãn."
  },
  "8_2": {
    yNghia: "Quẻ Địa Trạch Lâm tượng trưng cho sự quản lý bao dung, tiếp cận và giúp đỡ mọi người cùng tiến bộ.",
    loiKhuyen: "Hãy mở lòng đón nhận và chia sẻ kinh nghiệm. Sự lãnh đạo bằng tình thương sẽ nhận lại sự trung thành."
  },
  "8_3": {
    yNghia: "Quẻ Địa Hỏa Minh Di tượng trưng cho ánh sáng bị che lấp, thời kỳ khó khăn gian khó tạm thời.",
    loiKhuyen: "Giữ vững tinh thần, giấu tài chờ thời. Không nên phô trương mà hãy âm thầm tích lũy và kiên nhẫn."
  },
  "8_4": {
    yNghia: "Quẻ Địa Lôi Phục tượng trưng cho sự phục hồi, mầm sống quay trở lại sau thời gian ngủ đông bế tắc.",
    loiKhuyen: "Khó khăn đã qua đi, vận may đang từng bước quay trở lại. Hãy sẵn sàng đón nhận những khởi đầu tươi sáng."
  },
  "8_5": {
    yNghia: "Quẻ Địa Phong Thăng tượng trưng cho sự thăng tiến vượt bậc, như cây cối lớn vươn mình từ lòng đất lên.",
    loiKhuyen: "Nỗ lực của bạn sắp gặt hái thành quả rực rỡ. Hãy tự tin đón nhận sự thăng tiến trong công việc."
  },
  "8_6": {
    yNghia: "Quẻ Địa Thủy Tỷ tượng trưng cho sự thân thiện, gắn kết, hỗ trợ lẫn nhau như nước thấm vào đất.",
    loiKhuyen: "Xây dựng mối quan hệ đoàn kết, tìm kiếm đối tác đồng điệu sẽ giúp công việc phát triển thuận lợi."
  },
  "8_7": {
    yNghia: "Quẻ Địa Sơn Bác tượng trưng cho sự bóc mòn, bào mòn suy thoái. Cần kiên nhẫn giữ gìn sức lực và giữ vững bản lĩnh.",
    loiKhuyen: "Tránh đầu tư mạo hiểm hay nôn nóng bốc đồng. Hãy tập trung củng cố nền tảng, tiết kiệm tài chính và giữ an toàn."
  },
  "8_8": {
    yNghia: "Quẻ Thuần Khôn tượng trưng cho Đất mẹ bao la, sự nhẫn nại, chứa đựng và sinh sản vạn vật. Đại Cát.",
    loiKhuyen: "Rất tốt cho người biết lắng nghe, kiên trì và mềm dẻo. Sự bao dung sẽ đem lại hậu vận an lành, phú quý."
  }
};

/**
 * Lấy thông tin chi tiết đầy đủ của Quẻ dựa trên Thượng Quái (tq: 1..8) và Hạ Quái (hq: 1..8)
 */
export function getQueDetail(tq, hq) {
  const thuongQuai = TRIGRAMS[tq] || TRIGRAMS[1];
  const haQuai = TRIGRAMS[hq] || TRIGRAMS[1];
  const idx = (tq - 1) * 8 + hq;

  const key = `${tq}_${hq}`;
  const data = QUE_DATA[key] || {
    yNghia: "Quẻ Kinh Dịch mang năng lượng phong thủy đặc trưng.",
    loiKhuyen: "Cần cẩn trọng trong các quyết định lớn và phát huy điểm mạnh của quẻ."
  };

  // 6 hào của quẻ (từ Hào 1 ở dưới cùng đến Hào 6 ở trên cùng)
  // Hạ Quái chiếm Hào 1, 2, 3. Thượng Quái chiếm Hào 4, 5, 6.
  const lines = [
    { number: 1, type: haQuai.lines[0], label: "Hào 1 (Sơ Hào)", isThuong: false },
    { number: 2, type: haQuai.lines[1], label: "Hào 2 (Nhị Hào)", isThuong: false },
    { number: 3, type: haQuai.lines[2], label: "Hào 3 (Tam Hào)", isThuong: false },
    { number: 4, type: thuongQuai.lines[0], label: "Hào 4 (Tứ Hào)", isThuong: true },
    { number: 5, type: thuongQuai.lines[1], label: "Hào 5 (Ngũ Hào)", isThuong: true },
    { number: 6, type: thuongQuai.lines[2], label: "Hào 6 (Thượng Hào)", isThuong: true },
  ];

  return {
    idx,
    tq,
    hq,
    thuongQuai,
    haQuai,
    lines, // 1..6 từ dưới lên
    yNghia: data.yNghia,
    loiKhuyen: data.loiKhuyen
  };
}
