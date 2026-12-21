/* ============================================================
   data_en.js — английские переводы для уроков 1–2,
   фраз, грамматики и ключей.
   Ключи подобраны так, чтобы не зависеть от порядка в data.js.
   ============================================================ */

const EN_LESSONS = {
  l1: {
    title: "Hello",
    desc: "Greetings, addressing by name, particles 吗 and 呢, words 很 and 也.",
    words: {
      "你": "you; you (polite)",
      "好": "good; well",
      "你好": "hello; hi",
      "陆雨平": "Lu Yuping (name)",
      "力波": "Libo (name)",
      "吗": "question particle",
      "我": "I; me",
      "很": "very",
      "呢": "question particle (and you? / what about?)",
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
      { type:"build", prompt:"Mom and dad are very busy.", expected:"爸爸妈妈很忙", tiles:["爸爸","妈妈","很","忙","都"] },
      { type:"build", prompt:"We don't drink coffee.", expected:"我们不喝咖啡", tiles:["我们","不","喝","咖啡","都"] },
      { type:"build", prompt:"He also wants coffee.", expected:"他也要咖啡", tiles:["他","也","要","咖啡","不"] },
      { type:"build", prompt:"They are both doing very well.", expected:"他们都很好", tiles:["他们","都","很","好","不"] }
    ]
  }
};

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
