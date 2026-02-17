export const mockRecipes = [
    {
        id: 1,
        title: 'トマトと卵の炒め物',
        image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=400',
        ingredients: ['トマト', '卵'],
        servings: '2人分',
        materials: [
            { name: 'トマト', amount: '1個' },
            { name: '卵', amount: '2個' },
            { name: 'サラダ油', amount: '大さじ1' },
            { name: '塩こしょう', amount: '少々' }
        ],
        description: 'シンプルで美味しい、中華風の炒め物です。',
        time: '10分',
        steps: [
            'トマトはくし形に切り、卵は溶いておく。',
            'フライパンに油を熱し、卵を流し入れて強火で30秒ほど炒め、半熟状になったら一度取り出す。',
            '同じフライパンでトマトを中火で2分ほどさっと炒める。',
            '卵を戻し入れ、塩こしょうで味を調えたらサッと混ぜて完成。'
        ]
    },
    {
        id: 2,
        title: 'オムライス',
        image: 'https://images.unsplash.com/photo-1588698941743-dd50e487aee7?auto=format&fit=crop&q=80&w=400',
        ingredients: ['卵', '鶏肉', '玉ねぎ', 'ご飯', 'ケチャップ'],
        servings: '1人分',
        materials: [
            { name: 'ご飯', amount: '150g' },
            { name: '卵', amount: '2個' },
            { name: '鶏肉', amount: '30g' },
            { name: '玉ねぎ', amount: '1/4個' },
            { name: 'ケチャップ', amount: '大さじ3' }
        ],
        description: '子供から大人まで大好き！定番オムライス。',
        time: '20分',
        steps: [
            '玉ねぎと鶏肉を小さく切る。',
            'フライパンで具材を中火で3分炒め、ご飯を加えてさらに2分炒め、ケチャップで味付けしチキンライスを作る。',
            '別のフライパンで卵を焼き、半熟の状態（中火で1分程度）で作る。',
            '卵でチキンライスを包み、仕上げにケチャップをかける。'
        ]
    },
    {
        id: 3,
        title: 'ミネストローネ',
        image: 'https://images.unsplash.com/photo-1547592166-23acbe3a624b?auto=format&fit=crop&q=80&w=400',
        ingredients: ['トマト', '玉ねぎ', '人参', 'ベーコン'],
        servings: '2人分',
        materials: [
            { name: 'トマト', amount: '1個' },
            { name: '玉ねぎ', amount: '1/2個' },
            { name: '人参', amount: '1/2本' },
            { name: 'ベーコン', amount: '2枚' },
            { name: '水', amount: '300ml' },
            { name: 'コンソメキューブ', amount: '1個' }
        ],
        description: '野菜たっぷりの温かいスープ。',
        time: '30分',
        steps: [
            '野菜とベーコンを1cm角に切る。',
            '鍋で具材を中火で5分ほど、しんなりするまで炒める。',
            '水とトマト缶（または刻んだトマト）、コンソメを入れて、沸騰したら弱火で15分煮込む。',
            '野菜が柔らかくなったら塩こしょうで味を調える。'
        ]
    },
    {
        id: 4,
        title: '親子丼',
        image: 'https://images.unsplash.com/photo-1565152345579-2c700466ba6f?auto=format&fit=crop&q=80&w=400',
        ingredients: ['鶏肉', '卵', '玉ねぎ', 'ご飯', '醤油', 'みりん'],
        servings: '1人分',
        materials: [
            { name: 'ご飯', amount: '1丼分' },
            { name: '鶏もも肉', amount: '80g' },
            { name: '卵', amount: '2個' },
            { name: '玉ねぎ', amount: '1/4個' },
            { name: 'だし汁', amount: '50ml' },
            { name: '醤油', amount: '大さじ1.5' },
            { name: 'みりん', amount: '大さじ1' }
        ],
        description: 'とろとろ卵がたまらない、日本の家庭の味。',
        time: '15分',
        steps: [
            '鶏肉は一口大、玉ねぎは薄切りにする。',
            '鍋にだし汁、醤油、みりん、砂糖を入れて中火で煮立たせる。',
            '鶏肉と玉ねぎを入れて、弱火で5分ほど煮る。',
            '具材に火が通ったら、溶き卵を回し入れ、蓋をして弱火で1分蒸らす。'
        ]
    },
    {
        id: 5,
        title: '肉じゃが',
        image: 'https://images.unsplash.com/photo-1627885024765-4d2c8846c243?auto=format&fit=crop&q=80&w=400',
        ingredients: ['じゃがいも', '人参', '玉ねぎ', '牛肉', '醤油'],
        servings: '2人分',
        materials: [
            { name: 'じゃがいも', amount: '2個' },
            { name: '人参', amount: '1/2本' },
            { name: '玉ねぎ', amount: '1個' },
            { name: '牛薄切り肉', amount: '100g' },
            { name: 'しらたき', amount: '1/2袋' },
            { name: '醤油', amount: '大さじ3' },
            { name: '砂糖', amount: '大さじ2' },
            { name: '酒', amount: '大さじ2' }
        ],
        description: 'ほっとする味、定番の肉じゃが。',
        time: '30分',
        steps: [
            '野菜と肉を食べやすい大きさに切る。じゃがいもは水にさらす。',
            '鍋で肉、野菜の順に中火で3分ほど炒める。',
            '水を加え、沸騰したらアクを取り、5分ほど煮る。',
            '調味料（砂糖、酒、醤油、みりん）を加え、落とし蓋をして弱火で15分〜20分じっくり煮込む。'
        ]
    },
    {
        id: 6,
        title: 'カレーライス',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=400',
        ingredients: ['じゃがいも', '人参', '玉ねぎ', '鶏肉', 'カレールー'],
        servings: '4人分',
        materials: [
            { name: '鶏肉', amount: '300g' },
            { name: 'じゃがいも', amount: '3個' },
            { name: '人参', amount: '1本' },
            { name: '玉ねぎ', amount: '2個' },
            { name: 'カレールー', amount: '1/2箱' },
            { name: '水', amount: '800ml' }
        ],
        description: 'みんな大好きカレーライス！',
        time: '45分',
        steps: [
            '野菜と肉を一口大に切る。',
            '鍋で肉と野菜を中火で5分ほど、玉ねぎが透き通るまでよく炒める。',
            '水を加え、沸騰したらアクを取り、具材が柔らかくなるまで中火で15分煮込む。',
            '火を止めてカレールーを溶かし、弱火でさらに10分、とろみがつくまで煮込む。'
        ]
    },
    {
        id: 7,
        title: '豚肉とキャベツの味噌炒め',
        image: 'https://images.unsplash.com/photo-1548592965-ce95450e181e?auto=format&fit=crop&q=80&w=400',
        ingredients: ['豚肉', 'キャベツ', '味噌', '長ネギ'],
        servings: '2人分',
        materials: [
            { name: '豚こま切れ肉', amount: '200g' },
            { name: 'キャベツ', amount: '1/4個' },
            { name: '長ネギ', amount: '1/2本' },
            { name: '味噌', amount: '大さじ2' },
            { name: '砂糖', amount: '大さじ1' },
            { name: '酒', amount: '大さじ1' }
        ],
        description: 'ご飯が進む！甘辛い味噌味がたまらない一品。',
        time: '15分',
        steps: [
            'キャベツはざく切り、長ネギは斜め薄切り、豚肉は一口大に切る。',
            'フライパンにごま油を熱し、豚肉を中火で炒める。',
            '肉の色が変わったら野菜を加え、しんなりするまで炒め合わせる。',
            '合わせ調味料（味噌、砂糖、酒）を回し入れ、全体に絡める。'
        ]
    },
    {
        id: 8,
        title: 'ポテトサラダ',
        image: 'https://images.unsplash.com/photo-1616450682226-c28f09d84650?auto=format&fit=crop&q=80&w=400',
        ingredients: ['じゃがいも', 'きゅうり', '人参', 'ハム', 'マヨネーズ'],
        servings: '2〜3人分',
        materials: [
            { name: 'じゃがいも', amount: '2個' },
            { name: 'きゅうり', amount: '1/2本' },
            { name: '人参', amount: '1/4本' },
            { name: 'ハム', amount: '2枚' },
            { name: 'マヨネーズ', amount: '大さじ3' },
            { name: '塩こしょう', amount: '少々' }
        ],
        description: '家庭料理の定番。ホクホクじゃがいもが美味しい。',
        time: '20分',
        steps: [
            'じゃがいもは皮をむいて一口大に切り、柔らかくなるまで茹でて潰す。',
            'きゅうりは輪切りにして塩もみし、水気を絞る。人参はいちょう切りにして茹でる。',
            'ハムは短冊切りにする。',
            '全ての具材をボウルに入れ、マヨネーズと塩こしょうで和える。'
        ]
    },
    {
        id: 9,
        title: '麻婆豆腐',
        image: 'https://images.unsplash.com/photo-1541544741757-0a2569c73e13?auto=format&fit=crop&q=80&w=400',
        ingredients: ['豆腐', 'ひき肉', '長ネギ', '豆板醤'],
        servings: '2人分',
        materials: [
            { name: '木綿豆腐', amount: '1丁' },
            { name: '豚ひき肉', amount: '150g' },
            { name: '長ネギ', amount: '10cm' },
            { name: '豆板醤', amount: '小さじ1' },
            { name: '醤油', amount: '大さじ1' },
            { name: '鶏ガラスープ', amount: '150ml' }
        ],
        description: 'ピリ辛でご飯が進む中華の定番。',
        time: '20分',
        steps: [
            '豆腐はさいの目切り、長ネギはみじん切りにする。',
            'フライパンにごま油を熱し、ひき肉と豆板醤を炒める。',
            '鶏ガラスープと調味料を加え、煮立ったら豆腐を入れる。',
            '数分煮込んだら、水溶き片栗粉でとろみをつける。'
        ]
    },
    {
        id: 10,
        title: '豚肉の生姜焼き',
        image: 'https://images.unsplash.com/photo-1606788075765-eee2155e81f1?auto=format&fit=crop&q=80&w=400',
        ingredients: ['豚肉', '玉ねぎ', '生姜', 'キャベツ'],
        servings: '2人分',
        materials: [
            { name: '豚ロース肉', amount: '200g' },
            { name: '玉ねぎ', amount: '1/2個' },
            { name: '生姜', amount: '1かけ' },
            { name: '醤油', amount: '大さじ2' },
            { name: 'みりん', amount: '大さじ2' },
            { name: 'キャベツ（千切り）', amount: '適量' }
        ],
        description: '生姜の香りが食欲をそそる一品。',
        time: '15分',
        steps: [
            '豚肉は筋切りする。玉ねぎはくし形切り、生姜はすりおろす。',
            '調味料（醤油、みりん、生姜）を混ぜておく。',
            'フライパンで豚肉と玉ねぎを焼く。',
            '火が通ったらタレを加え、少し煮詰めながら絡める。'
        ]
    },
    {
        id: 11,
        title: 'トースト',
        image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=400',
        ingredients: ['食パン', 'バター', '卵', 'ベーコン'],
        servings: '1人分',
        materials: [
            { name: '食パン', amount: '1枚' },
            { name: 'バター', amount: '10g' },
            { name: '卵', amount: '1個' },
            { name: 'ベーコン', amount: '2枚' }
        ],
        description: '忙しい朝にぴったり。カリッと焼いたトースト。',
        time: '5分',
        steps: [
            '食パンをトースターで好みの焼き色になるまで焼く。',
            '焼きたてのパンにバターを塗る。',
            'フライパンで目玉焼きとベーコンを焼く。',
            'お皿に盛り付けて完成。'
        ]
    },
    {
        id: 12,
        title: '野菜炒め',
        image: 'https://images.unsplash.com/photo-1527513636652-f94c037b5610?auto=format&fit=crop&q=80&w=400',
        ingredients: ['キャベツ', '人参', '玉ねぎ', 'もやし', 'ピーマン', '豚肉'],
        servings: '2人分',
        materials: [
            { name: '豚肉', amount: '150g' },
            { name: 'キャベツ', amount: '3枚' },
            { name: '人参', amount: '1/3本' },
            { name: '玉ねぎ', amount: '1/2個' },
            { name: 'もやし', amount: '1/2袋' },
            { name: 'ピーマン', amount: '2個' },
            { name: '醤油', amount: '大さじ1' },
            { name: '塩こしょう', amount: '少々' }
        ],
        description: '冷蔵庫の残り野菜で！栄養満点の炒め物。',
        time: '15分',
        steps: [
            '野菜と肉を食べやすい大きさに切る。',
            'フライパンに油を熱し、肉を炒める。',
            '硬い野菜（人参、玉ねぎ）から順に入れて炒める。',
            '最後にもやしとピーマンを入れ、強火でサッと炒め合わせ、味付けする。'
        ]
    },
    {
        id: 13,
        title: '鮭のムニエル',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?auto=format&fit=crop&q=80&w=400',
        ingredients: ['鮭', '小麦粉', 'バター', 'ブロッコリー'],
        servings: '2人分',
        materials: [
            { name: '生鮭', amount: '2切れ' },
            { name: '小麦粉', amount: '適量' },
            { name: 'バター', amount: '20g' },
            { name: '塩こしょう', amount: '少々' },
            { name: 'ブロッコリー（付け合わせ）', amount: '適量' }
        ],
        description: 'バターの香りが食欲をそそる洋風魚料理。',
        time: '15分',
        steps: [
            '鮭に塩こしょうを振り、小麦粉を薄くまぶす。',
            'フライパンにバター半量を熱し、鮭を皮目から焼く。',
            '両面に焼き色がついたら残りのバターを加え、スプーンでかけながら焼く。',
            '茹でたブロッコリーと一緒に盛り付ける。'
        ]
    },
    {
        id: 14,
        title: 'ほうれん草の胡麻和え',
        image: 'https://images.unsplash.com/photo-1627885025732-fc20366ebf7b?auto=format&fit=crop&q=80&w=400',
        ingredients: ['ほうれん草', '醤油', '砂糖'],
        servings: '2人分',
        materials: [
            { name: 'ほうれん草', amount: '1束' },
            { name: 'すりごま', amount: '大さじ2' },
            { name: '醤油', amount: '大さじ1' },
            { name: '砂糖', amount: '大さじ1/2' }
        ],
        description: 'あと一品欲しい時に。定番の副菜。',
        time: '10分',
        steps: [
            'ほうれん草をたっぷりのお湯で1分ほど茹で、冷水に取る。',
            '水気をしっかり絞り、3〜4cmの長さに切る。',
            'ボウルで調味料とごまを混ぜ、ほうれん草を加えて和える。'
        ]
    },
    {
        id: 15,
        title: 'ナポリタン',
        image: 'https://images.unsplash.com/photo-1550503023-e186407ae86d?auto=format&fit=crop&q=80&w=400',
        ingredients: ['パスタ', '玉ねぎ', 'ピーマン', 'ベーコン', 'ケチャップ'],
        servings: '1人分',
        materials: [
            { name: 'パスタ', amount: '100g' },
            { name: '玉ねぎ', amount: '1/4個' },
            { name: 'ピーマン', amount: '1個' },
            { name: 'ベーコン', amount: '2枚' },
            { name: 'ケチャップ', amount: '大さじ4' },
            { name: '牛乳', amount: '大さじ1' }
        ],
        description: '懐かしい喫茶店の味。',
        time: '15分',
        steps: [
            'パスタを表示時間通りに茹でる。',
            '玉ねぎ、ピーマン、ベーコンを薄切りにする。',
            'フライパンで具材を炒め、ケチャップを加えて少し煮詰める（酸味を飛ばす）。',
            '茹で汁少々と牛乳、パスタを加え、よく絡める。'
        ]
    },
    {
        id: 16,
        title: 'サバの味噌煮',
        image: 'https://images.unsplash.com/photo-1547820061-07ee4b721869?auto=format&fit=crop&q=80&w=400',
        ingredients: ['サバ', '生姜', '長ネギ', '味噌'],
        servings: '2人分',
        materials: [
            { name: 'サバ切り身', amount: '2切れ' },
            { name: '生姜', amount: '1かけ' },
            { name: '長ネギ', amount: '10cm' },
            { name: '水', amount: '150ml' },
            { name: '酒', amount: '50ml' },
            { name: '砂糖', amount: '大さじ2' },
            { name: '味噌', amount: '大さじ2' }
        ],
        description: 'ご飯に合う魚料理の王様。',
        time: '20分',
        steps: [
            'サバの皮目に切り込みを入れる。生姜は薄切りにする。',
            '鍋に水、酒、砂糖、生姜を入れて煮立たせる。',
            'サバを皮を上にして入れ、落とし蓋をして弱火で10分煮る。',
            '煮汁で溶いた味噌を加え、さらに5分ほど煮詰める。ねぎを添える。'
        ]
    },
    {
        id: 17,
        title: '焼きうどん',
        image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80&w=400',
        ingredients: ['うどん', '豚肉', 'キャベツ', '人参', '醤油', 'かつお節'],
        servings: '1人分',
        materials: [
            { name: 'うどん玉', amount: '1玉' },
            { name: '豚肉', amount: '50g' },
            { name: 'キャベツ', amount: '1枚' },
            { name: '人参', amount: '少々' },
            { name: '醤油', amount: '大さじ1' },
            { name: 'かつお節', amount: '適量' }
        ],
        description: '香ばしい醤油の香りがたまらない。',
        time: '10分',
        steps: [
            'うどんはレンジで温めてほぐしておく。具材は食べやすく切る。',
            'フライパンで肉と野菜を炒める。',
            'うどんを加えて炒め合わせ、鍋肌から醤油を回し入れる。',
            '皿に盛り、かつお節をかける。'
        ]
    },
    {
        id: 18,
        title: '豚キムチ',
        image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&q=80&w=400',
        ingredients: ['豚肉', 'キムチ', 'もやし', 'ニラ', 'ごま油'],
        servings: '2人分',
        materials: [
            { name: '豚肉', amount: '150g' },
            { name: 'キムチ', amount: '150g' },
            { name: 'もやし', amount: '1/2袋' },
            { name: 'ごま油', amount: '大さじ1' },
            { name: '醤油', amount: '小さじ1' }
        ],
        description: 'スタミナ満点！ご飯もお酒も進む。',
        time: '10分',
        steps: [
            '豚肉は一口大に切る。',
            'フライパンにごま油を熱し、豚肉を炒める。',
            '肉の色が変わったらキムチを加えて炒める。',
            'もやしを加えてサッと炒め合わせ、最後に醤油で香り付けする。'
        ]
    },
    {
        id: 19,
        title: '大根とツナの煮物',
        image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&q=80&w=400',
        ingredients: ['大根', 'ツナ缶', '醤油', 'みりん'],
        servings: '2人分',
        materials: [
            { name: '大根', amount: '1/3本' },
            { name: 'ツナ缶', amount: '1缶' },
            { name: '水', amount: '200ml' },
            { name: '醤油', amount: '大さじ2' },
            { name: 'みりん', amount: '大さじ2' },
            { name: '砂糖', amount: '大さじ1' }
        ],
        description: 'ツナの旨味が大根に染み込んだ優しい味。',
        time: '25分',
        steps: [
            '大根は1.5cm厚さのいちょう切りにする。',
            '鍋に大根と水を入れて中火にかける。',
            '煮立ったらツナ（汁ごと）と調味料を全て入れる。',
            '落とし蓋をして、大根が柔らかくなるまで15分ほど煮る。'
        ]
    },
    {
        id: 20,
        title: 'ナスとピーマンの味噌炒め',
        image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&q=80&w=400',
        ingredients: ['ナス', 'ピーマン', '味噌', '豚肉'],
        servings: '2人分',
        materials: [
            { name: 'ナス', amount: '2本' },
            { name: 'ピーマン', amount: '3個' },
            { name: '豚ひき肉', amount: '100g' },
            { name: '味噌', amount: '大さじ2' },
            { name: '砂糖', amount: '大さじ1' },
            { name: 'みりん', amount: '大さじ1' }
        ],
        description: '甘味噌がナスとピーマンに絡んで絶品。',
        time: '15分',
        steps: [
            'ナスとピーマンは乱切りにする。',
            'フライパンでひき肉を炒め、色が変わったらナスを入れてよく炒める。',
            'ピーマンを加え、しんなりしたら合わせ調味料を加えて絡める。'
        ]
    },
    {
        id: 21,
        title: 'チーズタッカルビ風',
        image: 'https://images.unsplash.com/photo-1548074697-b2dc4d9eede3?auto=format&fit=crop&q=80&w=400',
        ingredients: ['鶏肉', 'キャベツ', '玉ねぎ', 'チーズ', 'キムチ'],
        servings: '2人分',
        materials: [
            { name: '鶏もも肉', amount: '200g' },
            { name: 'キャベツ', amount: '1/4個' },
            { name: '玉ねぎ', amount: '1/2個' },
            { name: 'ピザ用チーズ', amount: 'たっぷり' },
            { name: 'キムチ', amount: '100g' },
            { name: 'コチュジャン', amount: '大さじ1' }
        ],
        description: 'とろーりチーズが最高！フライパンひとつで。',
        time: '20分',
        steps: [
            '具材は一口大に切る。',
            'フライパンで鶏肉、野菜、キムチを炒める。',
            '火が通ったら調味料で味付けし、中央を空けてチーズを入れる。',
            '蓋をしてチーズが溶けるまで蒸し焼きにする。'
        ]
    }
];
