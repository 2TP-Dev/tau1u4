// Dữ liệu ôn thi Tiếng Anh CB1 — Bám sát cấu trúc file Word (5 phần x 2 điểm = 10 điểm)
// Nội dung giải thích, dịch nghĩa và câu hỏi ôn tập được biên soạn theo chủ điểm Units 1–4 (Life Pre-Intermediate)
// Lưu ý: Thư mục audio/ chứa các tệp MP3 trích xuất trực tiếp từ 4 slide PowerPoint bài học của bạn.

const LISTENING_BANK = [
  {
    id: 'u3_t19',
    unit: 'Unit 3',
    track: 'Track 19',
    title: 'Hai đồng nghiệp bàn về phương tiện đi làm (Bike / Car / Bus)',
    audio: 'audio/u3_track19.mp3',
    topic: 'Comparatives & Superlatives in daily commute (Trọng tâm đề ôn tập Word!)',
    summaryVi: 'Hai đồng nghiệp nói về tình trạng kẹt xe lúc 8h30 sáng. Họ so sánh xe đạp (nhanh hơn trong giờ cao điểm nhưng xa quá thì lâu), ô tô điện (tốt hơn cho môi trường nhưng đắt nhất), và xe buýt (nhanh nhất vẫn mất hơn 1 tiếng vì dừng nhiều trạm).',
    keyVocab: [
      { en: 'worst time for traffic', vi: 'thời điểm giao thông tệ nhất' },
      { en: 'faster / further', vi: 'nhanh hơn / xa hơn' },
      { en: 'cost of petrol', vi: 'chi phí xăng dầu' },
      { en: 'electric car', vi: 'ô tô điện' },
      { en: 'public transport', vi: 'phương tiện công cộng' }
    ],
    questions: [
      {
        q: 'Which time of day is described as the worst for traffic?',
        options: ['7:30 a.m.', '8:00 a.m.', '8:30 a.m.', '9:00 a.m.'],
        answer: 2,
        vi: 'Thời điểm nào trong ngày được mô tả là tệ nhất về giao thông? → 8 giờ 30 sáng.',
        explain: 'Trong đoạn nghe, người A xin lỗi vì đến trễ và nhắc rằng 8h30 sáng là "the worst time for traffic" (thời điểm kẹt xe tệ nhất).'
      },
      {
        q: 'Why does Speaker B like going by bicycle during rush hour?',
        options: ['It is cheaper than walking', 'It is faster than a car', 'It is the most comfortable', 'It never gets wet'],
        answer: 1,
        vi: 'Tại sao người B thích đi xe đạp vào giờ cao điểm? → Vì nó nhanh hơn ô tô.',
        explain: 'Người B dùng so sánh hơn: "faster than your car in the rush hour" để nhấn mạnh lợi thế của xe đạp khi kẹt xe.'
      },
      {
        q: 'What is the disadvantage of electric cars mentioned in the dialogue?',
        options: ['They are slow', 'They are bad for the environment', 'They are more expensive', 'They stop everywhere'],
        answer: 2,
        vi: 'Nhược điểm của ô tô điện được nhắc đến là gì? → Chúng đắt hơn.',
        explain: 'Dù tốt hơn cho môi trường ("better for the environment"), người A nói rõ chúng "more expensive" và xe điện mới là loại xe đắt nhất.'
      },
      {
        q: 'How long does the fastest bus take to reach work?',
        options: ['About 30 minutes', 'Exactly 45 minutes', 'Over an hour', 'Nearly two hours'],
        answer: 2,
        vi: 'Chuyến xe buýt nhanh nhất mất bao lâu? → Hơn một tiếng.',
        explain: 'Cuối đoạn nghe, người A cho biết "the fastest bus takes over an hour" vì nó dừng ở mọi trạm.'
      }
    ]
  },
  {
    id: 'u1_t01',
    unit: 'Unit 1',
    track: 'Track 1',
    title: 'Công viên Quốc gia Bukhansan (Seoul, Hàn Quốc)',
    audio: 'audio/u1_track01.mp3',
    topic: 'Lifestyle & Relaxing in nature',
    summaryVi: 'Giới thiệu công viên quốc gia Bukhansan nằm ngay trong thành phố Seoul, cách trung tâm khoảng 45 phút đi tàu điện ngầm. Mỗi năm có khoảng 10 triệu lượt khách đến đi bộ thư giãn vào cuối tuần.',
    keyVocab: [
      { en: 'national park', vi: 'công viên quốc gia' },
      { en: 'by subway', vi: 'bằng tàu điện ngầm' },
      { en: 'at weekends', vi: 'vào cuối tuần' },
      { en: 'relax', vi: 'thư giãn' }
    ],
    questions: [
      {
        q: 'Where is Bukhansan National Park located?',
        options: ['In the countryside of Japan', 'Part of the city of Seoul', 'Near a beach in Thailand', 'Outside Busan'],
        answer: 1,
        vi: 'Công viên Quốc gia Bukhansan nằm ở đâu? → Là một phần của thành phố Seoul.',
        explain: 'Bình thường công viên quốc gia ở vùng nông thôn, nhưng riêng Bukhansan lại nằm ngay trong thành phố Seoul, Hàn Quốc.'
      },
      {
        q: 'How far is it from the city centre by subway?',
        options: ['15 minutes', '30 minutes', '45 minutes', '60 minutes'],
        answer: 2,
        vi: 'Nó cách trung tâm thành phố bao xa bằng tàu điện ngầm? → Khoảng 45 phút.',
        explain: 'Trong bài nghe nêu rõ thời gian di chuyển là khoảng 45 phút ("forty-five minutes by subway").'
      },
      {
        q: 'About how many people visit the park every year?',
        options: ['One million', 'Five million', 'Ten million', 'Fifteen million'],
        answer: 2,
        vi: 'Khoảng bao nhiêu người ghé thăm mỗi năm? → Khoảng 10 triệu người.',
        explain: 'Con số chính xác được nhắc đến trong bài là khoảng "ten million" lượt khách mỗi năm.'
      }
    ]
  },
  {
    id: 'u1_t05',
    unit: 'Unit 1',
    track: 'Track 5',
    title: 'Phỏng vấn nhiếp ảnh gia David McLain về đảo Sardinia',
    audio: 'audio/u1_track05.mp3',
    topic: 'Secrets of a long life (Present Simple vs Continuous)',
    summaryVi: 'David McLain đang đi vòng quanh thế giới phỏng vấn người sống thọ trên 100 tuổi. Tại đảo Sardinia (Ý), đàn ông sống thọ ngang phụ nữ. Gia đình rất gắn kết (ăn chung mỗi Chủ nhật), nhưng giới trẻ đang ăn nhiều đồ ăn nhanh và ít vận động hơn.',
    keyVocab: [
      { en: 'centenarian', vi: 'người sống trên 100 tuổi' },
      { en: 'live to the same age', vi: 'sống đến cùng độ tuổi' },
      { en: 'traditional society', vi: 'xã hội truyền thống' },
      { en: 'do less exercise', vi: 'tập thể dục ít hơn' }
    ],
    questions: [
      {
        q: 'How is David McLain speaking to the radio presenter?',
        options: ['In the studio', 'On the phone', 'By video call', 'Via voice message'],
        answer: 1,
        vi: 'David McLain đang trò chuyện với người dẫn chương trình bằng cách nào? → Qua điện thoại.',
        explain: 'Ông đang làm việc tại đảo Sardinia (Ý) và trả lời phỏng vấn qua điện thoại ("speaking to us right now on the phone").'
      },
      {
        q: 'Why is Sardinia especially interesting to researchers?',
        options: ['People never sleep', 'Men live to the same age as women', 'Everyone is a vegetarian', 'There are no cars'],
        answer: 1,
        vi: 'Vì sao Sardinia đặc biệt thú vị? → Đàn ông sống thọ bằng phụ nữ.',
        explain: 'Thông thường nam giới có tuổi thọ thấp hơn, nhưng ở Sardinia họ sống thọ ngang bằng nữ giới.'
      },
      {
        q: 'What family habit is common on Sundays in Sardinia?',
        options: ['Going fishing together', 'Eating a big meal together', 'Visiting the gym', 'Travelling to the city'],
        answer: 1,
        vi: 'Thói quen gia đình nào phổ biến vào Chủ nhật? → Cả nhà ăn một bữa lớn cùng nhau.',
        explain: 'Đây là hành động lặp lại (Present Simple): "Every Sunday the whole family eats a big meal together."'
      },
      {
        q: 'What trend is happening among young people in Sardinia?',
        options: ['They are eating healthier food', 'They are doing more sport', 'They are eating more fast food and doing less exercise', 'They are staying in villages'],
        answer: 2,
        vi: 'Xu hướng nào đang xảy ra ở giới trẻ? → Ăn nhiều đồ ăn nhanh và tập thể dục ít hơn.',
        explain: 'Bài dùng thì hiện tại tiếp diễn (xu hướng đang thay đổi) để nói giới trẻ ăn nhiều khoai tây chiên/burger và chuyển lên thành phố.'
      }
    ]
  },
  {
    id: 'u1_t08',
    unit: 'Unit 1',
    track: 'Track 8',
    title: 'Hai hội thoại: Ở hiệu thuốc & Ở phòng khám bác sĩ',
    audio: 'audio/u1_track08.mp3',
    topic: 'Medical problems & giving advice',
    summaryVi: 'Hội thoại 1 (Hiệu thuốc): Khách bị sổ mũi và đau họng (không sốt). Dược sĩ khuyên uống thuốc 2 lần/ngày, uống nước nóng mật ong chanh, mua kẹo ngậm ho. Hội thoại 2 (Bác sĩ): Bệnh nhân đau tai và hơi sốt. Bác sĩ kê thuốc viên 1 viên x 2 lần/ngày trong 7 ngày và khuyên nghỉ ngơi trên giường.',
    keyVocab: [
      { en: 'runny nose / sore throat', vi: 'sổ mũi / đau họng' },
      { en: 'earache / temperature', vi: 'đau tai / sốt (nhiệt độ cao)' },
      { en: 'cough sweets', vi: 'kẹo ngậm giảm ho' },
      { en: 'sleepy', vi: 'buồn ngủ' }
    ],
    questions: [
      {
        q: 'In Conversation 1, what symptoms does the customer have?',
        options: ['Backache and fever', 'A runny nose and a sore throat', 'Stomach ache', 'Earache'],
        answer: 1,
        vi: 'Trong hội thoại 1, khách hàng có triệu chứng gì? → Sổ mũi và đau họng.',
        explain: 'Khách hàng nói rõ: bị sổ mũi và đau họng, và trả lời "No, it\'s normal" khi được hỏi có sốt không.'
      },
      {
        q: 'What natural drink does the pharmacist recommend?',
        options: ['Cold milk', 'Green tea', 'Hot water with honey and lemon', 'Orange juice'],
        answer: 2,
        vi: 'Dược sĩ khuyên uống gì? → Nước nóng pha mật ong và chanh.',
        explain: 'Cấu trúc khuyên nhủ trong Unit 1d: "Try drinking hot water with honey and lemon."'
      },
      {
        q: 'In Conversation 2, what medicine advice does the doctor give?',
        options: ['Take one pill twice a day for seven days', 'Take two pills once a day', 'Buy cough sweets', 'Drink cold water'],
        answer: 0,
        vi: 'Trong hội thoại 2, bác sĩ dặn uống thuốc thế nào? → 1 viên, 2 lần/ngày trong 7 ngày.',
        explain: 'Bác sĩ còn lưu ý thuốc có thể gây buồn ngủ ("make you sleepy") nên khuyên bệnh nhân đi ngủ nghỉ ngơi.'
      }
    ]
  },
  {
    id: 'u2_t09',
    unit: 'Unit 2',
    track: 'Track 9',
    title: 'Cuộc thi 3 môn phối hợp Ironman',
    audio: 'audio/u2_track09.mp3',
    topic: 'Sports competitions & numbers',
    summaryVi: 'Cuộc thi Ironman gồm 3 phần: bơi 3.86 km, đạp xe 180 km, và chạy marathon. Chung kết thế giới diễn ra tại Hawaii với khoảng 1.900 vận động viên thi đấu trước hàng nghìn khán giả.',
    keyVocab: [
      { en: 'competitor', vi: 'người thi đấu / đối thủ' },
      { en: 'spectator', vi: 'khán giả' },
      { en: 'world final', vi: 'vòng chung kết thế giới' },
      { en: 'competitive', vi: 'mang tính cạnh tranh cao' }
    ],
    questions: [
      {
        q: 'How many different races are in the Ironman competition?',
        options: ['Two', 'Three', 'Four', 'Five'],
        answer: 1,
        vi: 'Cuộc thi Ironman có bao nhiêu phần thi? → Ba phần (bơi, đạp xe, chạy).',
        explain: 'Ba môn gồm: swimming (3.86 km), cycling (180 km) và running (marathon).'
      },
      {
        q: 'How far do competitors cycle in the Ironman?',
        options: ['3.86 km', '42 km', '180 km', '1,900 km'],
        answer: 2,
        vi: 'Vận động viên đạp xe bao xa? → 180 km.',
        explain: 'Chú ý phân biệt các con số: 3.86 km (bơi), 180 km (đạp xe), 1,900 (số người thi đấu).'
      },
      {
        q: 'Where is the world final of the Ironman Championship held?',
        options: ['Mexico', 'Hawaii', 'Florida', 'London'],
        answer: 1,
        vi: 'Chung kết thế giới Ironman tổ chức ở đâu? → Hawaii.',
        explain: 'Trong bài nghe có nhắc rõ địa điểm chung kết thế giới là Hawaii.'
      }
    ]
  },
  {
    id: 'u2_t11',
    unit: 'Unit 2',
    track: 'Track 11',
    title: 'Tranh luận về thể thao cạnh tranh trong trường học (3 người nói)',
    audio: 'audio/u2_track11.mp3',
    topic: 'Opinions for & against competitive sports',
    summaryVi: 'Người 1 ủng hộ (dạy về cuộc sống, rèn sức khỏe và làm việc nhóm). Người 2 thích thể thao không cạnh tranh (không phải trẻ nào cũng giỏi thể thao; lấy ví dụ trường học Phần Lan). Người 3 cho rằng bản thân thể thao vui, vấn đề nằm ở phụ huynh quá nóng tính.',
    keyVocab: [
      { en: 'teamwork', vi: 'tinh thần làm việc nhóm' },
      { en: 'non-competitive', vi: 'không mang tính cạnh tranh' },
      { en: 'do their best', vi: 'cố gắng hết sức' },
      { en: 'hate losing', vi: 'ghét thua cuộc' }
    ],
    questions: [
      {
        q: 'Which speaker thinks competitive sports are good for teamwork and life lessons?',
        options: ['Speaker 1', 'Speaker 2', 'Speaker 3', 'None of them'],
        answer: 0,
        vi: 'Người nói nào ủng hộ thể thao cạnh tranh? → Người nói 1.',
        explain: 'Người 1 nhấn mạnh việc học thắng thua dạy kỹ năng sống và thi đấu theo đội rèn teamwork.'
      },
      {
        q: 'Which country does Speaker 2 mention as a good example of non-competitive schools?',
        options: ['Sweden', 'Japan', 'Finland', 'Canada'],
        answer: 2,
        vi: 'Người nói 2 nhắc đến quốc gia nào? → Phần Lan (Finland).',
        explain: 'Người 2 nói các trường ở Phần Lan đạt kết quả tốt dù không tổ chức thể thao mang tính cạnh tranh.'
      },
      {
        q: 'According to Speaker 3, what is the real problem on sports day?',
        options: ['The weather', 'Too many students', 'Some competitive parents shouting at kids', 'Expensive prizes'],
        answer: 2,
        vi: 'Theo người 3, vấn đề thật sự là gì? → Một số phụ huynh quá cay cú, la hét con cái.',
        explain: 'Người 3 cho rằng học sinh rất thích ngày hội thể thao, chỉ có vài phụ huynh ghét thua cuộc và phản ứng thái quá.'
      }
    ]
  },
  {
    id: 'u2_t15',
    unit: 'Unit 2',
    track: 'Track 15',
    title: 'Chọn câu lạc bộ để tham gia (Nhiếp ảnh / Kịch / Chạy bộ)',
    audio: 'audio/u2_track15.mp3',
    topic: 'Talking about interests, plans & encouraging',
    summaryVi: 'Hai người bạn xem quảng cáo 3 câu lạc bộ theo thứ tự: (1) Nhiếp ảnh (bận quá không có thời gian), (2) Nhóm kịch (ngại đứng trước đám đông và hát chưa hay), (3) Nhóm chạy bộ tối thứ Tư (thân thiện với người mới bắt đầu).',
    keyVocab: [
      { en: 'good at + V-ing', vi: 'giỏi làm gì' },
      { en: 'interested in + V-ing', vi: 'hứng thú với việc gì' },
      { en: 'enthusiasm', vi: 'sự nhiệt huyết' },
      { en: 'beginner\'s group', vi: 'nhóm cho người mới bắt đầu' }
    ],
    questions: [
      {
        q: 'In what order do the friends discuss the three clubs?',
        options: [
          'Running → Theatre → Photography',
          'Photography → Theatre → Running',
          'Theatre → Running → Photography',
          'Photography → Running → Theatre'
        ],
        answer: 1,
        vi: 'Thứ tự thảo luận 3 CLB là gì? → Nhiếp ảnh → Kịch → Chạy bộ.',
        explain: 'Đầu tiên nói về CLB nhiếp ảnh ("good at doing that"), sau đó chuyển sang diễn xuất/ca hát (nhóm kịch), cuối cùng chốt nhóm chạy bộ tối thứ Tư.'
      },
      {
        q: 'Why does Speaker B refuse the theatre group?',
        options: ['It is too expensive', 'It meets on weekends', 'B hates standing up in front of people', 'B has no uniform'],
        answer: 2,
        vi: 'Vì sao người B từ chối nhóm kịch? → Ghét đứng trước đám đông.',
        explain: 'Câu gốc dùng cấu trúc hate + V-ing: "hate standing up in front of people."'
      }
    ]
  },
  {
    id: 'u3_t17',
    unit: 'Unit 3',
    track: 'Track 17',
    title: 'Bức ảnh chuyến tàu đông đúc ở Dhaka, Bangladesh',
    audio: 'audio/u3_track17.mp3',
    topic: 'Describing a transport photo',
    summaryVi: 'Bức ảnh chụp vào cuối tháng Ramadan ở Bangladesh khi rất nhiều người về quê. Vé tàu bán hết nhanh chóng nên hành khách thường ngồi trên nóc tàu; người phụ nữ trong ảnh phải ngồi giữa hai toa tàu vì trên nóc cũng hết chỗ.',
    keyVocab: [
      { en: 'sell out', vi: 'bán hết vé' },
      { en: 'between the carriages', vi: 'giữa các toa tàu' },
      { en: 'space', vi: 'chỗ trống' }
    ],
    questions: [
      {
        q: 'Why are so many people travelling in the photo?',
        options: ['Because of a football match', 'It was the end of Ramadan', 'Because train tickets are free', 'Because of a storm'],
        answer: 1,
        vi: 'Vì sao có quá nhiều người đi tàu? → Vì cuối tháng lễ Ramadan.',
        explain: 'Dịp cuối Ramadan là lúc người dân Bangladesh đồng loạt về quê nên lượng khách tăng đột biến.'
      },
      {
        q: 'Why is the woman sitting between the carriages?',
        options: ['She likes the view', 'Tickets sold out and there is no space on top', 'She is the train driver', 'She lost her seat'],
        answer: 1,
        vi: 'Vì sao cô ấy ngồi giữa hai toa tàu? → Vé đã bán hết và trên nóc tàu không còn chỗ.',
        explain: 'Cả hai lý do đều được nêu rõ trong bài nghe.'
      }
    ]
  },
  {
    id: 'u3_t21',
    unit: 'Unit 3',
    track: 'Track 21',
    title: 'Lạc đà ở sa mạc & Chó kéo xe Husky ở Alaska',
    audio: 'audio/u3_track21.mp3',
    topic: 'Animal transport & comparatives (as ... as)',
    summaryVi: 'Sa mạc nóng 50°C: lạc đà đi 40 km/ngày, nhịn uống 3–5 ngày, không bị lún cát như ô tô (tiếng Ả Rập có 160 từ chỉ lạc đà). Alaska mùa đông âm 50°C: xe ô tô dễ đóng băng, nên đi xe trượt kéo bởi 6–8 chú chó Husky; có giải đua Iditarod dài 1.600 km.',
    keyVocab: [
      { en: 'reliable', vi: 'đáng tin cậy' },
      { en: 'get stuck', vi: 'bị mắc kẹt' },
      { en: 'engine freezes', vi: 'động cơ bị đóng băng' },
      { en: 'sledge', vi: 'xe trượt tuyết' }
    ],
    questions: [
      {
        q: 'How long can a camel go without water?',
        options: ['1 to 2 days', '3 to 5 days', '7 to 10 days', 'Over two weeks'],
        answer: 1,
        vi: 'Lạc đà có thể nhịn uống nước bao lâu? → 3 đến 5 ngày.',
        explain: 'Trong bài nghe phân biệt rõ: 40 km/ngày (quãng đường), 3–5 ngày (nhịn nước), 50°C (nhiệt độ sa mạc).'
      },
      {
        q: 'How many huskies usually pull a sledge team?',
        options: ['Between 2 and 4', 'Between 6 and 8', 'Around 20', 'Over 100'],
        answer: 1,
        vi: 'Một đội xe trượt tuyết thường có bao nhiêu con chó Husky? → Từ 6 đến 8 con.',
        explain: 'Đề bài thường hỏi các con số: -50°C (nhiệt độ mùa đông Alaska), 6–8 con (một đội), 1,600 km (đường đua Iditarod).'
      },
      {
        q: 'What is the length of the Iditarod race in Alaska?',
        options: ['160 km', '600 km', '1,600 km', '16,000 km'],
        answer: 2,
        vi: 'Chiều dài giải đua chó kéo xe Iditarod là bao nhiêu? → 1.600 km.',
        explain: '"one thousand six hundred kilometres" = 1.600 km.'
      }
    ]
  },
  {
    id: 'u3_t24',
    unit: 'Unit 3',
    track: 'Track 24',
    title: '5 đoạn hội thoại trên đường ra sân bay (Javier & Shelley)',
    audio: 'audio/u3_track24.mp3',
    topic: 'Going on a journey — Taxi / Bus / Train / Airport',
    summaryVi: 'Javier bắt taxi ra ga tàu hỏa (£6.30, không lấy hóa đơn), mua vé tàu khứ hồi hạng hai đi sân bay (£14.50, sân ga số 6). Shelley đi xe buýt tới nhà ga phía Bắc (£2, vé một chiều), làm thủ tục sân bay không ký gửi hành lý (chỉ có xách tay).',
    keyVocab: [
      { en: 'single / return ticket', vi: 'vé một chiều / vé khứ hồi' },
      { en: 'platform / gate', vi: 'sân ga (tàu hỏa) / cửa ra máy bay' },
      { en: 'carry-on', vi: 'hành lý xách tay' },
      { en: 'window or aisle', vi: 'ghế cửa sổ hay ghế lối đi' }
    ],
    questions: [
      {
        q: 'Where does Javier want to go in the taxi?',
        options: ['The bus station', 'The train station', 'The hotel', 'The city centre'],
        answer: 1,
        vi: 'Javier muốn taxi chở đi đâu? → Ga tàu hỏa (the train station).',
        explain: 'Tài xế hỏi "Bus or train?" và Javier xác nhận "the train station."'
      },
      {
        q: 'How much is Javier\'s taxi fare and does he want a receipt?',
        options: ['£6.30, Yes', '£6.30, No', '£14.50, Yes', '£2.00, No'],
        answer: 1,
        vi: 'Tiền taxi của Javier là bao nhiêu và anh ấy có lấy hóa đơn không? → £6.30 và Không.',
        explain: 'Khi tài xế hỏi "Do you want a receipt?", Javier trả lời "No, it\'s OK, thanks."'
      },
      {
        q: 'Which platform does Javier\'s train leave from?',
        options: ['Platform 2', 'Platform 4', 'Platform 6', 'Platform 8'],
        answer: 2,
        vi: 'Tàu của Javier rời sân ga số mấy? → Sân ga số 6 (Platform 6).',
        explain: 'Lưu ý: tàu hỏa dùng "platform", máy bay dùng "gate" (cửa ra).'
      },
      {
        q: 'How many bags does Shelley check in at the airport?',
        options: ['None', 'One', 'Two', 'Three'],
        answer: 0,
        vi: 'Shelley ký gửi bao nhiêu túi hành lý? → Không cái nào (None).',
        explain: 'Shelley chỉ mang theo hành lý xách tay ("I only have this carry-on").'
      }
    ]
  },
  {
    id: 'u4_t26',
    unit: 'Unit 4',
    track: 'Track 26',
    title: 'Vic và sở thích thám hiểm hang động ở Tennessee',
    audio: 'audio/u4_track26.mp3',
    topic: 'Challenges, risks & teamwork',
    summaryVi: 'Vic làm việc tại ngân hàng nên cuối tuần thích vận động bằng cách đi thám hiểm hang động (caving). Đồng nghiệp cho rằng anh hơi điên vì nguy hiểm. Vic luôn đi theo đội để hỗ trợ nhau. Hang khó nhất là Rumbling Falls Cave (xuống hố sâu khoảng 20m bằng dây, bò gần 1km).',
    keyVocab: [
      { en: 'take a risk', vi: 'chấp nhận rủi ro' },
      { en: 'challenge', vi: 'thử thách' },
      { en: 'achievement', vi: 'thành tựu' },
      { en: 'physically fit', vi: 'khỏe mạnh về thể chất' }
    ],
    questions: [
      {
        q: 'Why do Vic\'s colleagues think his hobby is "a bit crazy"?',
        options: ['It is very expensive', 'It is dangerous', 'It takes too long', 'He goes alone'],
        answer: 1,
        vi: 'Vì sao đồng nghiệp nghĩ sở thích của Vic hơi điên rồ? → Vì nó nguy hiểm.',
        explain: 'Trong bài nghe Vic giải thích rõ đồng nghiệp nói thám hiểm hang động là "dangerous".'
      },
      {
        q: 'Why is it important for cavers to work in teams?',
        options: ['To save money', 'To look after each other when facing different challenges', 'To take better photos', 'To finish quickly'],
        answer: 1,
        vi: 'Tại sao thám hiểm hang động cần làm việc nhóm? → Để chăm sóc/hỗ trợ nhau khi gặp thử thách.',
        explain: 'Mỗi hang động có một thử thách khác nhau nên đi theo nhóm để bảo vệ lẫn nhau.'
      }
    ]
  },
  {
    id: 'u4_t30',
    unit: 'Unit 4',
    track: 'Track 30',
    title: 'Câu chuyện có thật của hai nhà leo núi Joe Simpson & Simon Yates',
    audio: 'audio/u4_track30.mp3',
    topic: 'Past Simple vs Past Continuous (An impossible decision)',
    summaryVi: 'Tháng 5/1985, hai nhà leo núi giàu kinh nghiệm và tích cực leo đỉnh Siula Grande (dãy Andes). Khi đi xuống trời có tuyết, Simpson gãy đầu gối rồi trượt rơi khỏi vách đá treo lơ lửng. Yates buộc phải cắt dây để tự cứu mình. Tưởng bạn đã chết, nhưng 3 ngày sau Simpson bò về gần lều kêu cứu và sống sót kỳ diệu.',
    keyVocab: [
      { en: 'experienced / positive', vi: 'giàu kinh nghiệm / tích cực' },
      { en: 'impossible decision', vi: 'quyết định bất khả thi / cực kỳ khó khăn' },
      { en: 'cut the rope', vi: 'cắt sợi dây' },
      { en: 'survive', vi: 'sống sót' }
    ],
    questions: [
      {
        q: 'What two personal qualities did Simpson and Yates have?',
        options: ['Kind and friendly', 'Experienced and positive', 'Patient and quiet', 'Rich and famous'],
        answer: 1,
        vi: 'Hai phẩm chất của Simpson và Yates là gì? → Giàu kinh nghiệm và tích cực.',
        explain: 'Đây là hai tính từ phẩm chất cá nhân ở Unit 4b: "experienced climbers and positive about the challenge."'
      },
      {
        q: 'What difficult decision did Simon Yates make?',
        options: ['He called a helicopter', 'He left the mountain immediately', 'He cut the rope', 'He climbed back up'],
        answer: 2,
        vi: 'Quyết định khó khăn của Yates là gì? → Ông ấy đã cắt sợi dây.',
        explain: 'Sợi dây kéo nặng có nguy cơ làm cả hai rơi chết, nên ở giây cuối cùng Yates buộc phải cắt dây.'
      },
      {
        q: 'What did Yates hear at midnight three days later?',
        options: ['The wind blowing', 'Someone shouting his name', 'A bear near the tent', 'A phone ringing'],
        answer: 1,
        vi: 'Ba ngày sau vào nửa đêm, Yates nghe thấy gì? → Ai đó đang hét gọi tên ông.',
        explain: 'Simpson vẫn sống sót, tự bò về lều và gọi tên bạn.'
      }
    ]
  },
  {
    id: 'u4_t33',
    unit: 'Unit 4',
    track: 'Track 33',
    title: 'Chuyến cắm trại nhớ đời của Mark',
    audio: 'audio/u4_track33.mp3',
    topic: 'Telling a story & reacting to good/bad news',
    summaryVi: 'Ban đầu rất tệ: xuất phát muộn, xe hỏng sau nửa tiếng. May mắn có gara gần đó thợ sửa giúp. Đến khu cắm trại thì trời đã tối đen và mưa. Cuối cùng họ tìm được một khách sạn đẹp, ấm áp gần đó và ở luôn suốt cuối tuần.',
    keyVocab: [
      { en: 'First / After / Finally / In the end', vi: 'Đầu tiên / Sau đó / Cuối cùng' },
      { en: 'Fortunately', vi: 'May mắn thay' },
      { en: 'broke down', vi: 'bị hỏng (xe cộ)' },
      { en: 'mechanic', vi: 'thợ sửa xe' }
    ],
    questions: [
      {
        q: 'What happened to the car after half an hour?',
        options: ['It ran out of petrol', 'It broke down', 'It hit a tree', 'It got lost'],
        answer: 1,
        vi: 'Điều gì xảy ra với chiếc xe sau nửa tiếng? → Nó bị hỏng.',
        explain: 'Cụm động từ quá khứ của "break down" (hỏng xe) là "broke down".'
      },
      {
        q: 'Who helped Mark and his friends fix the car?',
        options: ['A police officer', 'A tourist', 'A mechanic', 'A farmer'],
        answer: 2,
        vi: 'Ai đã giúp sửa xe? → Một người thợ sửa xe (mechanic).',
        explain: 'May mắn có gara gần đó ("Fortunately, there was a garage nearby") và thợ máy đã sửa giúp.'
      },
      {
        q: 'Where did they stay for the whole weekend in the end?',
        options: ['In their car', 'In a tent in the rain', 'In a nice warm hotel down the road', 'At a friend\'s house'],
        answer: 2,
        vi: 'Cuối cùng họ ở đâu suốt cuối tuần? → Một khách sạn đẹp và ấm áp cuối đường.',
        explain: 'Dù mở đầu thảm họa, câu chuyện có kết thúc có hậu nhờ khách sạn gần đó.'
      }
    ]
  }
];

