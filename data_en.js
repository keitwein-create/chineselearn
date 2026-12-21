/* ============================================================
   data_en.js — английские переводы (полная рабочая версия)
   ============================================================ */

const EN_LESSONS = {
  l1: {
    title: "Hello",
    desc: "Greetings, addressing by name, particles 吗 and 呢, words 很 and 也.",
    words: {
      "你": "you",
      "好": "good; well",
      "你好": "hello",
      "陆雨平": "Lu Yuping (name)",
      "力波": "Libo (name)",
      "吗": "question particle",
      "我": "I; me",
      "很": "very",
      "呢": "question particle (and you?)",
      "也": "also; too",
      "林娜": "Lin Na (name)"
    },
    texts: [
      ["Libo, hello.", "Hello, Lu Yuping."],
      ["Lin Na, how are you?", "I'm very well. And you?", "Also very well."]
    ],
    quiz: [
      { type:"choice-hanzi", prompt:"你好", options:["Thank you","Hello","Goodbye"], answer:1 },
      { type:"choice-hanzi", prompt:"yě", options:["也","很","呢"], answer:0 },
      { type:"choice-ru", prompt:"I (me)", options:["你","我","他"], answer:1 },
      { type:"choice-ru", prompt:"And you?", options:["你好吗？","你呢？","也很好。"], answer:1 },
      { type:"choice-ru", prompt:"very", options:["很","也","吗"], answer:0 },
      { type:"write", prompt:"I am doing very well.", expected:"我很好", hint:"I + very + good" },
      { type:"build", prompt:"And you?", expected:"你呢", tiles:["你","呢","吗","我"] },
      { type:"build", prompt:"Also very well.", expected:"也很好", tiles:["也","很","好","不"] }
    ],
    extraBuild: [
      { type:"build", prompt:"You are also doing well.", expected:"你也很好", tiles:["你","也","很","好","我","吗"] },
      { type:"build", prompt:"I am also doing well.", expected:"我也很好", tiles:["我","也","很","好","你","呢"] },
      { type:"build", prompt:"Are you doing well?", expected:"你很好吗", tiles:["你","很","好","吗","我"] },
      { type:"build", prompt:"I am not doing very well.", expected:"我不好", tiles:["我","不","好","很","你"] }
    ]
  },

  l2: {
    title: "Are you busy?",
    desc: "Family and how one feels, words 都 and 不, particle 呢, coffee dialogue.",
    words: {
      "忙": "busy",
      "吗": "question particle",
      "爸爸": "dad; father",
      "妈妈": "mom; mother",
      "他们": "they",
      "他": "he; him",
      "们": "plural suffix (for people)",
      "都": "all; both",
      "不": "not; no",
      "男朋友": "boyfriend",
      "呢": "question particle (what about...?)",
      "哥哥": "older brother",
      "要": "want; need",
      "咖啡": "coffee",
      "弟弟": "younger brother",
      "我们": "we",
      "喝": "drink",
      "丁": "Ding (surname)"
    },
    texts: [
      [
        "Lu Yuping, how are you?",
        "I'm very well. How are your dad and mom?",
        "They are both very well. Are you busy?",
        "I'm not busy. What about your boyfriend?",
        "He is very busy."
      ],
      [
        "Older brother, do you want coffee?",
        "I want coffee.",
        "I also want coffee.",
        "Okay, we all drink coffee."
      ]
    ],
    quiz: [
      { type:"choice-hanzi", prompt:"忙", options:["tired","busy","good"], answer:1 },
      { type:"choice-hanzi", prompt:"kāfēi", options:["咖啡","哥哥","弟弟"], answer:0 },
      { type:"choice-ru", prompt:"all; both", options:["都","们","也"], answer:0 },
      { type:"choice-ru", prompt:"Are you busy?", options:["你忙吗？","我不忙。","你好吗？"], answer:0 },
      { type:"write", prompt:"I am very busy.", expected:"我很忙", hint:"I + very + busy" },
      { type:"write", prompt:"We all drink coffee.", expected:"我们都喝咖啡", hint:"We + all + drink + coffee" },
      { type:"build", prompt:"I am not busy.", expected:"我不忙", tiles:["我","不","忙","很"] },
      { type:"build", prompt:"We all drink coffee.", expected:"我们都喝咖啡", tiles:["我们","都","喝","咖啡","不"] }
    ],
    extraBuild: [
      { type:"build", prompt:"Mom and dad are very busy.", expected:"妈妈爸爸很忙", alt:["妈妈和爸爸很忙"], tiles:["爸爸","妈妈","很","忙","都"] },
      { type:"build", prompt:"We don't drink coffee.", expected:"我们不喝咖啡", tiles:["我们","不","喝","咖啡","都"] },
      { type:"build", prompt:"He also wants coffee.", expected:"他也要咖啡", tiles:["他","也","要","咖啡","不"] },
      { type:"build", prompt:"They are both doing very well.", expected:"他们都很好", tiles:["他们","都","很","好","不"] }
    ]
  },

  l3: {
    title: "She is from which country?",
    desc: "Who is this, profession and nationality, words 那, 这, 谁, 老师, 医生, family members.",
    words: {
      "她": "she",
      "是": "to be",
      "那": "that",
      "国": "country",
      "人": "person",
      "谁": "who",
      "老师": "teacher",
      "都": "all; both",
      "中国": "China",
      "您": "you (polite)",
      "这": "this",
      "他": "he",
      "外语": "foreign language",
      "你": "you",
      "医生": "doctor",
      "奶奶": "grandma (paternal)",
      "外婆": "grandma (maternal)",
      "陈": "Chen (surname)"
    },
    texts: [
      [
        "Libo, who is that?",
        "That is our teacher.",
        "Where is he from?",
        "He is Chinese. All our teachers are Chinese."
      ],
      [
        "Teacher Chen, hello! This is my older brother, he is a foreign language teacher.",
        "Hello.",
        "This is my friend.",
        "Hello! Are you also a teacher?",
        "Hello! I am not a teacher, I am a doctor.",
        "Libo, is this your grandma?",
        "No, she is my maternal grandma.",
        "Grandma, hello!"
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "那是谁？", options: ["Where is this?", "Who is this?", "What is this?"], answer: 1 },
      { type: "choice-hanzi", prompt: "wàiyǔ", options: ["老师", "外语", "医生"], answer: 1 },
      { type: "choice-ru", prompt: "doctor", options: ["老师", "医生", "朋友"], answer: 1 },
      { type: "choice-ru", prompt: "grandma (paternal)", options: ["奶奶", "外婆", "妈妈"], answer: 0 },
      { type: "choice-ru", prompt: "He is Chinese.", options: ["他是中国人。", "她是哪国人？", "那是我们老师。"], answer: 0 },
      { type: "write", prompt: "This is my friend.", expected: "这是我朋友", alt: ["这是我的朋友"], hint: "This + is + my + friend" },
      { type: "write", prompt: "I am not a teacher, I am a doctor.", expected: "我不是老师我是医生", hint: "I + not + teacher + I + doctor" },
      { type: "build", prompt: "This is my friend.", expected: "这是我的朋友", alt: ["这是我朋友"], tiles: ["这", "是", "我", "的", "朋友", "那"] },
      { type: "build", prompt: "He is Chinese.", expected: "他是中国人", tiles: ["他", "是", "中国", "人", "哪"] }
    ],
    extraBuild: [
      { type: "build", prompt: "He is not a doctor.", expected: "他不是医生", tiles: ["他", "不是", "医生", "老师", "她"] },
      { type: "build", prompt: "Is she a teacher?", expected: "她是老师吗", tiles: ["她", "是", "老师", "吗", "谁"] },
      { type: "build", prompt: "Who is he?", expected: "他是谁", tiles: ["他", "是", "谁", "哪", "人"] },
      { type: "build", prompt: "Is she Chinese?", expected: "她是中国人吗", tiles: ["她", "是", "中国", "人", "吗", "美国"] }
    ]
  },

  l4: {
    title: "Nice to meet you",
    desc: "Getting acquainted, surname and name, profession, studies and nationality.",
    words: {
      "认识": "to know; to be acquainted",
      "高兴": "glad; happy",
      "可以": "may; can",
      "进来": "to come in",
      "进": "to enter",
      "来": "to come",
      "请": "please; to invite",
      "您": "you (polite)",
      "朋友": "friend",
      "记者": "journalist",
      "请问": "excuse me; may I ask",
      "问": "to ask",
      "贵姓": "your surname (polite)",
      "姓": "surname; to be surnamed",
      "叫": "to be called",
      "先生": "Mr.; gentleman",
      "杨": "Yang (surname)",
      "语言": "language",
      "学院": "institute; college",
      "的": "possessive particle",
      "学生": "student",
      "什么": "what; which",
      "学习": "to study",
      "汉语": "Chinese language",
      "英国": "UK; Britain",
      "马大为": "Ma Dawei (name)",
      "加拿大": "Canada",
      "美国": "USA"
    },
    texts: [
      [
        "May I come in?",
        "Please come in! Teacher Yang, hello. This is my friend, he is a journalist.",
        "Excuse me, what is your surname?",
        "My surname is Lu, my name is Lu Yuping.",
        "Hello, Mr. Lu, nice to meet you.",
        "Teacher Yang, nice to meet you too."
      ],
      [
        "I am a student of the Language Institute. My surname is Lin, my name is Lin Na. I am British. What is your surname?",
        "My surname is Ma, my name is Ma Dawei. I am Canadian.",
        "Nice to meet you.",
        "Nice to meet you too."
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "认识", options: ["to know", "to study", "to ask"], answer: 0 },
      { type: "choice-hanzi", prompt: "jìzhě", options: ["记者", "学生", "老师"], answer: 0 },
      { type: "choice-ru", prompt: "May I come in?", options: ["可以进来吗？", "你叫什么名字？", "认识你很高兴。"], answer: 0 },
      { type: "choice-ru", prompt: "journalist", options: ["记者", "学生", "医生"], answer: 0 },
      { type: "choice-ru", prompt: "What is your surname?", options: ["您贵姓？", "你叫什么名字？", "你是哪国人？"], answer: 0 },
      { type: "write", prompt: "Nice to meet you.", expected: "认识你很高兴", hint: "know + you + very + glad" },
      { type: "write", prompt: "I am a student.", expected: "我是学生", hint: "I + am + student" },
      { type: "build", prompt: "May I come in?", expected: "可以进来吗", tiles: ["可以", "进来", "吗", "请", "不"] },
      { type: "build", prompt: "What is your surname?", expected: "您贵姓", tiles: ["您", "贵姓", "什么", "叫", "名字"] }
    ],
    extraBuild: [
      { type: "build", prompt: "My surname is Lin, my name is Lin Na.", expected: "我姓林叫林娜", alt: ["我姓林，叫林娜"], tiles: ["我", "姓", "林", "叫", "林娜", "是"] },
      { type: "build", prompt: "I am British.", expected: "我是英国人", tiles: ["我", "是", "英国", "人", "中国"] },
      { type: "build", prompt: "He is a journalist.", expected: "他是记者", tiles: ["他", "是", "记者", "学生", "老师"] },
      { type: "build", prompt: "Nice to meet you too.", expected: "认识你我也很高兴", alt: ["认识您我也很高兴"], tiles: ["认识", "你", "我", "也", "很", "高兴"] }
    ]
  },

  l5: {
    title: "Where is the cafeteria?",
    desc: "Asking for directions, locations, the particle 在, numbers 1–100, rooms and floors.",
    words: {
      "餐厅": "cafeteria; dining hall",
      "在": "to be at; in",
      "哪儿": "where",
      "宿舍": "dormitory",
      "几": "how many; several",
      "层": "floor; storey",
      "号": "number",
      "楼": "building; floor",
      "那": "that",
      "这": "this",
      "知道": "to know",
      "对不起": "sorry",
      "不知道": "don't know",
      "可以": "may; can",
      "进来": "to come in",
      "请问": "excuse me",
      "王小云": "Wang Xiaoyun (name)",
      "她": "she",
      "不在": "not here",
      "我们": "we",
      "这儿": "here",
      "来": "to come",
      "晚": "late",
      "二": "two",
      "四": "four",
      "零": "zero"
    },
    texts: [
      [
        "Excuse me, where is the cafeteria?",
        "The cafeteria is on the second floor, room 204.",
        "Thank you!",
        "You're welcome."
      ],
      [
        "Is this Wang Xiaoyun's dorm?",
        "Yes, this is Wang Xiaoyun's dorm.",
        "Is Wang Xiaoyun here?",
        "She is not here.",
        "Sorry, I don't know.",
        "May I come in?",
        "Please come in."
      ],
      [
        "Sorry, I'm late.",
        "That's okay. We are here.",
        "Please sit down."
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "餐厅", options: ["dormitory", "cafeteria", "classroom"], answer: 1 },
      { type: "choice-hanzi", prompt: "èr céng", options: ["二层", "四层", "一层"], answer: 0 },
      { type: "choice-ru", prompt: "Where is the cafeteria?", options: ["餐厅在哪儿？", "宿舍在哪儿？", "你在哪儿？"], answer: 0 },
      { type: "choice-ru", prompt: "She is not here.", options: ["她不在。", "她在这儿。", "她在吗？"], answer: 0 },
      { type: "write", prompt: "The cafeteria is on the second floor.", expected: "餐厅在二层", hint: "cafeteria + at + two + floor" },
      { type: "write", prompt: "Sorry, I'm late.", expected: "对不起我来晚了", hint: "sorry + I + come + late + 了" },
      { type: "build", prompt: "Is Wang Xiaoyun here?", expected: "王小云在吗", tiles: ["王小云", "在", "吗", "不", "哪儿"] },
      { type: "build", prompt: "May I come in?", expected: "可以进来吗", tiles: ["可以", "进来", "吗", "请", "不"] }
    ],
    extraBuild: [
      { type: "build", prompt: "The cafeteria is on the fourth floor.", expected: "餐厅在四层", tiles: ["餐厅", "在", "四层", "二层", "吗"] },
      { type: "build", prompt: "Where is the dormitory?", expected: "宿舍在哪儿", tiles: ["宿舍", "在", "哪儿", "餐厅", "几"] },
      { type: "build", prompt: "We are here.", expected: "我们在这儿", tiles: ["我们", "在", "这儿", "哪儿", "不"] },
      { type: "build", prompt: "Please come in.", expected: "请进", tiles: ["请", "进", "来", "坐", "吗"] }
    ]
  },

  l6: {
    title: "How was yesterday's Beijing opera?",
    desc: "Past events with 了, invitations with 好吗, time words 昨天/明天, verbs 去/看/听/说.",
    words: {
      "昨天": "yesterday",
      "京剧": "Beijing opera",
      "怎么样": "how; how about",
      "今天": "today",
      "天气": "weather",
      "很": "very",
      "好": "good",
      "去": "to go",
      "游泳": "to swim",
      "好吗": "okay? (invitation)",
      "请": "please",
      "再": "again",
      "说": "to speak; to say",
      "一遍": "one time; once more",
      "明天": "tomorrow",
      "时间": "time",
      "有": "to have",
      "抱歉": "sorry",
      "恐怕": "I'm afraid",
      "不行": "not okay; cannot",
      "认识": "to know",
      "介绍": "to introduce",
      "一下": "a bit; briefly",
      "专业": "major; specialty",
      "学习": "to study",
      "美术": "fine arts",
      "喜欢": "to like"
    },
    texts: [
      [
        "How was yesterday's Beijing opera?",
        "It was very good.",
        "The weather is very nice today.",
        "Let's go swimming, okay?",
        "Great! Let's go."
      ],
      [
        "Please say it again.",
        "Do you have time tomorrow?",
        "I'm very sorry, I'm afraid not.",
        "Let me introduce (someone).",
        "Do you know him?",
        "What major do you study?",
        "I study fine arts."
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "昨天", options: ["today", "yesterday", "tomorrow"], answer: 1 },
      { type: "choice-hanzi", prompt: "jīngjù", options: ["京剧", "天气", "游泳"], answer: 0 },
      { type: "choice-ru", prompt: "How was yesterday's Beijing opera?", options: ["昨天的京剧怎么样？", "今天天气怎么样？", "我们去游泳好吗？"], answer: 0 },
      { type: "choice-ru", prompt: "Let's go swimming, okay?", options: ["我们去游泳，好吗？", "我们去游泳。", "昨天我们去游泳了。"], answer: 0 },
      { type: "choice-ru", prompt: "Please say it again.", options: ["请再说一遍。", "请进。", "请坐。"], answer: 0 },
      { type: "write", prompt: "The weather is very nice today.", expected: "今天天气很好", hint: "today + weather + very + good" },
      { type: "write", prompt: "I study fine arts.", expected: "我学习美术", hint: "I + study + fine arts" },
      { type: "build", prompt: "Let's go swimming, okay?", expected: "我们去游泳好吗", tiles: ["我们", "去", "游泳", "好吗", "昨天"] },
      { type: "build", prompt: "Do you have time tomorrow?", expected: "明天您有时间吗", alt: ["明天你有时间吗"], tiles: ["明天", "您", "有", "时间", "吗", "不"] }
    ],
    extraBuild: [
      { type: "build", prompt: "I'm very sorry, I'm afraid not.", expected: "很抱歉恐怕不行", tiles: ["很", "抱歉", "恐怕", "不行", "可以"] },
      { type: "build", prompt: "What major do you study?", expected: "你学习什么专业", tiles: ["你", "学习", "什么", "专业", "喜欢"] },
      { type: "build", prompt: "Please say it again.", expected: "请再说一遍", tiles: ["请", "再", "说", "一遍", "听"] },
      { type: "build", prompt: "Do you know him?", expected: "你认识他吗", alt: ["你认识不认识他"], tiles: ["你", "认识", "他", "吗", "不"] }
    ]
  },

  l7: {
    title: "How many people are in your family?",
    desc: "Family members, 有/没有, measure word 口, alternative questions with 大不大, 几 and 多少.",
    words: {
      "家": "family; home",
      "几": "how many; several",
      "口": "measure word for people",
      "人": "person",
      "有": "to have",
      "没有": "not have",
      "爸爸": "dad",
      "妈妈": "mom",
      "哥哥": "older brother",
      "弟弟": "younger brother",
      "姐姐": "older sister",
      "妹妹": "younger sister",
      "小狗": "puppy; little dog",
      "大": "big",
      "小": "small",
      "语言学院": "Language Institute",
      "多少": "how many; how much",
      "个": "measure word",
      "系": "department",
      "男朋友": "boyfriend",
      "女朋友": "girlfriend",
      "喜欢": "to like",
      "爱": "to love",
      "和": "and; with"
    },
    texts: [
      [
        "How many people are in your family?",
        "There are four people in our family.",
        "Do you have a puppy?",
        "We don't have a puppy."
      ],
      [
        "How many departments does the Language Institute have?",
        "Is the Language Institute big or not?",
        "Do you have a boyfriend?",
        "Yes, I have a boyfriend."
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "几口人", options: ["how many people", "how many books", "how old"], answer: 0 },
      { type: "choice-hanzi", prompt: "méiyǒu", options: ["没有", "有", "都"], answer: 0 },
      { type: "choice-ru", prompt: "How many people are in your family?", options: ["你们家有几口人？", "你有几个朋友？", "语言学院有多少个系？"], answer: 0 },
      { type: "choice-ru", prompt: "We don't have a puppy.", options: ["我们家没有小狗。", "我们家有小狗。", "你们家有狗吗？"], answer: 0 },
      { type: "choice-ru", prompt: "Is the Language Institute big or not?", options: ["语言学院大不大？", "语言学院在哪儿？", "语言学院有多少个系？"], answer: 0 },
      { type: "write", prompt: "There are four people in our family.", expected: "我们家有四口人", hint: "we + family + have + four + mouth + person" },
      { type: "write", prompt: "Do you have a boyfriend?", expected: "你有没有男朋友", alt: ["你有男朋友吗"], hint: "you + have + not + have + boyfriend" },
      { type: "build", prompt: "How many people are in your family?", expected: "你们家有几口人", tiles: ["你们", "家", "有", "几口人", "多少"] },
      { type: "build", prompt: "We don't have a dog.", expected: "我们家没有小狗", tiles: ["我们", "家", "没有", "小狗", "有"] }
    ],
    extraBuild: [
      { type: "build", prompt: "How many departments does the Language Institute have?", expected: "语言学院有多少个系", tiles: ["语言学院", "有", "多少", "个", "系", "几"] },
      { type: "build", prompt: "I have an older brother.", expected: "我有哥哥", tiles: ["我", "有", "哥哥", "弟弟", "没有"] },
      { type: "build", prompt: "Do you have an older sister?", expected: "你有姐姐吗", tiles: ["你", "有", "姐姐", "妹妹", "吗"] },
      { type: "build", prompt: "The Language Institute is very big.", expected: "语言学院很大", tiles: ["语言学院", "很", "大", "小", "不"] }
    ]
  },

  l8: {
    title: "Let me introduce",
    desc: "Introductions, professions, studies, alternative questions 是不是, 一下, 喜欢 and 爱.",
    words: {
      "介绍": "to introduce",
      "一下": "a bit; briefly",
      "认识": "to know",
      "专业": "major; specialty",
      "学习": "to study",
      "美术": "fine arts",
      "喜欢": "to like",
      "爱": "to love",
      "是不是": "is or isn't",
      "学院": "institute",
      "老师": "teacher",
      "学生": "student",
      "医生": "doctor",
      "记者": "journalist",
      "朋友": "friend",
      "他": "he",
      "她": "she",
      "我们": "we",
      "你们": "you (plural)",
      "他们": "they",
      "谁": "who",
      "哪国人": "which country (nationality)",
      "中国": "China",
      "美国": "USA",
      "英国": "UK",
      "加拿大": "Canada"
    },
    texts: [
      [
        "Let me introduce (someone).",
        "This is my friend, he is a teacher of our institute.",
        "Is he a teacher of our institute or not?",
        "Yes, he is a teacher of our institute.",
        "What major do you study?",
        "I study fine arts."
      ],
      [
        "Do you know him?",
        "No, I don't know him.",
        "Let me introduce.",
        "Nice to meet you.",
        "Nice to meet you too."
      ]
    ],
    quiz: [
      { type: "choice-hanzi", prompt: "介绍", options: ["to introduce", "to study", "to like"], answer: 0 },
      { type: "choice-hanzi", prompt: "měishù", options: ["美术", "专业", "喜欢"], answer: 0 },
      { type: "choice-ru", prompt: "Let me introduce.", options: ["我来介绍一下。", "我认识他。", "我学习美术。"], answer: 0 },
      { type: "choice-ru", prompt: "What major do you study?", options: ["你学习什么专业？", "你是哪国人？", "你认识他吗？"], answer: 0 },
      { type: "choice-ru", prompt: "Is he a teacher of our institute or not?", options: ["他是不是我们学院的老师？", "他是我们学院的老师。", "他是不是学生？"], answer: 0 },
      { type: "write", prompt: "I study fine arts.", expected: "我学习美术", hint: "I + study + fine arts" },
      { type: "write", prompt: "Nice to meet you.", expected: "认识你很高兴", hint: "know + you + very + glad" },
      { type: "build", prompt: "Let me introduce.", expected: "我来介绍一下", tiles: ["我", "来", "介绍", "一下", "认识"] },
      { type: "build", prompt: "Do you know him?", expected: "你认识他吗", alt: ["你认识不认识他"], tiles: ["你", "认识", "他", "吗", "不"] }
    ],
    extraBuild: [
      { type: "build", prompt: "Is he a teacher?", expected: "他是不是老师", alt: ["他是老师吗"], tiles: ["他", "是不是", "老师", "学生", "吗"] },
      { type: "build", prompt: "I like Chinese.", expected: "我喜欢汉语", tiles: ["我", "喜欢", "汉语", "爱", "不"] },
      { type: "build", prompt: "She is Chinese.", expected: "她是中国人", tiles: ["她", "是", "中国", "人", "哪"] },
      { type: "build", prompt: "What is your major?", expected: "你学习什么专业", tiles: ["你", "学习", "什么", "专业", "喜欢"] }
    ]
  }
};

