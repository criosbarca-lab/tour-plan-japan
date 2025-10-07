export interface ItineraryDay {
  day: string;
  date: string;
  schedule: {
    morning: string;
    noon: string;
    afternoon: string;
    evening: string;
  };
  transportation: string[];
  dining: {
    lunch: string;
    dinner: string;
  };
  notes: string[];
  highlights: string[];
}

export const itineraryData: ItineraryDay[] = [
  {
    day: "D1",
    date: "12月中旬",
    schedule: {
      morning: "抵达名古屋中部国际机场，提取行李后前往市区酒店（建议选荣商圈 / 名古屋站附近，交通便利）",
      noon: "机场内简餐",
      afternoon: "酒店休整 1-2 小时，之后步行至【荣商圈】逛永旺梦乐城（室内商场，有儿童游乐区）",
      evening: "荣商圈吃亲子友好餐，之后返回酒店休息"
    },
    transportation: [
      "机场→市区：搭乘【名铁机场线】（约 40 分钟，直达名古屋站，票价约 1200 日元）",
      "机场→市区：或【机场大巴】（约 50 分钟，到荣商圈，票价约 1000 日元）",
      "酒店→荣商圈：步行（若住附近）或打车（约 10 分钟，2000 日元内）"
    ],
    dining: {
      lunch: "机场内简餐（如麦当劳、寿司店，有宝宝餐）",
      dinner: "荣商圈「大起水产」（可点蒸蛋、煮粥，适合宝宝）"
    },
    notes: [
      "提前在国内订好酒店，备注需要婴儿床",
      "机场可租婴儿推车（约 500 日元 / 天），避免行李超重"
    ],
    highlights: ["荣商圈", "永旺梦乐城"]
  },
  {
    day: "D2",
    date: "12月中旬",
    schedule: {
      morning: "9:30 出发，前往【名古屋城】（外围散步看城堡，避开室内爬楼梯，12 月有圣诞装饰）",
      noon: "名古屋城附近餐厅用餐",
      afternoon: "返回酒店午休 1.5 小时，15:00 出发，步行或打车至【德川园】（日式庭院，人少安静，适合宝宝学走路）",
      evening: "酒店附近居酒屋（选有儿童座椅的，如「矢尾定」）"
    },
    transportation: [
      "酒店→名古屋城：搭乘地铁【名城线】至「市役所站」（约 10 分钟，票价 210 日元），步行 5 分钟",
      "德川园→酒店：打车（约 15 分钟，2500 日元内）"
    ],
    dining: {
      lunch: "名古屋城附近「名古屋城食堂」（有亲子套餐，含味噌猪排饭）",
      dinner: "酒店附近「松富」（可做软烂的亲子丼）"
    },
    notes: [
      "名古屋城户外区域推婴儿车无障碍",
      "德川园有休息长椅，可随时停下喂宝宝零食"
    ],
    highlights: ["名古屋城", "德川园"]
  },
  {
    day: "D3",
    date: "12月中旬",
    schedule: {
      morning: "7:30 酒店接人，参加【白川乡一日游旅行团】",
      noon: "团餐（选含宝宝餐的团）",
      afternoon: "9:30-12:00 白川乡合掌村游览，13:30-15:00 平汤温泉（可选泡脚，带宝宝体验温和温泉）",
      evening: "15:30 返程，18:00 左右回到酒店，酒店附近便利店买简餐，尽早休息"
    },
    transportation: [
      "全程旅行团大巴（无需自行规划交通，导游会安排休息站）"
    ],
    dining: {
      lunch: "旅行团含（提前和客服确认宝宝餐，如蒸蛋、烂面条）",
      dinner: "便利店简餐（7-11 的「婴儿粥」很方便）"
    },
    notes: [
      "白川乡 12 月气温低（约 0-5℃），给宝宝穿防风羽绒服 + 加绒鞋",
      "温泉区有婴儿托管处（需提前问导游）"
    ],
    highlights: ["白川乡合掌村", "平汤温泉"]
  },
  {
    day: "D4",
    date: "12月中旬",
    schedule: {
      morning: "10:00 出发，前往【名古屋港水族馆】（室内场馆，宝宝可看企鹅、海豚表演，12 月有圣诞主题）",
      noon: "水族馆内「港食堂」用餐",
      afternoon: "13:30 步行至【港未来 21】（室内购物区，有儿童绘本馆），之后返回酒店午休",
      evening: "酒店附近「天妇罗天一」用餐"
    },
    transportation: [
      "酒店→名古屋港水族馆：搭乘地铁【临海线】至「名古屋港站」（约 20 分钟，票价 280 日元），步行 8 分钟",
      "港未来 21→酒店：打车（约 20 分钟，3000 日元内）"
    ],
    dining: {
      lunch: "水族馆内「港食堂」（儿童套餐含米饭、蔬菜、鱼块）",
      dinner: "「天妇罗天一」（可要求少盐，适合宝宝）"
    },
    notes: [
      "水族馆内有婴儿推车租赁（免费，需押金）",
      "海豚表演时间固定（每天 11:00/14:00，提前查官网）"
    ],
    highlights: ["名古屋港水族馆", "港未来 21"]
  },
  {
    day: "D5",
    date: "12月中旬",
    schedule: {
      morning: "9:30 出发，前往【犬山城】（日式城堡，外围有小火车，宝宝可坐）",
      noon: "犬山城附近「犬山轩」吃鲷鱼饭",
      afternoon: "14:00 前往【乐高乐园名古屋】（室内外结合，有低龄宝宝区「duplo 村」），玩 1.5 小时后返程",
      evening: "酒店附近「回转寿司藏」用餐"
    },
    transportation: [
      "酒店→犬山城：搭乘 JR「特急 Wide View 信浓」至「犬山站」（约 30 分钟，票价 1400 日元），步行 10 分钟",
      "犬山城→乐高乐园：打车（约 10 分钟，1500 日元）",
      "乐高乐园→酒店：搭乘 JR 返回名古屋站，再打车到酒店（约 40 分钟，总费用 2000 日元内）"
    ],
    dining: {
      lunch: "「犬山轩」（鲷鱼饭可要求拆成小块，配味噌汤）",
      dinner: "「回转寿司藏」（宝宝可吃无芥末的三文鱼寿司）"
    },
    notes: [
      "乐高乐园「duplo 村」适合 2 岁宝宝，有滑梯、积木区",
      "犬山城外围小火车（约 500 日元 / 人，宝宝免费）"
    ],
    highlights: ["犬山城", "乐高乐园名古屋"]
  },
  {
    day: "D6",
    date: "12月中旬",
    schedule: {
      morning: "10:00 出发，前往【热田神宫】（日本三大神宫之一，户外开阔，有大片草坪，宝宝可跑）",
      noon: "热田神宫附近「热田屋」吃寿喜烧",
      afternoon: "13:30 前往【绿洲 21】（室内购物中心，有儿童服装店、玩具店），之后返回酒店休息",
      evening: "荣商圈「烤肉雅玛多」用餐"
    },
    transportation: [
      "酒店→热田神宫：搭乘地铁【中央线】至「热田站」（约 15 分钟，票价 230 日元），步行 7 分钟",
      "热田神宫→绿洲 21：打车（约 12 分钟，1800 日元）",
      "绿洲 21→酒店：步行（若住荣商圈附近）"
    ],
    dining: {
      lunch: "「热田屋」（寿喜烧可要求少调料，单独给宝宝盛米饭 + 牛肉）",
      dinner: "「烤肉雅玛多」（烤牛舌煮软，配蔬菜泥）"
    },
    notes: [
      "热田神宫有免费婴儿推车租赁（需身份证抵押）",
      "绿洲 21 室内温暖，适合 12 月带宝宝逛"
    ],
    highlights: ["热田神宫", "绿洲 21"]
  },
  {
    day: "D7",
    date: "12月中旬",
    schedule: {
      morning: "10:00 出发，前往【名铁百货（名古屋站店）】（买伴手礼）",
      noon: "名铁百货 10 楼「天空餐厅」用餐",
      afternoon: "13:30 返回荣商圈，逛「松坂屋百货」（买婴儿用品），之后回酒店整理行李",
      evening: "酒店附近「拉面一兰」用餐"
    },
    transportation: [
      "酒店→名铁百货：搭乘地铁【JR 线】至「名古屋站」（约 10 分钟，票价 210 日元）",
      "名铁百货→荣商圈：地铁【名城线】（约 10 分钟，票价 210 日元）"
    ],
    dining: {
      lunch: "「天空餐厅」（儿童套餐含汉堡、薯条，可换米饭）",
      dinner: "「拉面一兰」（少盐拉面，可加温泉蛋）"
    },
    notes: [
      "名铁百货儿童游乐区免费（需家长陪同）",
      "买伴手礼时注意预留宝宝辅食、纸尿裤的空间"
    ],
    highlights: ["名铁百货", "松坂屋百货"]
  },
  {
    day: "D8",
    date: "12月中旬",
    schedule: {
      morning: "根据航班时间整理退房（若航班在 12 点后，可先将行李寄存在酒店，附近散步）",
      noon: "酒店附近吃简餐",
      afternoon: "前往名古屋中部国际机场，办理值机、退税，返程",
      evening: "返程航班"
    },
    transportation: [
      "酒店→机场：搭乘【名铁机场线】（约 40 分钟，1200 日元）或【机场大巴】（约 50 分钟，1000 日元），建议提前 3 小时出发"
    ],
    dining: {
      lunch: "酒店附近「全家便利店」（买婴儿辅食、三明治）",
      dinner: "航班上"
    },
    notes: [
      "机场退税处有婴儿优先通道，可提前咨询工作人员",
      "登机前给宝宝换纸尿裤、喂辅食，避免飞行中哭闹"
    ],
    highlights: ["返程"]
  }
];