const EXAMS = [
  {
    id: 'exam1',
    title: 'Đề 1: Bám sát cấu trúc Test 1 (File Word)',
    subtitle: 'Đầy đủ 5 phần: Conversation, Grammar & Vocab, Reading, Writing, Listening (10 điểm)',
    badge: 'Chuẩn đề thi',
    badgeClass: 'bg-indigo-100 text-indigo-700',
    durationMin: 45,
    conversationOrder: {
      title: 'I.1 Put the conversation in order (1–7) (1 điểm)',
      subtitle: 'Tình huống làm thủ tục tại sân bay (Unit 3d). Bấm ▲ / ▼ để sắp xếp từ đầu đến cuối.',
      items: [
        { id: 'c1', text: 'Attendant: Can I see your passport?', role: 'A' },
        { id: 'c2', text: 'Passenger: Here you are.', role: 'P' },
        { id: 'c3', text: 'Attendant: That’s OK. How many bags are you checking in?', role: 'A' },
        { id: 'c4', text: 'Passenger: None. I only have this carry-on.', role: 'P' },
        { id: 'c5', text: 'Attendant: OK. Window or aisle?', role: 'A' },
        { id: 'c6', text: 'Passenger: Er, I don’t mind, but can I have a seat next to my friend?', role: 'P' },
        { id: 'c7', text: 'Attendant: Yes, you can.', role: 'A' }
      ],
      vi: 'Nhân viên: Tôi xem hộ chiếu của bạn được không? → Hành khách: Của bạn đây. → Nhân viên: Được rồi. Bạn ký gửi mấy túi hành lý? → Hành khách: Không có. Tôi chỉ có hành lý xách tay này thôi. → Nhân viên: OK. Bạn ngồi cạnh cửa sổ hay lối đi? → Hành khách: Sao cũng được, nhưng tôi ngồi cạnh bạn tôi được không? → Nhân viên: Được chứ.',
      explain: 'Thứ tự chuẩn của thủ tục check-in sân bay (Unit 3d): (1) Hỏi hộ chiếu → (2) Đưa hộ chiếu → (3) Hỏi số hành lý ký gửi → (4) Trả lời chỉ có xách tay → (5) Hỏi chọn ghế cửa sổ/lối đi → (6) Xin ngồi cạnh bạn → (7) Đồng ý.'
    },
    conversationFill: {
      title: 'I.2 Complete the conversation using the words in the box (1 điểm)',
      wordBank: ['Oh no! Why', 'What did you do', 'beginning', 'Unfortunately', 'What happened then'],
      lines: [
        { speaker: 'A', text: 'How was your camping trip?' },
        { speaker: 'B', text: 'At the {0}, everything was perfect. The weather was sunny, and we set up our tent near a river.' },
        { speaker: 'A', text: 'Really? {1}?' },
        { speaker: 'B', text: 'Then it started to get dark. Luckily, we found dry wood and made a fire.' },
        { speaker: 'A', text: 'That was a good idea! What did you do after that?' },
        { speaker: 'B', text: 'Next, while we were cooking dinner, we heard a strange noise.' },
        { speaker: 'A', text: '{2}?' },
        { speaker: 'B', text: '{3}, a bear appeared near the campsite.' },
        { speaker: 'A', text: 'Really? {4}?' },
        { speaker: 'B', text: 'Luckily, we stayed calm and it walked away slowly.' },
        { speaker: 'A', text: 'That was a good idea!' }
      ],
      answers: ['beginning', 'Oh no! Why', 'What happened then', 'Unfortunately', 'What did you do'],
      explain: [
        'Cụm từ cố định kể chuyện (Unit 4d): "At the beginning" = Lúc bắt đầu / Ban đầu.',
        'Hỏi lý do tiếp nối khi thấy bạn kể có biến cố sau khi mọi thứ đang hoàn hảo: "Oh no! Why?" (Ôi không! Tại sao thế?).',
        'Hỏi diễn biến tiếp theo sau tiếng động lạ: "What happened then?" (Sau đó chuyện gì xảy ra?).',
        'Giới thiệu tin xấu (con gấu xuất hiện): "Unfortunately," (Không may thay,).',
        'Hỏi cách xử lý tình huống khi gặp gấu: "What did you do?" (Bạn đã làm gì?).'
      ],
      vi: 'A: Chuyến cắm trại thế nào? B: Ban đầu mọi thứ đều hoàn hảo, trời nắng và tụi mình dựng lều gần sông. A: Thật á? Ôi không, sao vậy? B: Sau đó trời tối dần. May thay tụi mình tìm được củi khô nhóm lửa. A: Hay quá! Tiếp theo tụi bạn làm gì? B: Khi đang nấu bữa tối thì nghe tiếng động lạ. A: Rồi chuyện gì xảy ra? B: Không may thay, một con gấu xuất hiện gần bãi trại. A: Thật sao? Bạn đã làm gì? B: May mà tụi mình giữ bình tĩnh nên nó từ từ bỏ đi.'
    },
    grammarVocab: [
      {
        q: 'Regular exercise _______ to burn up excess calories.',
        options: ['help', 'helps', 'helping', 'helped'],
        answer: 1,
        vi: 'Tập thể dục đều đặn giúp đốt cháy lượng calo dư thừa.',
        explain: 'Đây là sự thật hiển nhiên → dùng Hiện tại đơn (Present Simple). Chủ ngữ "Regular exercise" (danh từ không đếm được, số ít) nên động từ thêm -s → "helps".'
      },
      {
        q: 'Sylvia isn’t interested in _______ races.',
        options: ['to win', 'wining', 'won', 'winning'],
        answer: 3,
        vi: 'Sylvia không hứng thú với việc chiến thắng các cuộc đua.',
        explain: 'Sau giới từ "in" dùng V-ing (Unit 2b). Lưu ý quy tắc chính tả: "win" có 1 nguyên âm + 1 phụ âm nên gấp đôi chữ "n" → "winning" (không phải "wining").'
      },
      {
        q: 'We were driving home when the car _______ down.',
        options: ['breaks', 'was broken', 'broke', 'was breaking'],
        answer: 2,
        vi: 'Chúng tôi đang lái xe về nhà thì xe bị hỏng.',
        explain: 'Cấu trúc kết hợp Quá khứ tiếp diễn (hành động dài đang diễn ra: were driving) + when + Quá khứ đơn (hành động ngắn xen vào: broke down). Quá khứ của "break" là "broke".'
      },
      {
        q: 'He is a very _______ climber. He started mountaineering when he was a child.',
        options: ['kind', 'experienced', 'positive', 'intelligent'],
        answer: 1,
        vi: 'Anh ấy là một nhà leo núi rất giàu kinh nghiệm. Anh ấy bắt đầu leo núi từ khi còn nhỏ.',
        explain: 'Vì đã tập từ nhỏ nên anh ấy "experienced" (giàu kinh nghiệm). Loại: kind (tốt bụng), positive (tích cực), intelligent (thông minh).'
      },
      {
        q: 'Finishing the marathon was very _______, but I did it in the end.',
        options: ['challenge', 'challenging', 'risk', 'patient'],
        answer: 1,
        vi: 'Hoàn thành cuộc chạy marathon rất đầy thử thách, nhưng cuối cùng tôi đã làm được.',
        explain: 'Sau động từ "was" và trạng từ "very" cần một tính từ mô tả sự việc → "challenging" (đầy thử thách). "challenge" và "risk" là danh từ; "patient" (kiên nhẫn) dùng cho người.'
      },
      {
        q: 'Choose the word whose underlined -ed ending is pronounced differently:',
        options: ['lived', 'changed', 'climbed', 'danced'],
        answer: 3,
        vi: 'Chọn từ có đuôi -ed phát âm khác: danced.',
        explain: 'Quy tắc phát âm đuôi -ed (Unit 4a): sau âm vô thanh /s/ (dance → danced) đọc là /t/. Còn live /v/, change /dʒ/, climb /m/ đều là âm hữu thanh nên -ed đọc là /d/.'
      },
      {
        q: 'Which _______ does the train to Dublin leave from?',
        options: ['gate', 'aisle', 'terminal', 'platform'],
        answer: 3,
        vi: 'Chuyến tàu đi Dublin rời khỏi sân ga số mấy?',
        explain: 'Tàu hỏa dùng "platform" (sân ga). Còn "gate" (cửa ra máy bay), "terminal" (nhà ga sân bay), "aisle" (lối đi giữa hàng ghế).'
      },
      {
        q: 'I _______ a group of dolphins while I _______.',
        options: ['see / swim', 'saw / was swimming', 'saw / swam', 'was seeing / was swimming'],
        answer: 1,
        vi: 'Tôi đã nhìn thấy một đàn cá heo trong khi tôi đang bơi.',
        explain: 'Hành động đang diễn ra liên tục sau "while" chia Quá khứ tiếp diễn (was swimming). Hành động ngắn đột ngột xảy ra (thấy cá heo) chia Quá khứ đơn (saw).'
      },
      {
        q: 'For commuting and daytime travel in our town, the _______ form of transport is the bus.',
        options: ['popular', 'more popular', 'most popular', 'most popularest'],
        answer: 2,
        vi: 'Đối với việc đi làm và di chuyển ban ngày ở thị trấn của chúng tôi, phương tiện phổ biến nhất là xe buýt.',
        explain: 'Có mạo từ "the" phía trước → so sánh nhất. "popular" là tính từ dài (3 âm tiết) nên dùng "the most popular". Không bao giờ dùng "most popularest".'
      },
      {
        q: 'Please _______ the children _______ from school on my way home from work.',
        options: ['collect / up', 'drop / off', 'pick / up', 'pick / off'],
        answer: 2,
        vi: 'Vui lòng đón lũ trẻ ở trường trên đường đi làm về nhé.',
        explain: 'Cụm động từ Unit 3c: "pick up" = đón ai đó (pick up the children from school). "drop off" = thả xuống/đưa tới nơi.'
      }
    ],
    reading: [
      {
        title: 'Passage 1: Choosing Greener Ways to Travel',
        text: 'When visitors explore a new city, choosing environmentally friendly transport can make the trip both greener and more enjoyable. Walking is the slowest option, yet it creates zero pollution and lets you discover hidden streets — just wear comfortable shoes. Cycling is another great choice: many hotels lend free bicycles, and city bike-share stations let you pick up a bike for a small fee, which is still far cheaper than taking a taxi. For longer trips inside a city, public transport is convenient; checking the official city transport website before leaving saves valuable time because you can read maps and routes in advance. Between cities, buses, trains, and ferries are usually greener than private cars or planes. If renting a car is unavoidable, asking for a hybrid or electric model and booking hotels with charging stations can lower your carbon footprint.',
        questions: [
          {
            q: 'Which way of travelling creates the least pollution according to the text?',
            options: ['Cycling', 'Driving an electric car', 'Walking', 'Taking a ferry'],
            answer: 2,
            vi: 'Cách di chuyển nào ít gây ô nhiễm nhất theo bài? → Đi bộ.',
            explain: 'Bài viết nêu rõ: "Walking is the slowest option, yet it creates zero pollution" (tạo ra lượng ô nhiễm bằng 0).'
          },
          {
            q: 'Where can travellers sometimes borrow bicycles for free?',
            options: ['At train stations', 'At many hotels', 'At airports', 'At bus stops'],
            answer: 1,
            vi: 'Du khách đôi khi có thể mượn xe đạp miễn phí ở đâu? → Ở nhiều khách sạn.',
            explain: 'Thông tin trong bài: "many hotels lend free bicycles".'
          },
          {
            q: 'Why is city bike-share praised in the passage?',
            options: ['It is faster than a plane', 'It is much cheaper than a taxi', 'It is always completely free', 'It works between countries'],
            answer: 1,
            vi: 'Vì sao xe đạp công cộng được khen? → Rẻ hơn nhiều so với taxi.',
            explain: 'Bài viết nhấn mạnh: dù tốn phí nhỏ nhưng "still far cheaper than taking a taxi".'
          },
          {
            q: 'Why should travellers check the city website before their trip?',
            options: ['To buy plane tickets', 'To get free bike helmets', 'To save time by checking maps and routes early', 'To find taxi drivers'],
            answer: 2,
            vi: 'Vì sao nên kiểm tra trang web thành phố trước chuyến đi? → Để tiết kiệm thời gian nhờ xem trước bản đồ và tuyến đường.',
            explain: 'Câu gốc: "checking the official city transport website before leaving saves valuable time".'
          },
          {
            q: 'Which pair of options is usually greener for inter-city travel?',
            options: ['Private cars and planes', 'Trains and ferries', 'Taxis and cars', 'Helicopters and buses'],
            answer: 1,
            vi: 'Cặp phương tiện nào thường xanh hơn khi đi giữa các thành phố? → Tàu hỏa và phà.',
            explain: 'Bài viết liệt kê "buses, trains, and ferries are usually greener than private cars or planes".'
          }
        ]
      },
      {
        title: 'Passage 2: Surviving the Frozen Antarctic (An Expedition Story)',
        text: 'Between 1914 and 1917, polar explorer Ernest Shackleton led the famous Endurance expedition hoping to cross the Antarctic continent. Disaster struck when pack ice trapped and crushed their ship, forcing the crew to camp on drifting ice floes with freezing winds, bitter cold, and limited food. Showing calm leadership, Shackleton kept morale high and guided the men in small lifeboats to remote Elephant Island. Knowing rescue ships were unlikely to spot them there, Shackleton sailed over 800 miles through dangerous Southern Ocean storms to South Georgia Island to seek help. After reaching land and organising a rescue mission, every single member of the expedition returned home alive. Their story remains a timeless lesson in courage, teamwork, and determination.',
        questions: [
          {
            q: 'What is the main focus of the passage?',
            options: ['How to build a wooden ship', 'The courage and success of the Endurance survival expedition', 'Tourism in South Georgia Island', 'Climate change in Europe'],
            answer: 1,
            vi: 'Ý chính của đoạn văn là gì? → Lòng dũng cảm và thành công sống sót của đoàn thám hiểm Endurance.',
            explain: 'Toàn bộ đoạn văn kể lại hành trình vượt khó để cả đoàn sống sót kỳ diệu.'
          },
          {
            q: 'What was the original goal of the expedition?',
            options: ['To climb Mount Everest', 'To cross the Antarctic continent', 'To sail around Africa', 'To discover gold'],
            answer: 1,
            vi: 'Mục tiêu ban đầu của chuyến đi là gì? → Băng qua lục địa Nam Cực.',
            explain: 'Ngay câu đầu: "hoping to cross the Antarctic continent."'
          },
          {
            q: 'What hardships did the crew face on the ice floes?',
            options: ['Heavy rain and mosquitoes', 'Freezing winds, bitter cold, and limited food', 'Too much sunlight', 'Crowded cities'],
            answer: 1,
            vi: 'Đoàn thám hiểm chịu đựng khó khăn gì trên băng trôi? → Gió lạnh buốt và lương thực hạn chế.',
            explain: 'Đoạn văn nêu rõ "freezing winds, bitter cold, and limited food".'
          },
          {
            q: 'Where did Shackleton sail to look for rescue help?',
            options: ['Australia', 'South Georgia Island', 'New Zealand', 'The North Pole'],
            answer: 1,
            vi: 'Shackleton đã chèo thuyền đi đâu để tìm cứu viện? → Đảo South Georgia.',
            explain: 'Đoạn văn nêu rõ ông đã vượt hơn 800 dặm tới "South Georgia Island".'
          },
          {
            q: 'What was the final outcome of the expedition?',
            options: ['Half of the crew survived', 'Only Shackleton survived', 'Every crew member survived', 'They never reached land'],
            answer: 2,
            vi: 'Kết cục cuối cùng ra sao? → Tất cả thành viên đều sống sót.',
            explain: 'Câu áp chót: "every single member of the expedition returned home alive."'
          }
        ]
      }
    ],
    writingRearrange: [
      {
        words: ['Puzzles', 'and', 'games', 'can', 'improve', 'memory', 'in', 'the elderly.'],
        answer: 'Puzzles and games can improve memory in the elderly.',
        vi: 'Các câu đố và trò chơi có thể cải thiện trí nhớ ở người lớn tuổi.',
        explain: 'Cấu trúc: Chủ ngữ (Puzzles and games) + động từ khuyết thiếu (can) + V nguyên mẫu (improve) + tân ngữ (memory) + nơi chốn/đối tượng (in the elderly).'
      },
      {
        words: ['A bus', 'is', 'a bit', 'slower', 'than', 'a bicycle', 'in', 'the', 'rush hour.'],
        answer: 'A bus is a bit slower than a bicycle in the rush hour.',
        vi: 'Xe buýt chậm hơn xe đạp một chút vào giờ cao điểm.',
        explain: 'Cấu trúc so sánh hơn có bổ ngữ mức độ nhỏ (Unit 3b): S + be + a bit + adj-er + than + N.'
      },
      {
        words: ['Living', 'in', 'the nature', 'is', 'very', 'important', 'to', 'our health.'],
        answer: 'Living in the nature is very important to our health.',
        vi: 'Sống gần thiên nhiên rất quan trọng đối với sức khỏe của chúng ta.',
        explain: 'Danh động từ (V-ing) làm chủ ngữ (Unit 2b): "Living in the nature" đi với động từ số ít "is".'
      },
      {
        words: ['I', 'started', 'playing', 'badminton', 'ten', 'years', 'ago.'],
        answer: 'I started playing badminton ten years ago.',
        vi: 'Tôi bắt đầu chơi cầu lông cách đây mười năm.',
        explain: 'Thì quá khứ đơn với "ago". Sau động từ "start" dùng V-ing (playing badminton).'
      },
      {
        words: ['Taxis', 'are', 'the', 'most', 'expensive', 'type of transport.'],
        answer: 'Taxis are the most expensive type of transport.',
        vi: 'Taxi là loại phương tiện giao thông đắt tiền nhất.',
        explain: 'So sánh nhất với tính từ dài "expensive" → "the most expensive".'
      }
    ],
    writingPrompts: [
      {
        prompt: 'My sister / be / good / paint.',
        answer: 'My sister is good at painting.',
        alt: ['My sister is good at painting'],
        vi: 'Chị/em gái của tôi vẽ rất giỏi.',
        explain: 'Cấu trúc Unit 2d: be good at + V-ing (giỏi làm gì). "My sister" số ít → "is".'
      },
      {
        prompt: 'While / they / walk / they / get / lost.',
        answer: 'While they were walking, they got lost.',
        alt: ['While they were walking they got lost.'],
        vi: 'Trong khi họ đang đi bộ, họ bị lạc đường.',
        explain: 'Unit 4b: While + QKTD (were walking), QKĐ (got lost).'
      },
      {
        prompt: 'What / you / usually / feel like / do / after a day at work?',
        answer: 'What do you usually feel like doing after a day at work?',
        alt: ['What do you usually feel like doing after a day at work'],
        vi: 'Bạn thường muốn làm gì sau một ngày làm việc?',
        explain: 'Unit 1c: feel like + V-ing (cảm thấy muốn làm gì). Trạng từ "usually" đứng trước động từ thường.'
      },
      {
        prompt: 'How / he / cross / the Atlantic Ocean / 2013?',
        answer: 'How did he cross the Atlantic Ocean in 2013?',
        alt: ['How did he cross the Atlantic Ocean in 2013'],
        vi: 'Ông ấy đã băng qua Đại Tây Dương vào năm 2013 bằng cách nào?',
        explain: 'Unit 4a (câu hỏi Quá khứ đơn): How + did + S + V nguyên mẫu...? Năm dùng giới từ "in".'
      },
      {
        prompt: 'Riding / bike / here / be not / safe as / going / foot.',
        answer: 'Riding a bike here is not as safe as going on foot.',
        alt: ['Riding a bike here isn\'t as safe as going on foot.', 'Riding a bike here is not as safe as going on foot'],
        vi: 'Đi xe đạp ở đây không an toàn bằng đi bộ.',
        explain: 'Unit 3b: so sánh không bằng "not as + adj + as". Đi bộ = "on foot".'
      }
    ],
    listeningA: {
      title: 'V.A Listen and fill in the blanks (1 điểm) — Nguồn: Unit 3a (Track 19)',
      audio: 'audio/u3_track19.mp3',
      text: 'A: Sorry I’m late. {0} in the morning is the worst time for traffic.\nB: I know what you mean. My bicycle is faster than your car in the rush hour!\nA: I’m sure it is, but I travel further than you. It’d take me hours by bicycle.\nB: There’s also the cost of {1}. It’s so expensive!\nA: Tell me about it. In fact, last week I went to look at an electric car.\nB: Good idea. They’re better for the {2}.\nA: They’re better, but they’re also more expensive. In fact, a new {3} car is the most expensive type of car.\nB: Really? Anyway, what about public transport? Isn’t there a bus stop near your house?\nA: Yes, but the {4} bus takes over an hour. It stops everywhere!',
      answers: ['Eight thirty', 'petrol', 'environment', 'electric', 'fastest'],
      alt: [
        ['eight thirty', '8:30', '8.30', 'eight-thirty'],
        ['petrol', 'fuel'],
        ['environment'],
        ['electric'],
        ['fastest']
      ],
      vi: 'A: Xin lỗi tôi đến trễ. 8h30 sáng là thời điểm kẹt xe tệ nhất. B: Đúng rồi, xe đạp tôi nhanh hơn ô tô bạn trong giờ cao điểm! A: Chắc vậy, nhưng nhà tôi xa hơn. B: Chưa kể tiền xăng đắt quá! A: Tuần trước tôi đi xem xe điện. B: Tốt cho môi trường đấy. A: Nhưng đắt hơn, xe điện mới là loại đắt nhất. B: Thế còn xe buýt? A: Chuyến nhanh nhất cũng mất hơn 1 tiếng vì dừng mọi trạm.',
      explain: [
        '"Eight thirty" (8:30) — thời điểm giao thông đông nhất được nhắc ngay câu đầu.',
        '"petrol" (xăng) — chi phí nhiên liệu đắt đỏ.',
        '"environment" (môi trường) — xe điện thân thiện hơn với môi trường.',
        '"electric" (chạy điện) — "a new electric car is the most expensive type of car".',
        '"fastest" (nhanh nhất) — dạng so sánh nhất đi sau mạo từ "the".'
      ]
    },
    listeningB: {
      title: 'V.B Listen to Track 21 (Unit 3b — Camels & Huskies) and choose the correct option (1 điểm)',
      audio: 'audio/u3_track21.mp3',
      questions: [
        {
          q: 'What is the daytime temperature in the desert mentioned in Track 21?',
          options: ['30 degrees', '40 degrees', '50 degrees', '60 degrees'],
          answer: 2,
          vi: 'Nhiệt độ sa mạc được nhắc tới là bao nhiêu? → 50 độ.',
          explain: 'Trong Track 21: sa mạc nóng tới "50-degree temperatures".'
        },
        {
          q: 'How far can a camel travel in a single day?',
          options: ['16 km', '40 km', '160 km', '1,600 km'],
          answer: 1,
          vi: 'Lạc đà đi được bao xa trong 1 ngày? → 40 km.',
          explain: 'Đừng nhầm với 160 (số từ tiếng Ả Rập chỉ lạc đà) hay 1.600 (đường đua Iditarod).'
        },
        {
          q: 'How many words are there for "camel" in Arabic?',
          options: ['16', '50', '160', '1,600'],
          answer: 2,
          vi: 'Có bao nhiêu từ chỉ "lạc đà" trong tiếng Ả Rập? → Khoảng 160 từ.',
          explain: 'Lạc đà quan trọng đến mức người Ả Rập có khoảng 160 cách gọi khác nhau.'
        },
        {
          q: 'What winter temperature is mentioned for northern Alaska?',
          options: ['-15 degrees', '-30 degrees', '-50 degrees', '-80 degrees'],
          answer: 2,
          vi: 'Nhiệt độ mùa đông ở phía bắc Alaska là bao nhiêu? → Âm 50 độ.',
          explain: 'Trong bài nghe: "minus 50 degrees", khiến động cơ ô tô dễ bị đóng băng.'
        },
        {
          q: 'How long is the Iditarod husky race?',
          options: ['400 km', '600 km', '1,000 km', '1,600 km'],
          answer: 3,
          vi: 'Giải đua chó kéo xe Iditarod dài bao nhiêu? → 1.600 km.',
          explain: '"one thousand six hundred kilometres" = 1.600 km.'
        }
      ]
    }
  },
  {
    id: 'exam2',
    title: 'Đề 2: Tổng hợp Unit 1 & Unit 2 (Lifestyle & Competitions)',
    subtitle: 'Đầy đủ 5 phần chuẩn cấu trúc đề thi — Audio gốc Track 5 & Track 8',
    badge: 'Unit 1 + 2',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    durationMin: 40,
    conversationOrder: {
      title: 'I.1 Put the conversation in order (1–7) (1 điểm)',
      subtitle: 'Tình huống ở phòng khám bác sĩ (Unit 1d).',
      items: [
        { id: 'd1', text: 'Doctor: Good morning. So what’s the problem?', role: 'D' },
        { id: 'd2', text: 'Patient: I’ve got earache in this ear. It’s really painful.', role: 'P' },
        { id: 'd3', text: 'Doctor: Let me have a look. Hmm, it’s a bit red. Do you feel sick at all?', role: 'D' },
        { id: 'd4', text: 'Patient: No, not really.', role: 'P' },
        { id: 'd5', text: 'Doctor: Let me check your temperature. Yes, it’s higher than normal.', role: 'D' },
        { id: 'd6', text: 'Doctor: You need to take one of these pills twice a day for seven days.', role: 'D' },
        { id: 'd7', text: 'Doctor: And if you still feel ill, come back and see me again.', role: 'D' }
      ],
      vi: 'Bác sĩ: Chào buổi sáng, bạn bị sao vậy? → Bệnh nhân: Tôi bị đau tai này, rất đau. → Bác sĩ: Để tôi xem. Hơi đỏ đấy. Có buồn nôn không? → Bệnh nhân: Không ạ. → Bác sĩ: Để tôi đo nhiệt độ. Đúng là cao hơn bình thường. → Bác sĩ: Bạn cần uống 1 viên này ngày 2 lần trong 7 ngày. → Bác sĩ: Nếu vẫn thấy mệt hãy quay lại nhé.',
      explain: 'Trình tự khám bệnh chuẩn (Unit 1d): Chào hỏi vấn đề → Kể triệu chứng → Khám & hỏi thêm → Trả lời → Đo nhiệt độ → Kê đơn thuốc → Dặn dò tái khám.'
    },
    conversationFill: {
      title: 'I.2 Complete the conversation using the words in the box (1 điểm)',
      wordBank: ['good at', 'interested in', 'hate', 'What about', 'Why don’t'],
      lines: [
        { speaker: 'A', text: 'Hey! Have you seen this photography club advert? You’re really {0} taking photos.' },
        { speaker: 'B', text: 'Yes, but I have too much work at the moment.' },
        { speaker: 'A', text: 'Alright. Well, {1} joining the theatre group? Are you {2} acting?' },
        { speaker: 'B', text: 'No way! I {3} standing up in front of people!' },
        { speaker: 'A', text: 'Okay, this running group looks like fun. {4} you come with me on Wednesdays?' }
      ],
      answers: ['good at', 'What about', 'interested in', 'hate', 'Why don’t'],
      explain: [
        'be good at + V-ing = giỏi làm gì.',
        'What about + V-ing? = Thế còn việc... thì sao? (gợi ý).',
        'be interested in + V-ing = hứng thú với việc gì.',
        'hate + V-ing = ghét làm gì.',
        'Why don’t you + V nguyên mẫu? = Sao bạn không... (rủ rê).'
      ],
      vi: 'A: Xem quảng cáo CLB nhiếp ảnh này! Bạn chụp ảnh giỏi lắm mà. B: Ừ nhưng dạo này tôi bận quá. A: Vậy còn tham gia nhóm kịch thì sao? Bạn thích diễn xuất không? B: Không đời nào! Tôi ghét đứng trước đám đông! A: Vậy nhóm chạy bộ này trông vui đấy. Sao thứ Tư bạn không đi cùng tôi?'
    },
    grammarVocab: [
      {
        q: 'She _______ late for work because of traffic.',
        options: ['is usually', 'usually is', 'are usually', 'usually are'],
        answer: 0,
        vi: 'Cô ấy thường đi làm muộn vì kẹt xe.',
        explain: 'Unit 1a: Trạng từ chỉ tần suất (always, usually, often, never...) đứng SAU động từ "to be" (is usually) và TRƯỚC động từ thường.'
      },
      {
        q: 'More and more young people _______ to the city these days.',
        options: ['move', 'moves', 'are moving', 'moved'],
        answer: 2,
        vi: 'Ngày càng nhiều người trẻ đang chuyển lên thành phố dạo gần đây.',
        explain: 'Dấu hiệu "these days" + xu hướng đang thay đổi → dùng Hiện tại tiếp diễn (Present Continuous: are moving).'
      },
      {
        q: 'In Okinawa, older people often _______ gardening and _______ fishing.',
        options: ['do / go', 'go / do', 'play / go', 'do / play'],
        answer: 0,
        vi: 'Ở Okinawa, người lớn tuổi thường làm vườn và đi câu cá.',
        explain: 'Collocations Unit 1b: "do gardening / exercise / yoga", "go fishing / swimming / cycling", "play games / tennis / football".'
      },
      {
        q: 'In football, a goalkeeper is the only player who _______ pick up the ball.',
        options: ['mustn’t', 'can', 'doesn’t have to', 'can’t'],
        answer: 1,
        vi: 'Trong bóng đá, thủ môn là cầu thủ duy nhất được phép bắt bóng bằng tay.',
        explain: 'Unit 2a: Dùng "can" khi điều gì đó được luật chơi cho phép.'
      },
      {
        q: 'In tennis, players _______ win every point to win a match.',
        options: ['must', 'have to', 'don’t have to', 'can’t'],
        answer: 2,
        vi: 'Trong quần vợt, tay vợt không bắt buộc phải thắng mọi điểm số để thắng trận.',
        explain: 'Unit 2a: "don’t have to" = không bắt buộc (not obligatory).'
      },
      {
        q: 'Choose the word whose -s/-es ending is pronounced /ɪz/:',
        options: ['feels', 'needs', 'watches', 'sleeps'],
        answer: 2,
        vi: 'Chọn từ có đuôi -s/-es phát âm /ɪz/: watches.',
        explain: 'Unit 1a: Sau các âm /s, z, ʃ, tʃ, dʒ/ (như watch → watches, dance → dances) đọc là /ɪz/. sleeps /s/; feels, needs /z/.'
      },
      {
        q: 'Which word has a SILENT letter?',
        options: ['win', 'should', 'match', 'run'],
        answer: 1,
        vi: 'Từ nào có âm câm? → should (chữ "l" câm).',
        explain: 'Unit 2d: Trong "should" chữ "l" không được phát âm. Các âm câm khác trong bài: write (w), half (l), what (h), friends (i), interested (e).'
      },
      {
        q: 'A person who does gymnastics is called a _______.',
        options: ['gymnastist', 'gymnaster', 'gymnast', 'gym player'],
        answer: 2,
        vi: 'Người tập thể dục dụng cụ gọi là gì? → gymnast.',
        explain: 'Unit 2b wordbuilding suffixes: box → boxer, swim → swimmer, chess → chess player, gymnastics → gymnast, cycle → cyclist.'
      },
      {
        q: 'On a visa form, what does "DOB" stand for?',
        options: ['Day of booking', 'Date of birth', 'Department of business', 'Details of bags'],
        answer: 1,
        vi: 'Trên tờ khai visa, "DOB" viết tắt của gì? → Date of birth (Ngày sinh).',
        explain: 'Unit 1e: DOB = Date of birth, No. = number, e.g. = for example, etc. = et cetera.'
      },
      {
        q: 'Do you _______ that nature is good for our health?',
        options: ['feel better', 'feel like', 'feel that', 'feel sick'],
        answer: 2,
        vi: 'Bạn có cảm thấy / cho rằng thiên nhiên tốt cho sức khỏe không?',
        explain: 'Word focus "feel" (Unit 1c): feel that + mệnh đề = nêu quan điểm/ý kiến.'
      }
    ],
    reading: [
      {
        title: 'Passage 1: Green Spaces and Health',
        text: 'Doctors are increasingly studying how spending time in nature improves both physical and mental well-being. Today, many people work long hours indoors and only spend a short time outside each day. In one experiment, volunteers took a stressful maths test and then rested for 15 minutes; those who experienced a virtual forest had lower heart rates than those in a plain room. Cities around the world are responding by adding parks, rooftop gardens, and outdoor "forest schools" where children learn among trees. Even a short walk in a local park can help you feel calmer and more focused.',
        questions: [
          { q: 'What did the volunteers do before resting?', options: ['Ran a race', 'Took a maths test', 'Watched a film', 'Cooked dinner'], answer: 1, vi: 'Tình nguyện viên làm gì trước khi nghỉ ngơi? → Làm bài kiểm tra toán.', explain: 'Bài kiểm tra toán gây căng thẳng để đo nhịp tim trước và sau khi xem thiên nhiên.' },
          { q: 'What happened to the group that experienced nature?', options: ['They felt more tired', 'Their heart rates were lower', 'They forgot the answers', 'They left early'], answer: 1, vi: 'Nhóm trải nghiệm thiên nhiên ra sao? → Nhịp tim chậm/thấp hơn.', explain: 'Nhịp tim thấp hơn chứng tỏ họ thư giãn hơn.' },
          { q: 'What is a "forest school"?', options: ['A school inside a mall', 'A place where children learn outdoors among trees', 'An online website', 'A zoo for adults'], answer: 1, vi: '"Forest school" là gì? → Trường học ngoài trời giữa thiên nhiên/cây cối.', explain: 'Các thành phố/quốc gia như Thụy Sĩ áp dụng mô hình này giúp trẻ vận động nhiều hơn.' },
          { q: 'What is a common modern problem mentioned?', options: ['Too many parks', 'Working long hours indoors', 'Too much walking', 'Not enough offices'], answer: 1, vi: 'Vấn đề hiện đại là gì? → Làm việc nhiều giờ trong nhà.', explain: 'Ít thời gian ở ngoài trời ảnh hưởng xấu tới sức khỏe.' },
          { q: 'What simple habit helps you feel calmer?', options: ['Checking emails at midnight', 'Taking a short walk in a local park', 'Eating fast food', 'Skipping sleep'], answer: 1, vi: 'Thói quen đơn giản nào giúp bình tĩnh hơn? → Đi bộ ngắn trong công viên địa phương.', explain: 'Câu cuối đoạn văn khẳng định lợi ích này.' }
        ]
      },
      {
        title: 'Passage 2: Women Wrestlers in El Alto',
        text: 'In Bolivia, football is very popular, yet traditional wrestling events also attract huge crowds every week. In the city of El Alto, brightly dressed female wrestlers step into the ring like pop stars while commentators shout excitedly into microphones. Outside the ring, many fighters are mothers with ordinary jobs who wrestle to honour family traditions and bring joy to their fans. Spectators happily spend part of their wages for a ticket because watching the lively drama lets them laugh and forget everyday worries for a few hours.',
        questions: [
          { q: 'Where can you watch these famous wrestling shows?', options: ['Tokyo', 'El Alto', 'London', 'Kabul'], answer: 1, vi: 'Có thể xem đấu vật này ở đâu? → Thành phố El Alto (Bolivia).', explain: 'El Alto là trung tâm nổi tiếng với đấu vật nữ ở Bolivia (Unit 2c).' },
          { q: 'How do the female wrestlers appear to the crowd?', options: ['Like pop stars in colourful clothes', 'Very shy and quiet', 'In dark uniforms', 'Like doctors'], answer: 0, vi: 'Các nữ đô vật xuất hiện thế nào? → Như ngôi sao nhạc pop trong trang phục sặc sỡ.', explain: 'Họ cười và vẫy tay chào người hâm mộ rất náo nhiệt.' },
          { q: 'What are many wrestlers\' lives like outside the ring?', options: ['They are full-time athletes only', 'They have ordinary family lives and jobs', 'They live in hotels abroad', 'They never talk to family'], answer: 1, vi: 'Cuộc sống ngoài võ đài của họ ra sao? → Bình thường với gia đình và công việc mưu sinh.', explain: 'Ví dụ Yolanda có hai con gái và làm nghề may vá.' },
          { q: 'Why do spectators pay to watch?', options: ['To win a car', 'To laugh and forget daily problems', 'To learn English', 'To sleep'], answer: 1, vi: 'Vì sao khán giả sẵn sàng trả tiền xem? → Để cười và quên đi lo âu thường ngày.', explain: 'Đấu vật là sự kết hợp giữa thể thao, kịch tính và giải trí (entertainment).' },
          { q: 'The word "ring" in the passage means:', options: ['A piece of jewellery', 'A telephone sound', 'The place where wrestlers fight', 'A running track'], answer: 2, vi: 'Từ "ring" trong bài có nghĩa là gì? → Sàn đấu / võ đài.', explain: 'Từ vựng Unit 2c: ring = the place where two wrestlers fight.' }
        ]
      }
    ],
    writingRearrange: [
      { words: ['I', 'rarely', 'play', 'computer', 'games', 'at', 'night.'], answer: 'I rarely play computer games at night.', vi: 'Tôi hiếm khi chơi game máy tính vào ban đêm.', explain: 'Trạng từ tần suất "rarely" đứng trước động từ thường "play".' },
      { words: ['Learning', 'to', 'win', 'and', 'lose', 'is', 'important.'], answer: 'Learning to win and lose is important.', vi: 'Học cách thắng và thua là điều quan trọng.', explain: 'Cụm V-ing làm chủ ngữ luôn đi với động từ số ít "is".' },
      { words: ['Are', 'you', 'often', 'tired', 'during', 'the', 'day?'], answer: 'Are you often tired during the day?', vi: 'Bạn có thường thấy mệt vào ban ngày không?', explain: 'Câu hỏi với to be: Are + S + trạng từ tần suất + tính từ?' },
      { words: ['Every', 'Sunday', 'the', 'whole', 'family', 'eats', 'together.'], answer: 'Every Sunday the whole family eats together.', vi: 'Mỗi Chủ nhật cả gia đình ăn cùng nhau.', explain: 'Cụm chỉ tần suất "Every Sunday" có thể đứng đầu hoặc cuối câu.' },
      { words: ['A', 'champion', 'isn’t', 'afraid', 'of', 'losing.'], answer: 'A champion isn’t afraid of losing.', vi: 'Nhà vô địch không sợ thất bại.', explain: 'Sau giới từ "of" phải dùng V-ing ("losing").' }
    ],
    writingPrompts: [
      { prompt: 'I / usually / take / nap / after / lunch.', answer: 'I usually take a nap after lunch.', alt: ['I usually take a nap after lunch'], vi: 'Tôi thường chợp mắt sau bữa trưa.', explain: 'Cụm từ cố định: "take a nap" (ngủ trưa ngắn).' },
      { prompt: 'He / not / do / exercise / right now.', answer: 'He isn’t doing exercise right now.', alt: ['He is not doing exercise right now.', 'He isn\'t doing exercise right now'], vi: 'Ngay lúc này anh ấy không đang tập thể dục.', explain: 'Dấu hiệu "right now" → Hiện tại tiếp diễn.' },
      { prompt: 'You / should / buy / some / cough sweets.', answer: 'You should buy some cough sweets.', alt: ['You should buy some cough sweets'], vi: 'Bạn nên mua ít kẹo ngậm ho.', explain: 'Sau "should" dùng động từ nguyên mẫu (buy).' },
      { prompt: 'What / sports / you / like / watching?', answer: 'What sports do you like watching?', alt: ['What sports do you like watching'], vi: 'Bạn thích xem môn thể thao nào?', explain: 'Unit 2c: like + V-ing nói về hoạt động yêu thích.' },
      { prompt: 'You / mustn’t / argue / with / referee.', answer: 'You mustn’t argue with the referee.', alt: ['You must not argue with the referee.', 'You mustn\'t argue with the referee'], vi: 'Bạn không được phép cãi nhau với trọng tài.', explain: 'Unit 2a: "mustn’t" chỉ điều bị cấm trong luật chơi.' }
    ],
    listeningA: {
      title: 'V.A Listen and fill in the blanks (1 điểm) — Nguồn: Unit 1d (Track 8)',
      audio: 'audio/u1_track08.mp3',
      text: 'Customer: Hello. I’ve got a {0} nose and a {1} throat. I feel terrible.\nPharmacist: Have you got a {2} as well?\nCustomer: No, it’s normal.\nPharmacist: Well, you should take this {3} twice a day. And try drinking hot water with honey and {4}.',
      answers: ['runny', 'sore', 'temperature', 'medicine', 'lemon'],
      alt: [['runny'], ['sore'], ['temperature'], ['medicine'], ['lemon']],
      vi: 'Khách: Tôi bị sổ mũi và đau họng. Dược sĩ: Bạn có bị sốt không? Khách: Không ạ. Dược sĩ: Bạn nên uống thuốc này 2 lần/ngày và thử uống nước nóng mật ong chanh.',
      explain: ['runny nose = sổ mũi.', 'sore throat = đau họng.', 'temperature = sốt.', 'take this medicine = uống thuốc này.', 'honey and lemon = mật ong và chanh.']
    },
    listeningB: {
      title: 'V.B Listen to Track 5 (Unit 1b — Sardinia) and choose the correct option (1 điểm)',
      audio: 'audio/u1_track05.mp3',
      questions: [
        { q: 'David McLain is a _______.', options: ['doctor', 'photographer', 'teacher', 'driver'], answer: 1, vi: 'David McLain là gì? → Nhiếp ảnh gia.', explain: 'Trong phần giới thiệu đầu Track 5.' },
        { q: 'Which island is he currently working on?', options: ['Okinawa', 'Sardinia', 'Hawaii', 'Atafu'], answer: 1, vi: 'Ông ấy đang làm việc ở đảo nào? → Sardinia (Ý).', explain: 'Okinawa là bài đọc, còn Track 5 phỏng vấn về Sardinia.' },
        { q: 'What is special about men in Sardinia?', options: ['They never eat fish', 'They live to the same age as women', 'They never sleep', 'They don\'t have families'], answer: 1, vi: 'Đàn ông ở Sardinia có gì đặc biệt? → Sống thọ bằng phụ nữ.', explain: 'Đây là lý do David chọn nghiên cứu hòn đảo này.' },
        { q: 'How often do Sardinian families eat a big meal together?', options: ['Every morning', 'Every Sunday', 'Once a month', 'Once a year'], answer: 1, vi: 'Bao lâu gia đình Sardinia ăn lớn cùng nhau? → Mỗi Chủ nhật.', explain: 'Family life là một trong những yếu tố giúp sống thọ.' },
        { q: 'What are young people eating more of these days?', options: ['Seaweed', 'Chips and burgers', 'Fruit only', 'Soup'], answer: 1, vi: 'Giới trẻ đang ăn nhiều món gì hơn? → Khoai tây chiên và bánh burger.', explain: 'Thói quen ăn uống đang thay đổi theo hướng ít lành mạnh hơn.' }
      ]
    }
  },
  {
    id: 'exam3',
    title: 'Đề 3: Tổng hợp Unit 3 & Unit 4 (Transport & Challenges)',
    subtitle: 'Đầy đủ 5 phần chuẩn cấu trúc đề thi — Audio gốc Track 30 & Track 33',
    badge: 'Unit 3 + 4',
    badgeClass: 'bg-amber-100 text-amber-800',
    durationMin: 40,
    conversationOrder: {
      title: 'I.1 Put the conversation in order (1–7) (1 điểm)',
      subtitle: 'Tình huống mua vé tàu hỏa đi sân bay (Unit 3d).',
      items: [
        { id: 't1', text: 'Javier: A return ticket to the airport, please.', role: 'J' },
        { id: 't2', text: 'Clerk: OK. The next train goes in five minutes.', role: 'C' },
        { id: 't3', text: 'Clerk: First or second class?', role: 'C' },
        { id: 't4', text: 'Javier: Second.', role: 'J' },
        { id: 't5', text: 'Clerk: OK. That’s fourteen pounds fifty.', role: 'C' },
        { id: 't6', text: 'Javier: Which platform is it?', role: 'J' },
        { id: 't7', text: 'Clerk: Er, platform six.', role: 'C' }
      ],
      vi: 'Javier: Cho tôi 1 vé khứ hồi đi sân bay. → Nhân viên: Chuyến tàu tiếp theo rời bến sau 5 phút. → Hạng nhất hay hạng hai? → Javier: Hạng hai ạ. → Nhân viên: Hết 14 bảng 50 xu. → Javier: Sân ga số mấy ạ? → Nhân viên: Sân ga số 6.',
      explain: 'Trình tự mua vé tàu: Hỏi mua vé → Thông báo giờ tàu → Hỏi hạng ghế → Chọn hạng → Báo giá → Hỏi sân ga → Trả lời sân ga.'
    },
    conversationFill: {
      title: 'I.2 Complete the conversation using the words in the box (1 điểm)',
      wordBank: ['First', 'Fortunately', 'when', 'finally', 'in the end'],
      lines: [
        { speaker: 'A', text: 'Hi Mark. How was your trip?' },
        { speaker: 'B', text: '{0}, we left late and the car broke down. {1}, a mechanic fixed it. But {2} we arrived at the forest, it was getting dark. After driving for an hour, we {3} found the campsite, but it was raining! So {4}, we stayed at a warm hotel.' }
      ],
      answers: ['First', 'Fortunately', 'when', 'finally', 'in the end'],
      explain: [
        '"First," mở đầu chuỗi sự kiện.',
        '"Fortunately," giới thiệu tin tốt (có thợ sửa xe).',
        '"when" nối mệnh đề thời gian (khi tới khu rừng).',
        '"finally" = cuối cùng thì (sau 1 tiếng tìm kiếm).',
        '"in the end" = kết cục cuối cùng.'
      ],
      vi: 'Đầu tiên tụi mình xuất phát trễ và xe hỏng. May mắn có thợ sửa giúp. Nhưng khi đến rừng trời tối dần. Lái xe 1 tiếng cuối cùng cũng thấy bãi cắm trại nhưng lại mưa! Thế là kết cục tụi mình ở khách sạn ấm áp.'
    },
    grammarVocab: [
      { q: 'Trains are much _______ than buses.', options: ['comfortable', 'more comfortable', 'most comfortable', 'comfortabler'], answer: 1, vi: 'Tàu hỏa thoải mái hơn xe buýt nhiều.', explain: 'Tính từ dài sau "much" (bổ ngữ so sánh hơn) phải dùng "more comfortable".' },
      { q: 'A London bus isn’t _______ expensive as a black cab.', options: ['so', 'more', 'as', 'the'], answer: 2, vi: 'Xe buýt London không đắt bằng taxi đen.', explain: 'Cấu trúc so sánh không bằng: not as + adj + as.' },
      { q: 'When we reached the top of the mountain, it _______.', options: ['snows', 'was snowing', 'is snowing', 'has snowed'], answer: 1, vi: 'Khi chúng tôi lên tới đỉnh núi thì trời đang có tuyết rơi.', explain: 'Hành động ngắn (reached) diễn ra giữa lúc tuyết đang rơi (was snowing).' },
      { q: 'Did she _______ the competition in New Delhi?', options: ['won', 'winning', 'win', 'wins'], answer: 2, vi: 'Cô ấy có thắng cuộc thi ở New Delhi không?', explain: 'Unit 4a: Trong câu hỏi Quá khứ đơn đã có "Did" thì động từ chính trở về nguyên mẫu ("win").' },
      { q: 'Don’t get angry when things take time. Learn to be _______.', options: ['experienced', 'patient', 'risky', 'punctual'], answer: 1, vi: 'Đừng nổi giận khi mọi việc tốn thời gian. Hãy học cách kiên nhẫn.', explain: 'Unit 4b: patient = kiên nhẫn. punctual = đúng giờ (thường dùng cho phương tiện).' },
      { q: 'Choose the word whose -ed ending is pronounced /ɪd/:', options: ['finished', 'looked', 'climbed', 'wanted'], answer: 3, vi: 'Từ có đuôi -ed đọc là /ɪd/: wanted.', explain: 'Đuôi -ed chỉ đọc là /ɪd/ khi động từ tận cùng bằng âm /t/ hoặc /d/ (want → wanted, wait → waited, decide → decided).' },
      { q: 'You can get a taxi at a taxi _______.', options: ['stop', 'gate', 'rank', 'platform'], answer: 2, vi: 'Bạn có thể đón taxi tại bến/điểm đỗ taxi (taxi rank).', explain: 'Unit 3d: bus stop (trạm xe buýt), taxi rank (bến taxi), train platform (sân ga), airport gate (cửa ra máy bay).' },
      { q: 'The maximum speed you can legally drive is called the _______.', options: ['rush hour', 'traffic jam', 'speed limit', 'fuel cost'], answer: 2, vi: 'Tốc độ tối đa hợp pháp gọi là giới hạn tốc độ (speed limit).', explain: 'Danh từ ghép (compound noun) Unit 3a.' },
      { q: 'Which word is the NOUN form of "achieve"?', options: ['achiever', 'achievement', 'achieving', 'achieved'], answer: 1, vi: 'Danh từ của "achieve" (đạt được) là "achievement" (thành tựu).', explain: 'Wordbuilding Unit 4c: solve → solution, memorize → memory, achieve → achievement.' },
      { q: 'In a short text message, what do writers often leave out?', options: ['Nouns', 'Main verbs', 'Articles, pronouns & polite forms', 'Numbers'], answer: 2, vi: 'Trong tin nhắn ngắn (note form), người viết thường lược bỏ gì? → Mạo từ, đại từ và mẫu câu lịch sự.', explain: 'Unit 3e: Ví dụ "(I’m) Sorry. (The) Bus (was) late."' }
    ],
    reading: [
      {
        title: 'Passage 1: Two Adventurers of the Year',
        text: 'Each year, readers vote for inspiring adventurers. In Nepal, Pasang Lhamu Sherpa Akita trained as a mountaineer in her teens, climbed Mount Everest at 22, and later helped earthquake victims with food and shelter while supporting education projects. In Afghanistan, Marjan Sadequi grew up in Kabul and began cycling with support from her father, a national coach. Together with ten teammates, she travelled abroad to compete in international races, encouraging more women in her country to take up cycling.',
        questions: [
          { q: 'Where was Pasang born and raised?', options: ['Afghanistan', 'Nepal', 'India', 'South Korea'], answer: 1, vi: 'Pasang lớn lên ở đâu? → Nepal.', explain: 'Cô sống ở thị trấn Lukla thuộc vùng đông bắc Nepal.' },
          { q: 'How old was Pasang when she climbed Mount Everest?', options: ['18', '20', '22', '25'], answer: 2, vi: 'Pasang leo Everest năm bao nhiêu tuổi? → 22 tuổi.', explain: 'Thông tin rõ ràng trong bài (Unit 4a).' },
          { q: 'Who helped Marjan become a cyclist?', options: ['Her younger sister', 'Her father', 'Her school teacher', 'A tourist'], answer: 1, vi: 'Ai giúp Marjan trở thành tay đua xe đạp? → Cha của cô.', explain: 'Cha cô là huấn luyện viên đội tuyển xe đạp quốc gia nam.' },
          { q: 'What did both women have in common?', options: ['Both were born in Kabul', 'Both started as teenagers and changed others\' lives', 'Both climbed Everest', 'Both lived in London'], answer: 1, vi: 'Điểm chung của cả hai là gì? → Đều bắt đầu từ tuổi thiếu niên và thay đổi cuộc sống người khác.', explain: 'Cả hai đều có tinh thần cống hiến cho cộng đồng.' },
          { q: 'What did Marjan\'s team achieve?', options: ['Won every gold medal', 'Competed internationally and inspired more women to cycle', 'Stopped riding bikes', 'Built a new airport'], answer: 1, vi: 'Đội của Marjan đạt được thành tựu gì? → Thi đấu quốc tế và truyền cảm hứng cho phụ nữ đạp xe.', explain: 'Dù không thắng giải đầu, họ đã tạo thay đổi tích cực.' }
        ]
      },
      {
        title: 'Passage 2: Why Our Brains Love Puzzles',
        text: 'In 1974, Hungarian professor Erno Rubik designed a colourful 3D cube to help architecture students understand geometry. With around 43 quintillion possible combinations, it took him over a month to solve his own puzzle! Over 400 million cubes have now been sold worldwide. Scientists believe brain challenges are not just entertaining: in a university study of adults over sixty, the group who played a challenging video game scored higher on memory and mental skill tests than those who did not.',
        questions: [
          { q: 'Why did Professor Rubik originally invent the cube?', options: ['To sell as a toy', 'To teach 3D geometry to architecture students', 'To break a world record', 'To test robots'], answer: 1, vi: 'Ban đầu giáo sư Rubik tạo ra khối lập phương để làm gì? → Dạy hình học 3D cho sinh viên kiến trúc.', explain: 'Unit 4c — Reading.' },
          { q: 'How long did it take Rubik to solve his own cube?', options: ['5.55 seconds', 'One day', 'Over a month', 'One year'], answer: 2, vi: 'Ông mất bao lâu để tự giải? → Hơn một tháng.', explain: 'Vì có tới 43 nghìn tỷ tỷ (43 quintillion) cách xoay.' },
          { q: 'Approximately how many Rubik\'s cubes have been sold?', options: ['4 million', '40 million', '400 million', '4 billion'], answer: 2, vi: 'Khoảng bao nhiêu khối Rubik đã được bán? → Hơn 400 triệu.', explain: 'Một trong những món đồ chơi phổ biến nhất lịch sử.' },
          { q: 'What kind of evidence does the article use?', options: ['Personal quotes only', 'Historical facts, numbers, and a scientific study', 'Poems', 'Movie reviews'], answer: 1, vi: 'Bài viết dùng loại bằng chứng nào? → Sự kiện lịch sử, số liệu và nghiên cứu khoa học.', explain: 'Kỹ năng Critical Thinking Unit 4c: looking for evidence.' },
          { q: 'What did the study of older adults suggest?', options: ['Video games are harmful', 'Challenging games may improve memory and mental skills', 'Only teenagers play puzzles', 'Robots cannot solve cubes'], answer: 1, vi: 'Nghiên cứu ở người lớn tuổi chỉ ra điều gì? → Trò chơi thử thách có thể cải thiện trí nhớ và kỹ năng tư duy.', explain: 'Nhóm chơi game đạt điểm cao hơn trong bài kiểm tra trí nhớ.' }
        ]
      }
    ],
    writingRearrange: [
      { words: ['She', 'lived', 'in', 'a', 'small', 'town', 'in', 'Nepal.'], answer: 'She lived in a small town in Nepal.', vi: 'Cô ấy sống ở một thị trấn nhỏ tại Nepal.', explain: 'Câu khẳng định Quá khứ đơn: S + V-ed + cụm nơi chốn.' },
      { words: ['London', 'buses', 'are', 'a lot', 'more', 'frequent', 'than', 'river boats.'], answer: 'London buses are a lot more frequent than river boats.', vi: 'Xe buýt London có tần suất chạy nhiều hơn tàu trên sông rất nhiều.', explain: 'Bổ ngữ mức độ lớn: a lot / much + so sánh hơn.' },
      { words: ['What', 'was', 'he', 'doing', 'when', 'you', 'phoned?'], answer: 'What was he doing when you phoned?', vi: 'Anh ấy đang làm gì khi bạn gọi điện?', explain: 'Câu hỏi kết hợp QKTD và QKĐ.' },
      { words: ['We', 'finally', 'found', 'the', 'campsite', 'in', 'the', 'dark.'], answer: 'We finally found the campsite in the dark.', vi: 'Cuối cùng chúng tôi cũng tìm thấy bãi cắm trại trong bóng tối.', explain: 'Trạng từ "finally" đứng trước động từ thường "found".' },
      { words: ['Where', 'were', 'you', 'born?'], answer: 'Where were you born?', vi: 'Bạn sinh ra ở đâu?', explain: 'Câu hỏi bị động quá khứ với to be: Where + were + you + born?' }
    ],
    writingPrompts: [
      { prompt: 'He / not / want / take / photos / local news.', answer: 'He didn’t want to take photos of local news.', alt: ['He did not want to take photos of local news.', 'He didn\'t want to take photos of local news'], vi: 'Ông ấy không muốn chụp ảnh tin tức địa phương.', explain: 'Phủ định Quá khứ đơn: didn’t + V nguyên mẫu. want + to V.' },
      { prompt: 'Taxis / be / a little / faster / buses.', answer: 'Taxis are a little faster than buses.', alt: ['Taxis are a little faster than buses'], vi: 'Taxi nhanh hơn xe buýt một chút.', explain: 'a little / a bit + adj-er + than.' },
      { prompt: 'They / travel / 12,427 kilometres / 2013.', answer: 'They travelled 12,427 kilometres in 2013.', alt: ['They traveled 12,427 kilometres in 2013.'], vi: 'Họ đã di chuyển 12.427 km vào năm 2013.', explain: 'Quá khứ đơn với mốc thời gian cụ thể "in 2013".' },
      { prompt: 'When / you / start / studying / English?', answer: 'When did you start studying English?', alt: ['When did you start studying English'], vi: 'Bạn bắt đầu học tiếng Anh từ khi nào?', explain: 'When + did + S + V nguyên mẫu...?' },
      { prompt: 'Bicycle / be not / comfortable / as / car.', answer: 'A bicycle isn’t as comfortable as a car.', alt: ['A bicycle is not as comfortable as a car.'], vi: 'Xe đạp không thoải mái bằng ô tô.', explain: 'So sánh không bằng: isn’t as + adj + as.' }
    ],
    listeningA: {
      title: 'V.A Listen and fill in the blanks (1 điểm) — Nguồn: Unit 4d (Track 33)',
      audio: 'audio/u4_track33.mp3',
      text: 'A: Hi Mark. How was your camping trip?\nB: It was great in the end, but we had a terrible time at the beginning.\nB: {0}, we left the house late, and then after only half an hour the car {1} down.\nB: {2}, there was a garage nearby and the {3} fixed the problem.\nB: Yes, it was a great hotel and {4} we stayed there for the whole weekend.',
      answers: ['First', 'broke', 'Fortunately', 'mechanic', 'in the end'],
      alt: [['first'], ['broke'], ['fortunately'], ['mechanic'], ['in the end']],
      vi: 'Mark kể lại: Đầu tiên xuất phát trễ và xe bị hỏng. May mắn có gara gần đó và thợ sửa máy sửa giúp. Kết cục cả nhóm ở khách sạn suốt cuối tuần.',
      explain: ['First = Đầu tiên.', 'broke down = bị hỏng (quá khứ của break).', 'Fortunately = May mắn thay.', 'mechanic = thợ sửa xe.', 'in the end = cuối cùng / kết cục.']
    },
    listeningB: {
      title: 'V.B Listen to Track 30 (Unit 4b — Simpson & Yates) and choose the correct option (1 điểm)',
      audio: 'audio/u4_track30.mp3',
      questions: [
        { q: 'In which year did they climb Siula Grande?', options: ['1974', '1985', '1999', '2008'], answer: 1, vi: 'Họ leo núi Siula Grande năm nào? → 1985.', explain: 'Ngay câu mở đầu câu chuyện: tháng 5 năm 1985.' },
        { q: 'Which two qualities described the climbers?', options: ['Quiet and shy', 'Experienced and positive', 'Angry and impatient', 'Lazy and slow'], answer: 1, vi: 'Hai phẩm chất của họ là gì? → Giàu kinh nghiệm và tích cực.', explain: 'Cụm từ vựng trọng tâm của Unit 4b.' },
        { q: 'What happened while they were going down?', options: ['Simpson broke his knee', 'They lost their tent', 'A bear attacked', 'They ran out of water'], answer: 0, vi: 'Chuyện gì xảy ra khi đi xuống? → Simpson bị gãy đầu gối.', explain: 'Hành động xen vào: fell and broke his knee.' },
        { q: 'What did Yates decide the next day when he could not find Simpson?', options: ['He called the police', 'He thought Simpson was dead', 'He climbed up again', 'He kept cutting ropes'], answer: 1, vi: 'Hôm sau không tìm thấy bạn, Yates nghĩ gì? → Nghĩ Simpson đã chết.', explain: 'Nhưng kỳ diệu là Simpson vẫn sống và tự bò về trại.' },
        { q: 'How did their story become famous?', options: ['Through a song', 'As a book and a film', 'Through a radio quiz', 'On a postcard'], answer: 1, vi: 'Câu chuyện nổi tiếng bằng cách nào? → Thành sách và phim.', explain: 'Câu kết của Track 30: "Later, their story became famous as a book and a film."' }
      ]
    }
  }
];