/* --- Объединяем базовые и дополнительные уроки --- */
Object.assign(EN_LESSONS, EN_LESSONS_EXTRA);

/* ============================================================
   EN_PHRASES
   ============================================================ */
const EN_PHRASES = {
  groups: {
    "Приветствие и прощание": "Greetings and farewell",
    "Знакомство": "Getting acquainted",
    "Вежливость": "Politeness",
    "Вопросы и просьбы": "Questions and requests",
    "В общежитии и в столовой": "In the dorm and cafeteria",
    "Планы и приглашения": "Plans and invitations",
    "Знакомство и учёба": "Meeting people and studies",
    "Семья": "Family"
  },
  items: {
    "你好": "hello",
    "您好": "hello (polite)",
    "你好吗？": "how are you?",
    "我很好，你呢？": "I'm very well, and you?",
    "再见": "goodbye",
    "请问，你叫什么名字？": "Excuse me, what is your name?",
    "我姓林，叫林娜。": "My surname is Lin, my name is Lin Na.",
    "认识你很高兴。": "Nice to meet you.",
    "认识您，我也很高兴。": "Nice to meet you too (polite).",
    "这是我朋友。": "This is my friend.",
    "谢谢": "thank you",
    "不用谢": "you're welcome",
    "对不起": "sorry",
    "没关系": "it's okay / no problem",
    "请进": "please come in",
    "请坐": "please sit down",
    "餐厅在哪儿？": "Where is the cafeteria?",
    "……在吗？": "Is ... here?",
    "可以进来吗？": "May I come in?",
    "对不起，我不知道。": "Sorry, I don't know.",
    "这是王小云的宿舍吗？": "Is this Wang Xiaoyun's dorm?",
    "她不在。": "She is not here.",
    "餐厅在二层二〇四号。": "The cafeteria is on the second floor, room 204.",
    "我们在这儿。": "We are here.",
    "对不起，我来晚了。": "Sorry, I'm late.",
    "昨天的京剧怎么样？": "How was yesterday's Beijing opera?",
    "今天天气很好。": "The weather is very nice today.",
    "我们去游泳，好吗？": "Let's go swimming, okay?",
    "请再说一遍。": "Please say it again.",
    "明天您有时间吗？": "Do you have time tomorrow?",
    "很抱歉，恐怕不行。": "I'm very sorry, I'm afraid not.",
    "你认识不认识他？": "Do you know him?",
    "我来介绍一下。": "Let me introduce (someone).",
    "你学习什么专业？": "What is your major?",
    "我学习美术专业。": "I study fine arts.",
    "你们家有几口人？": "How many people are in your family?",
    "我们家有四口人。": "There are four people in our family.",
    "你有没有男朋友？": "Do you have a boyfriend?",
    "语言学院有多少个系？": "How many departments does the Language Institute have?"
  }
};