export const attractions = [
  {
    id: 1,
    name: "名古屋城",
    description: "名古屋城是日本三大名城之一，始建于1612年，以其宏伟的城堡和丰富的历史文化而闻名。城堡外观采用经典的黑色和金色装饰，天守阁顶部的金色鲷鱼装饰是其标志性象征。12月期间，城堡周围会布置圣诞装饰，夜间灯光璀璨，非常适合冬季游览。城堡外围区域平坦开阔，完全适合推婴儿车游览，让您可以轻松带着宝宝欣赏这座历史建筑的魅力。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nagoya%20Castle%20in%20winter%2C%20Japan%2C%20historical%20architecture%2C%20snow%20scene%2C%20Christmas%20decorations&sign=06054046bc1383f7d77086c05359b9fe",
    suitableForKids: true,
    accessibility: "推婴儿车无障碍",
    highlights: ["历史建筑", "冬季彩灯", "户外开阔空间"]
  },
  {
    id: 2,
    name: "德川园",
    description: "德川园是一座美丽的日式传统庭院，占地约13万平方米，原为德川家族的别苑。园内设计精巧，融合了池塘、假山、茶室和传统建筑，展现了日本园林艺术的精髓。12月的德川园游客较少，环境安静，是带宝宝散步的理想场所。园内设有多处休息长椅，方便随时停下喂宝宝零食或更换尿布。春季樱花、秋季红叶和冬季雪景各有特色，四季皆宜游览。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Traditional%20Japanese%20garden%20Tokugawa%20Garden%20in%20winter%2C%20pond%2C%20stone%20lanterns%2C%20peaceful%20atmosphere&sign=97d3d7b000000eb72e169927ce1b4282",
    suitableForKids: true,
    accessibility: "部分区域有缓坡",
    highlights: ["日式庭院", "安静环境", "四季美景"]
  },
  {
    id: 3,
    name: "白川乡合掌村",
    description: "白川乡合掌村以其独特的合掌式建筑和冬季雪景而闻名，1995年被列为世界文化遗产。合掌式建筑是日本传统乡村建筑的代表，屋顶呈陡峭的三角形，如同双手合十，因此得名。12月的白川乡气温较低（约0-5℃），但景色绝美，特别是夜间点灯活动期间，整个村庄被柔和的灯光照亮，宛如童话世界。参观时建议给宝宝穿上防风羽绒服和加绒鞋，做好保暖措施。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shirakawa-go%20Gassho%20Zukuri%20village%2C%20Japan%2C%20traditional%20houses%2C%20winter%20snow%20scene%2C%20night%20illumination&sign=06410005824ad3bf9e157a9a3a2ed0c3",
    suitableForKids: true,
    accessibility: "部分区域需要步行",
    highlights: ["世界遗产", "合掌建筑", "冬季点灯"]
  },
  {
    id: 4,
    name: "名古屋港水族馆",
    description: "名古屋港水族馆是日本最大的水族馆之一，分为南馆和北馆两个区域，拥有丰富的海洋生物和精彩的海豚表演。南馆主要展示热带和温带海洋生物，北馆则聚焦于深海生物和极地动物。12月期间，水族馆会举办特别的圣诞主题活动，增加节日气氛。馆内设有婴儿推车租赁服务（免费，需押金），非常适合带宝宝参观。每天有固定的海豚表演时间（通常为11:00和14:00），建议提前查看官网确认时间，以便安排行程。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nagoya%20Port%20Aquarium%2C%20Japan%2C%20penguins%20exhibition%2C%20dolphin%20show%2C%20large%20aquarium%20tank&sign=b23e513a9af27d3c6a1511552ab946c0",
    suitableForKids: true,
    accessibility: "全馆无障碍，有婴儿推车租赁",
    highlights: ["海豚表演", "企鹅展览", "圣诞主题活动"]
  },
  {
    id: 5,
    name: "犬山城",
    description: "犬山城始建于16世纪，是日本最古老的城堡之一，也是少数未被二战摧毁的城堡之一。城堡位于木曾川沿岸，景色优美，登上天守阁可俯瞰整个城市和河流景观。城堡外围设有小火车（约500日元/人，宝宝免费），深受小朋友喜爱。12月的犬山城游客较少，可以悠闲地游览。城堡周围有多家餐厅，其中「犬山轩」的鲷鱼饭非常有名，可以要求店家将食物拆成小块，方便宝宝食用。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Inuyama%20Castle%20Japan%2C%20historical%20castle%20architecture%2C%20river%20view%2C%20winter%20season&sign=a1aea9c24570494217ee743e9db9f6e5",
    suitableForKids: true,
    accessibility: "外围区域适合推车，城堡内部需爬楼梯",
    highlights: ["古老城堡", "小火车体验", "木曾川景色"]
  },
  {
    id: 6,
    name: "乐高乐园名古屋",
    description: "乐高乐园名古屋是适合全家游玩的主题公园，于2017年开业，是全球第8座乐高乐园。园区分为7个区域，包括专为低龄儿童设计的「duplo村」，非常适合2岁左右的宝宝。村内设有安全的滑梯、积木区和互动游戏，让宝宝可以尽情玩耍。乐高乐园室内外结合的设计，即使在冬季也能舒适游玩。园区内有多家餐厅，提供适合儿童的餐点，并且随处可见乐高积木拼成的各种模型，充满创意和乐趣。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nagoya%20Legoland%20theme%20park%2C%20Japan%2C%20colorful%20buildings%2C%20children%20playing%2C%20LEGO%20models&sign=028c29dcc31446bde1f70cb439d3aaa1",
    suitableForKids: true,
    accessibility: "全区域适合儿童，有婴儿推车租赁",
    highlights: ["duplo村", "乐高模型", "亲子互动"]
  },
  {
    id: 7,
    name: "热田神宫",
    description: "热田神宫是日本三大神宫之一，历史可追溯至3世纪，主要供奉日本皇室的三大神器之一的草薙剑。神宫占地广阔，拥有大片草坪和茂密的森林，是带宝宝户外活动的理想场所。12月的热田神宫虽然没有樱花或红叶，但游客较少，环境宁静，宝宝可以在草坪上自由奔跑。神宫提供免费婴儿推车租赁服务（需身份证抵押），非常方便。宫内还有传统的神宫商店，出售各种御守和纪念品，适合选购伴手礼。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Atsuta%20Jingu%20Shrine%20Nagoya%2C%20traditional%20Japanese%20shrine%2C%20large%20torii%20gate%2C%20green%20lawn%2C%20winter&sign=dc0fe675e56bc7a30620a91d4dfa5afb",
    suitableForKids: true,
    accessibility: "有婴儿推车租赁，草坪区域开阔",
    highlights: ["历史神宫", "开阔草坪", "传统文化体验"]
  },
  {
    id: 8,
    name: "绿洲21",
    description: "绿洲21是名古屋的现代地标建筑，设计独特，外观如同宇宙飞船，顶部为绿色屋顶「水之宇宙船」，是一个集购物、餐饮和休闲于一体的综合性设施。12月的绿洲21室内温暖舒适，非常适合带宝宝游览。设施内有儿童服装店、玩具店和亲子餐厅，满足家庭购物和用餐需求。屋顶的「水之宇宙船」是一个巨大的观景平台，白天可以欣赏城市景色，夜晚则被灯光照亮，呈现出梦幻般的氛围。绿洲21交通便利，从热田神宫打车约12分钟即可到达。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Oasis%2021%20Nagoya%20Japan%2C%20modern%20architecture%2C%20shopping%20center%2C%20illuminated%20at%20night&sign=b068218273dd308baa437a6831beb8b2",
    suitableForKids: true,
    accessibility: "全区域无障碍，温暖室内空间",
    highlights: ["现代建筑", "购物餐饮", "屋顶观景台"]
  }
];

export const practicalInfo = {
  weather: {
    temperature: "0-5°C",
    description: "12月中旬名古屋气温较低，白川乡等山区可能有积雪，请准备保暖衣物。",
    tips: ["给宝宝穿防风羽绒服+加绒鞋", "准备围巾、手套等保暖配件", "室内外温差大，注意增减衣物"]
  },
  transportation: {
    subway: "名古屋地铁系统便捷，主要景点多在地铁沿线",
    bus: "机场大巴连接机场和市区主要商圈",
    taxi: "适合短途或携带宝宝时使用，起步价约650日元",
    tips: ["可购买一日地铁券节省交通费用", "利用Google Maps规划路线", "车站多有电梯，方便推婴儿车"]
  },
  dining: {
    childFriendly: "多数推荐餐厅都有宝宝餐或可调整口味",
    tips: ["可要求餐厅将食物煮软或切碎", "7-11等便利店有婴儿粥等食品", "准备宝宝餐具和围兜"]
  },
  accommodation: {
    area: "荣商圈或名古屋站附近，交通便利",
    tips: ["提前备注需要婴儿床", "确认酒店是否有婴儿围栏", "选择有电梯的酒店方便推婴儿车"]
  }
};