const KNOWLEDGE_BASE = [
  {
    id: 'u1',
    unit: 'Unit 1: Lifestyle',
    color: 'emerald',
    badge: 'Lối sống & Sức khỏe',
    sections: [
      {
        title: '1. Ngữ pháp: Present Simple vs Present Continuous',
        html: `
          <table class="summary-table mb-3">
            <thead>
              <tr><th>Thì</th><th>Cách dùng & Dấu hiệu</th><th>Ví dụ chuẩn Unit 1</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Present Simple</strong><br>(Hiện tại đơn)</td>
                <td>Sự thật hiển nhiên, thói quen lặp lại.<br><em>always, usually, often, sometimes, rarely, never, every day/Sunday</em></td>
                <td>Men <strong>live</strong> to the same age as women.<br>Regular exercise <strong>helps</strong> burn calories.</td>
              </tr>
              <tr>
                <td><strong>Present Continuous</strong><br>(Hiện tại tiếp diễn)</td>
                <td>Đang xảy ra lúc nói, tạm thời quanh hiện tại, xu hướng thay đổi.<br><em>now, right now, at the moment, these days, currently</em></td>
                <td>He <strong>is speaking</strong> on the phone right now.<br>Young people <strong>are moving</strong> to the city these days.</td>
              </tr>
            </tbody>
          </table>
          <p class="text-sm text-slate-700"><strong>Vị trí trạng từ tần suất:</strong> Đứng <strong>SAU</strong> động từ <em>to be</em> (She <strong>is usually</strong> late) và <strong>TRƯỚC</strong> động từ thường (I <strong>often wake up</strong> at 7). Các cụm tần suất (<em>twice a week, every day</em>) đứng <strong>đầu hoặc cuối câu</strong>.</p>
          <p class="text-sm text-slate-700 mt-1"><strong>Lưu ý động từ trạng thái (Stative verbs):</strong> <em>like, know, seem, want, love, hate, need</em> thường KHÔNG chia tiếp diễn (VD: Rajan <strong>doesn't seem</strong> worried).</p>
        `
      },
      {
        title: '2. Từ vựng trọng tâm: Collocations (do / go / play) & Word focus "feel"',
        html: `
          <div class="grid md:grid-cols-3 gap-3 text-sm mb-3">
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div class="font-bold text-emerald-800 mb-1">DO (hoạt động chung, rèn luyện)</div>
              gardening, exercise, housework, homework, yoga, karate, nothing, athletics
            </div>
            <div class="p-3 rounded-xl bg-sky-50 border border-sky-200">
              <div class="font-bold text-sky-800 mb-1">GO (môn đuôi -ing, đi ra ngoài)</div>
              fishing, cycling, swimming, hiking, running, shopping, surfing, clubbing, jogging
            </div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <div class="font-bold text-indigo-800 mb-1">PLAY (môn có bóng, thi đấu, nhạc cụ)</div>
              games, cards, tennis, football, chess, basketball, the piano
            </div>
          </div>
          <p class="text-sm text-slate-700"><strong>Word focus "feel":</strong></p>
          <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1 mt-1">
            <li><strong>feel + adj</strong> (cảm xúc/sức khỏe): <em>feel better, feel tired, feel sick</em></li>
            <li><strong>feel like + V-ing</strong> (muốn làm gì): <em>Do you feel like going outside?</em></li>
            <li><strong>feel that + mệnh đề</strong> (quan điểm): <em>Do you feel that nature is good for us?</em></li>
          </ul>
        `
      },
      {
        title: '3. Giao tiếp: Bệnh lý (Medical problems) & Viết biểu mẫu (Forms)',
        html: `
          <p class="text-sm text-slate-700 mb-2"><strong>Triệu chứng:</strong> <em>a headache</em> (đau đầu), <em>backache</em> (đau lưng), <em>a runny nose</em> (sổ mũi), <em>earache</em> (đau tai), <em>stomach ache</em> (đau bụng), <em>a temperature</em> (sốt), <em>a sore throat</em> (đau họng), <em>a bad cough</em> (ho nặng).</p>
          <p class="text-sm text-slate-700 mb-2"><strong>Mẫu câu hỏi & khuyên:</strong> <em>Have you got a temperature? • You should take this medicine. • You need to take one pill twice a day. • Try drinking hot water with honey and lemon. • Why don’t you buy some cough sweets?</em></p>
          <p class="text-sm text-slate-700"><strong>Viết tắt trên biểu mẫu (1e):</strong> <strong>DOB</strong> = Date of birth • <strong>No.</strong> = number • <strong>e.g.</strong> = for example • <strong>etc.</strong> = et cetera • <strong>Mr / Mrs / Ms / Dr</strong>.</p>
        `
      }
    ]
  },
  {
    id: 'u2',
    unit: 'Unit 2: Competitions',
    color: 'indigo',
    badge: 'Thi đấu & Luật chơi',
    sections: [
      {
        title: '1. Ngữ pháp: Verbs for rules & -ing form',
        html: `
          <table class="summary-table mb-3">
            <thead>
              <tr><th>Động từ khuyết thiếu</th><th>Ý nghĩa</th><th>Ví dụ</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>must / have to</strong></td><td>Bắt buộc (obligatory)</td><td>Each team <strong>must</strong> have five people.</td></tr>
              <tr><td><strong>can</strong></td><td>Được phép (allowed)</td><td>A goalkeeper <strong>can</strong> pick up the ball.</td></tr>
              <tr><td><strong>don’t have to</strong></td><td>Không bắt buộc (not obligatory)</td><td>You <strong>don’t have to</strong> win every point.</td></tr>
              <tr><td><strong>mustn’t / can’t</strong></td><td>Bị cấm / không được phép (not allowed)</td><td>Players <strong>mustn’t</strong> argue with the referee.</td></tr>
            </tbody>
          </table>
          <p class="text-sm text-slate-700"><strong>3 cách dùng của V-ing (rất hay ra thi!):</strong></p>
          <ol class="list-decimal pl-5 text-sm text-slate-700 space-y-1 mt-1">
            <li><strong>Làm chủ ngữ của câu</strong> (động từ chia số ít): <em><strong>Learning</strong> to win and lose <strong>is</strong> important.</em></li>
            <li><strong>Sau giới từ</strong> (<em>in, on, of, at, for, about...</em>): <em>good <strong>for teaching</strong> • interested <strong>in winning</strong> • afraid <strong>of losing</strong></em>.</li>
            <li><strong>Sau các động từ chỉ cảm xúc/sở thích</strong> (<em>like, love, hate, enjoy, dislike</em>): <em>Some parents hate <strong>losing</strong>.</em></li>
          </ol>
        `
      },
      {
        title: '2. Wordbuilding Suffixes, Word focus "like" & Mã sửa lỗi viết',
        html: `
          <p class="text-sm text-slate-700 mb-2"><strong>Hậu tố chỉ người chơi thể thao:</strong> football → <em>footballer</em> • box → <em>boxer</em> • swim → <em>swimmer</em> • surf → <em>surfer</em> • tennis → <em>tennis player</em> • chess → <em>chess player</em> • athletics → <em>athlete</em> • cycle → <em>cyclist</em> • gymnastics → <em>gymnast</em>.</p>
          <p class="text-sm text-slate-700 mb-2"><strong>Word focus "like":</strong> <em>like + N</em> (thích cái gì) • <em>like + V-ing</em> (thích làm gì) • <em>be / look like</em> (giống như) • <em>would like to + V</em> (mong muốn/kế hoạch tương lai).</p>
          <p class="text-sm text-slate-700"><strong>Mã sửa lỗi viết (2e):</strong> <strong>Sp</strong> (spelling) • <strong>MW</strong> (missing word) • <strong>P</strong> (punctuation) • <strong>Prep</strong> (preposition) • <strong>Gr</strong> (grammar) • <strong>WO</strong> (word order) • <strong>C</strong> (capital letter) • <strong>WW</strong> (wrong word).</p>
        `
      }
    ]
  },
  {
    id: 'u3',
    unit: 'Unit 3: Transport',
    color: 'sky',
    badge: 'Giao thông & So sánh',
    sections: [
      {
        title: '1. Ngữ pháp: So sánh hơn, So sánh nhất, as...as & Bổ ngữ',
        html: `
          <table class="summary-table mb-3">
            <thead>
              <tr><th>Loại tính từ</th><th>So sánh hơn (+ than)</th><th>So sánh nhất (the + ...)</th></tr>
            </thead>
            <tbody>
              <tr><td>Ngắn (1 âm tiết): <em>fast, big</em></td><td>fast<strong>er</strong>, bigg<strong>er</strong></td><td>the fast<strong>est</strong>, the bigg<strong>est</strong></td></tr>
              <tr><td>Dài (≥2 âm tiết): <em>expensive, popular</em></td><td><strong>more</strong> expensive / popular</td><td>the <strong>most</strong> expensive / popular</td></tr>
              <tr><td>Bất quy tắc: <em>good / bad / far</em></td><td><strong>better / worse / further</strong></td><td>the <strong>best / worst / furthest</strong></td></tr>
            </tbody>
          </table>
          <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1">
            <li><strong>So sánh bằng / không bằng:</strong> <em>as + adj + as</em> (bằng nhau) • <em>not as + adj + as</em> (không bằng).</li>
            <li><strong>Bổ ngữ so sánh hơn:</strong> Chênh lệch <strong>nhỏ</strong> dùng <strong>a bit / a little</strong>; Chênh lệch <strong>lớn</strong> dùng <strong>much / a lot</strong>.</li>
          </ul>
        `
      },
      {
        title: '2. Từ vựng giao thông & Cụm động từ rất dễ nhầm',
        html: `
          <p class="text-sm text-slate-700 mb-2"><strong>Cặp từ hay ra thi (3d):</strong> <em>bus <strong>stop</strong></em> vs <em>taxi <strong>rank</strong></em> • <em><strong>fare</strong></em> (tiền vé đi lại) vs <em><strong>price</strong></em> (giá đồ vật) • <em><strong>change</strong></em> (tiền thối) vs <em><strong>receipt</strong></em> (hóa đơn) • <em>train <strong>platform</strong></em> (sân ga) vs <em>airport <strong>gate</strong></em> (cửa máy bay) • <em><strong>book</strong></em> (đặt trước) vs <em><strong>check in</strong></em> (làm thủ tục).</p>
          <p class="text-sm text-slate-700 mb-2"><strong>Cụm động từ (3c):</strong> <strong>catch</strong> a train/bus/plane (bắt tàu/xe) • <strong>miss</strong> your bus (lỡ chuyến) • <strong>pick up</strong> children (đón con) • <strong>drop off</strong> (thả xuống/trả khách) • <strong>go by</strong> car/bus/train <strong>vs</strong> <strong>go on foot</strong> (đi bộ!).</p>
          <p class="text-sm text-slate-700"><strong>Compound nouns (3a):</strong> <em>speed limit, traffic jam, rush hour, fuel costs, carbon emissions, city centre, container ship</em>.</p>
        `
      }
    ]
  },
  {
    id: 'u4',
    unit: 'Unit 4: Challenges',
    color: 'amber',
    badge: 'Thử thách & Quá khứ',
    sections: [
      {
        title: '1. Ngữ pháp: Past Simple vs Past Continuous',
        html: `
          <table class="summary-table mb-3">
            <thead>
              <tr><th>Thì</th><th>Công thức</th><th>Cách dùng kết hợp (when / while)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Past Simple</strong><br>(Quá khứ đơn)</td>
                <td>(+) V-ed / V2<br>(-) <strong>didn’t + V</strong> (hoặc wasn’t/weren’t)<br>(?) <strong>Did + S + V?</strong> (hoặc Was/Were + S?)</td>
                <td>Hành động <strong>ngắn, hoàn tất, xen vào</strong>:<br><em>...when the car <strong>broke down</strong>.</em></td>
              </tr>
              <tr>
                <td><strong>Past Continuous</strong><br>(Quá khứ tiếp diễn)</td>
                <td>(+) was / were + V-ing<br>(-) wasn’t / weren’t + V-ing<br>(?) Was / Were + S + V-ing?</td>
                <td>Hành động <strong>dài, đang diễn ra</strong> làm nền:<br><em><strong>While they were going</strong> down, Simpson fell.</em></td>
              </tr>
            </tbody>
          </table>
          <p class="text-sm text-slate-700"><strong>Phát âm đuôi -ed (4a):</strong> /ɪd/ sau <strong>t, d</strong> (<em>wanted, waited, decided</em>) • /t/ sau âm vô thanh (<em>finished, looked, danced</em>) • /d/ sau âm hữu thanh còn lại (<em>lived, climbed, changed</em>).</p>
        `
      },
      {
        title: '2. Phẩm chất cá nhân, Wordbuilding & Kể chuyện (4b–4e)',
        html: `
          <p class="text-sm text-slate-700 mb-2"><strong>Tính từ phẩm chất (4b):</strong> <em>friendly</em> (thân thiện), <em>kind</em> (tốt bụng), <em>patient</em> (kiên nhẫn), <em>positive</em> (tích cực), <em>hard-working</em> (chăm chỉ), <em>experienced</em> (giàu kinh nghiệm), <em>intelligent</em> (thông minh).</p>
          <p class="text-sm text-slate-700 mb-2"><strong>Wordbuilding Verb → Noun (4c):</strong> achieve → <em>achievement</em> • solve → <em>solution</em> • memorize → <em>memory</em> • challenge / answer / study / test / score (giữ nguyên!).</p>
          <p class="text-sm text-slate-700"><strong>Từ nối kể chuyện (4d):</strong> Thứ tự (<em>At the beginning, First, Next, Then, While, When, After, Finally, In the end</em>) • Tin vui/buồn (<em>Luckily, Fortunately, Unfortunately, But</em>) • Phản hồi (<em>Really? Oh no! Why? What did you do? What happened?</em>).</p>
        `
      }
    ]
  },
  {
    id: 'pron',
    unit: 'Phát âm & Mẹo thi',
    color: 'rose',
    badge: 'Tránh bẫy đề thi',
    sections: [
      {
        title: 'Bảng tổng hợp phát âm hay ra trong phần II (Grammar & Vocab)',
        html: `
          <ul class="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
            <li><strong>Đuôi -s / -es (Unit 1a):</strong> /s/ sau /p, t, k, f, θ/ (<em>sleeps, works</em>) • /ɪz/ sau /s, z, ʃ, tʃ, dʒ/ (<em>watches, dances</em>) • /z/ còn lại (<em>feels, needs, goes</em>).</li>
            <li><strong>Đuôi -ed (Unit 4a):</strong> /ɪd/ sau t, d (<em>wanted, waited, decided</em>) • /t/ sau p, k, f, s, ʃ, tʃ (<em>finished, looked, danced</em>) • /d/ còn lại (<em>lived, climbed, changed</em>).</li>
            <li><strong>Âm câm (Unit 2d):</strong> <em>inte<del>r</del>ested</em> / <em>int<del>e</del>rested</em>, <em>shou<del>l</del>d</em>, <em>fr<del>i</del>ends</em>, <em><del>w</del>rite</em>, <em>ha<del>l</del>f</em>, <em>w<del>h</del>at</em>.</li>
            <li><strong>Số âm tiết & trọng âm (Unit 1d):</strong> 1 âm tiết: <em>ache, ear, throat, cough</em> • 2 âm tiết: <em><strong>head</strong>ache, <strong>ear</strong>ache, <strong>sto</strong>mach</em>.</li>
            <li><strong>Dạng yếu/nhấn mạnh:</strong> <em>than</em> đọc nhẹ /ðən/; <em>was/were</em> khẳng định đọc nhẹ, <em>wasn’t/weren’t</em> phủ định đọc nhấn mạnh!</li>
          </ul>
        `
      },
      {
        title: '5 bẫy dễ mất điểm nhất trong đề Word',
        html: `
          <ol class="list-decimal pl-5 text-sm text-slate-700 space-y-1">
            <li>Quên gấp đôi phụ âm: <strong>winning</strong> (KHÔNG phải wining), <strong>bigger</strong>, <strong>stopped</strong>.</li>
            <li>Quên <strong>on foot</strong> (KHÔNG dùng by foot).</li>
            <li>Nhầm <strong>pick up</strong> (đón) với <strong>drop off</strong> (thả xuống), và <strong>platform</strong> (tàu) với <strong>gate</strong> (máy bay).</li>
            <li>Viết sai so sánh nhất tính từ dài: <strong>the most popular</strong> (KHÔNG dùng most popularest).</li>
            <li>Trong câu hỏi quá khứ có <strong>did</strong>: động từ PHẢI nguyên mẫu (<em>How did he <strong>cross</strong>...?</em>, không chia crossed).</li>
          </ol>
        `
      }
    ]
  }
];