/* ============================================================
   EN_GRAMMAR
   ============================================================ */
const EN_GRAMMAR = {
  "你好！您好！": { title:"Greeting", formula:"你好 / 您好", ru:"Hello! 您好 is more polite." },
  "你好吗？": { title:"General question with 吗", formula:"Statement + 吗？", ru:"How are you? / How are things?" },
  "我很好。你呢？": { title:"Follow-up question with 呢", formula:"..., 你呢？", ru:"I'm very well. And you?" },
  "我很好。": { title:"很 + adjective", formula:"很 + adjective", ru:"I'm very well." },
  "也很好。": { title:"也 — “also”", formula:"Subject + 也 + predicate", ru:"Also very well." },
  "我不忙。": { title:"Negation with 不", formula:"不 + verb/adjective", ru:"I'm not busy." },
  "他们都很好。": { title:"都 — “all, both”", formula:"Subject + 都 + predicate", ru:"They are both very well." },
  "他们、我们、你们": { title:"们 — plural for people", formula:"他 / 我 / 你 + 们", ru:"they, we, you (plural)" },
  "我要咖啡。": { title:"要 — “want”", formula:"要 + noun", ru:"I want coffee." },
  "他是中国人。": { title:"是 — linking “A is B”", formula:"A + 是 + B", ru:"He is Chinese." },
  "她是哪国人？": { title:"哪国人 — “from which country”", formula:"哪国人？", ru:"Where is she from?" },
  "这是我朋友。那是我们老师。": { title:"这 / 那 — “this / that”", formula:"这是… / 那是…", ru:"This is my friend. That is our teacher." },
  "我们老师都是中国人。": { title:"都 + 是", formula:"...都是...", ru:"All our teachers are Chinese." },
  "请问，您贵姓？": { title:"请问 — polite start of a question", formula:"请问，…？", ru:"Excuse me, what is your surname?" },
  "我姓陆，叫陆雨平。": { title:"姓 and 叫", formula:"我姓…，叫…", ru:"My surname is Lu, my name is Lu Yuping." },
  "语言学院的学生": { title:"的 — possession/attribution", formula:"A + 的 + B", ru:"a student of the language institute" },
  "认识您，我也很高兴。": { title:"也 in a reply", formula:"..., 也 ...", ru:"Nice to meet you too." },
  "餐厅在哪儿？在二层。": { title:"在 — location", formula:"...在哪儿？ / 在 + place", ru:"Where is the cafeteria? On the second floor." },
  "王小云在吗？她不在。": { title:"在 as “be present”", formula:"A 在吗？ A 不在。", ru:"Is Wang Xiaoyun here? She is not here." },
  "我们在这儿。": { title:"这儿 / 哪儿", formula:"这儿 — here, 哪儿 — where", ru:"We are here." },
  "对不起，我来晚了。": { title:"了 — change of state", formula:"Verb + 了", ru:"Sorry, I'm late." },
  "太好了！": { title:"太…了 — exclamation", formula:"太 + adjective + 了", ru:"Great!" },
  "什么时候去？": { title:"什么时候 — “when”", formula:"什么时候 + verb？", ru:"When are we going?" },
  "明天您有时间吗？": { title:"有 + time", formula:"...有时间吗？", ru:"Do you have time tomorrow?" },
  "我们去游泳，好吗？": { title:"…,好吗？ — invitation", formula:"..., 好吗？", ru:"Let's go swimming, okay?" },
  "请再说一遍。": { title:"请 + verb + 一遍", formula:"请再说一遍", ru:"Please say it again." },
  "恐怕不行。": { title:"恐怕 — “I'm afraid that”", formula:"恐怕 + ...", ru:"I'm afraid not." },
  "他是不是我们学院的老师？": { title:"是不是 — alternative question", formula:"A 是不是 B？", ru:"Is he a teacher of our institute or not?" },
  "我们认识一下。": { title:"认识一下 — let's get acquainted", formula:"...认识一下", ru:"Let's get acquainted." },
  "你学习什么专业？": { title:"学习什么专业？", formula:"学习什么专业？", ru:"What major do you study?" },
  "你们家有几口人？": { title:"几口人 — how many people in the family", formula:"...有几口人？", ru:"How many people are in your family?" },
  "我们家有四口人。我们家没有小狗。": { title:"有 / 没有", formula:"有 + ... / 没有 + ...", ru:"There are four people in our family. We don't have a dog." },
  "语言学院大不大？": { title:"大不大？ — alternative question with adjective", formula:"A 大不大？", ru:"Is the Language Institute big or not?" },
  "语言学院有多少个系？": { title:"多少 + measure word", formula:"有多少个…？", ru:"How many departments does the Language Institute have?" }
};

/* ============================================================
   EN_RADICALS
   ============================================================ */
const EN_RADICALS = {
  "亻": { name:"person", ex: { "你":"you", "他":"he", "们":"plural suffix" } },
  "女": { name:"woman", ex: { "她":"she", "好":"good", "妈妈":"mom", "奶奶":"grandma (paternal)" } },
  "口": { name:"mouth", ex: { "吗":"particle", "呢":"particle", "咖啡":"coffee", "叫":"to be called" } },
  "讠": { name:"speech, words", ex: { "请":"please", "说":"speak", "谢谢":"thank you", "请问":"excuse me / may I ask" } },
  "宀": { name:"roof", ex: { "宿舍":"dormitory", "名字":"name" } },
  "日": { name:"sun, day", ex: { "昨天":"yesterday", "时候":"time" } },
  "月": { name:"moon, month", ex: { "有":"to have", "朋友":"friend" } },
  "木": { name:"tree", ex: { "林娜":"Lin Na (name)" } },
  "氵": { name:"water", ex: { "游泳":"swim", "汉语":"Chinese language" } },
  "心/忄": { name:"heart", ex: { "忙":"busy", "您":"you (polite)" } },
  "门": { name:"door, gate", ex: { "问":"ask", "间":"interval / room" } },
  "扌": { name:"hand", ex: { "打":"play / hit" } },
  "土": { name:"earth", ex: { "坐":"sit", "在":"be at" } },
  "人/𠆢": { name:"person (top)", ex: { "今天":"today", "舍":"dorm (in 宿舍)" } }
};
