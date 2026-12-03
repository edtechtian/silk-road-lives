/* All names, dialogue, personal decisions and numerical effects are fictional.
   Every insight is a source-linked teaching draft pending human review. */
(function(root){
  'use strict';
  const C=root.LivesContent;
  const t=(zh,en)=>({zh,en});
  const choice=(id,zh,en,rz,re,effects,flags=[],person=null,condition=null)=>({id,text:t(zh,en),result:t(rz,re),effects,flags,person,condition});
  C.events=[
    {id:'TANG-M01',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'people',title:t('家门口的世界','A world at your doorstep'),
      scenario:t('清晨，姨母在院中整理织物，表兄从市场带回消息：一队向东出发的商人正在寻找同伴。家人希望你出发前帮忙，但商队领队也想早点见你。你今天先做什么？','At dawn, your aunt sorts textiles in the courtyard. Your cousin brings news: merchants travelling east are looking for companions. Your family needs help before you leave, but the caravan leader would like to meet you early. What will you do first?'),
      beginner:t('家人需要帮助。商队也在等你。你先做什么？','Your family needs help. The caravan is waiting. What will you do first?'),
      perspective:t('你想照顾家人，也想找到可靠的同行者。','You want to support your family and find dependable companions.'),
      sentence:{zh:'我的生活和远方的人有联系。',pinyin:'Wǒ de shēnghuó hé yuǎnfāng de rén yǒu liánxì.',en:'My life is connected to people far away.',ja:'私の生活は遠くの人々とつながっています。'},
      choices:[
        choice('A','先帮姨母检查织物','Help inspect your aunt’s textiles','你了解了织物的质量，也听到了姨母对家庭分工的担忧。你晚些才见到领队。','You learn about textile quality and your aunt’s concerns about work at home. You meet the leader later.',{knowledge:8,connections:3,wellBeing:-3},['family'],'aunt'),
        choice('B','先向商队领队请教','Meet the caravan leader first','领队向你介绍同行者。你请表兄暂时代为帮忙，家人的工作也随之改变。','The leader introduces fellow travellers. Your cousin helps in your place, changing the family’s workload.',{connections:8,influence:3,wellBeing:-2},['caravan'],'leader'),
        choice('C','先留在家中共同安排','Make a plan with your family','你和家人重新安排工作，自己获得了休息，但今天收集到的市场消息较少。','You share the work and get some rest, but gather less market information today.',{wellBeing:8,knowledge:2,influence:-2},['family'],'cousin')
      ],
      insight:t('UNESCO 的扎拉夫尚—卡拉库姆廊道介绍，把公元5—8世纪列为粟特商人兴盛的时期。商人的贸易活动连接了不同地区。','UNESCO’s Zarafshan-Karakum description identifies the 5th–8th centuries CE as a flourishing period for Sogdian merchants, whose trade connected regions.'),
      inquiry:t('长途贸易为什么也需要留在家乡的人？','Why might long-distance trade depend on people who stay at home?'),fishboneCategories:['people','trade'],vocabularyIds:['merchant','connection','textile'],sourceIds:['SRC-SOGDIAN'],teacherReviewStatus:'pending',isFictionalScenario:true
    },
    {id:'TANG-M02',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'trade',title:t('行囊里装什么？','What belongs in your baggage?'),
      scenario:t('院子里的货物还没有打包。空间有限，你不能什么都带。织物需要保护，消息也可能有用，同行者还需要水和食物。你决定把准备时间主要用在哪里？','The goods in the courtyard still need packing. Space is limited. Textiles need protection; information may be useful; companions also need food and water. Where will you spend most of your preparation time?'),
      beginner:t('行囊很小。你准备货物、消息，还是生活用品？','Your baggage is small. Prepare goods, information or supplies?'),
      perspective:t('你带着家人的期待。货物准备与照顾同行者都占用时间。','You carry your family’s hopes. Preparing goods and caring for companions both take time.'),
      sentence:{zh:'我们需要货物，也需要水。',pinyin:'Wǒmen xūyào huòwù, yě xūyào shuǐ.',en:'We need goods, and we also need water.',ja:'私たちは品物も水も必要です。'},
      choices:[
        choice('A','仔细包装织物','Pack the textiles carefully','织物得到更好保护。你忙于打包，暂时少了解了一些路线消息。','Your textiles are better protected. Packing leaves less time to ask about the route.',{knowledge:5,influence:6,wellBeing:-4},['packed']),
        choice('B','询问市场与路线消息','Ask about markets and routes','你听到了不同商人的经验，却还需要核实这些消息。准备好的货物少了一些。','You hear different merchants’ experiences, but still need to check them. Fewer goods are prepared.',{knowledge:9,connections:4,influence:-3},['informed'],'guide'),
        choice('C','准备共用的生活用品','Prepare shared supplies','同伴能分担生活用品。货物空间减少，之后的交换计划也需要调整。','Companions can share supplies. Less space remains for goods, so exchange plans must change.',{wellBeing:9,connections:4,influence:-4},['supplies'],'leader')
      ],
      insight:t('长安—天山廊道资料列举了原料、食物和高价值商品的运输。丝绸之路的交换不只涉及丝绸。','The Chang’an–Tianshan description lists raw materials, foodstuffs and high-value goods. Exchanges along the Silk Roads involved more than silk.'),
      inquiry:t('谁的需要可能被你的准备计划忽略？','Whose needs might your preparation overlook?'),fishboneCategories:['trade','transport'],vocabularyIds:['goods','caravan','cooperate'],sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',isFictionalScenario:true
    },
    {id:'TANG-M03',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'trade',title:t('不必走完的路','A journey no one has to finish'),
      scenario:t('市场上，一位中间商拿来一段丝绸。他没有去过丝绸最初生产的地方，而是从另一位商人那里换来的。他希望与你交换织物。你发现，商品走过的路可能比任何一位商人都长。','At the market, an intermediary offers a piece of silk. He has never visited the place where it was made; he obtained it from another merchant. He would like to exchange it for your textiles. A product may travel farther than any one person.'),
      beginner:t('商人有丝绸，但他没去过产地。丝绸怎么来的？','A merchant has silk but has not visited its origin. How did it arrive?'),
      perspective:t('你想了解货物，也要决定是否依靠中间商。','You want to understand the goods and decide whether to rely on an intermediary.'),
      sentence:{zh:'一件商品可以经过很多人的手。',pinyin:'Yí jiàn shāngpǐn kěyǐ jīngguò hěn duō rén de shǒu.',en:'One object can pass through many people’s hands.',ja:'一つの品物が多くの人の手を渡ることがあります。'},
      followUps:[{condition:{flag:'packed'},text:t('之前仔细包装的织物让你更方便展示样品；这不保证交易一定成功。','Your earlier careful packing makes samples easier to show; it does not guarantee a trade.')},{condition:{flag:'informed'},text:t('之前收集的消息给了你更多问题，但这些消息仍需核实。','Your earlier information gives you more questions, but it still needs checking.')}],
      choices:[
        choice('A','请他讲讲商品的上一站','Ask about the object’s previous stop','你记录了中间商的说法，并把产地问题留待查证。你减少了今天交易的时间。','You record his account and leave the origin as a research question. Less time remains for exchange.',{knowledge:9,connections:3,influence:-3},['relay'],'intermediary'),
        choice('B','交换一小部分，建立联系','Exchange a small amount and build a contact','你建立了交换联系，但需要承担对货物了解不充分的风险。','You establish a contact while accepting uncertainty about the goods.',{connections:9,influence:6,wellBeing:-4},['partner'],'intermediary'),
        choice('C','暂不交换，先看本地市场','Keep your goods and observe the local market','你保留货物并观察需求，暂时没有和这位中间商建立合作。','You keep your goods and observe demand, without forming a partnership for now.',{wellBeing:5,knowledge:5,connections:-3},['local'])
      ],
      insight:t('UNESCO 指出，许多高价值商品经过长距离运输，很可能由一连串不同的商人接力运送。商品到达远方，不代表同一个人走过全程。','UNESCO notes that many high-value goods travelled great distances, probably through a string of different merchants. An object reaching a distant place does not mean one person travelled the entire way.'),
      inquiry:t('两位从未见面的商人，怎样仍然相互联系？','How could two merchants who never met still be connected?'),fishboneCategories:['trade','people'],vocabularyIds:['silk','intermediary','exchange'],sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',isFictionalScenario:true
    },
    {id:'TANG-M04',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'culture',title:t('语言之外的信任','More than a shared language'),
      scenario:t('另一位旅行者想询问你的织物用途。你们的共同语言不够熟练，对方似乎把你的意思理解错了。附近有一位翻译，但请他帮忙需要等待。你会怎样继续交流？','A traveller asks how your textiles are used. You share only a little of a language, and something seems misunderstood. An interpreter nearby can help, but you must wait. How will you continue?'),
      beginner:t('你们说不同的语言。你怎么解释？','You speak different languages. How will you explain?'),
      perspective:t('你熟悉货物，但不能替对方判断是否已经理解。','You know your goods, but cannot assume the other person has understood.'),
      sentence:{zh:'翻译帮助我们理解彼此。',pinyin:'Fānyì bāngzhù wǒmen lǐjiě bǐcǐ.',en:'An interpreter helps us understand one another.',ja:'通訳はお互いを理解する手助けをします。'},
      followUps:[{condition:{flag:'partner'},text:t('之前的中间商伙伴介绍了一位翻译，给你一个新的交流机会。','Your intermediary partner introduces an interpreter, opening another way to communicate.')}],
      choices:[
        choice('A','等翻译帮忙，确认双方的意思','Wait for the interpreter and check meaning','你们更清楚地理解彼此的要求，不过花了更多时间。翻译也付出了劳动。','You understand each other’s needs more clearly, but spend more time. Interpreting is work too.',{knowledge:8,connections:7,wellBeing:-4},['interpreted'],'interpreter'),
        choice('B','用样品和手势慢慢解释','Explain slowly with samples and gestures','你们尝试交流，也保留了不确定的问题。你决定不把不确定的理解写成事实。','You communicate in part and keep a list of uncertainties, choosing not to record guesses as facts.',{knowledge:5,wellBeing:4,connections:2},['uncertain'],'traveller'),
        choice('C','请之前的伙伴一起协助','Ask your earlier partner to assist','伙伴帮助你介绍情况，关系更紧密；你也更依赖这位伙伴的解释。','Your partner helps explain, strengthening the relationship while increasing your reliance on their account.',{connections:10,influence:4,knowledge:2},['interpreted'],'intermediary',{flag:'partner'})
      ],
      insight:t('丝绸之路不仅运送物品。长安—天山廊道资料也记录了知识、信仰、技术与文化实践的交流。这个具体的翻译对话是游戏虚构。','The Silk Roads carried more than objects. The corridor description also records exchanges of knowledge, beliefs, technology and cultural practices. This particular interpreting conversation is fictional.'),
      inquiry:t('听懂一种语言，是否就等于理解另一个人的需要？','Does understanding a language always mean understanding someone’s needs?'),fishboneCategories:['culture','people'],vocabularyIds:['language','interpreter','trust'],sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',isFictionalScenario:true
    },
    {id:'TANG-M05',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'geography',title:t('水源属于谁？','Water for whom?'),
      scenario:t('旅程进入一段虚构的绿洲地带。向导听说前方缺水，附近居民也需要水来生活和耕作。商队不能只考虑自己的行程。你建议同伴怎么办？','Your journey reaches an imagined oasis district. A guide hears that water ahead is scarce. Residents need water for daily life and farming too. The caravan must consider more than its own schedule. What will you suggest?'),
      beginner:t('水不多。居民和商队都需要水。怎么办？','Water is limited. Residents and travellers both need it. What can you do?'),
      perspective:t('商人看见运输问题，居民可能首先想到庄稼和家人。','A merchant may see a travel problem; a resident may think first of crops and family.'),
      sentence:{zh:'绿洲的水对大家都很重要。',pinyin:'Lǜzhōu de shuǐ duì dàjiā dōu hěn zhòngyào.',en:'Oasis water matters to everyone.',ja:'オアシスの水は誰にとっても大切です。'},
      followUps:[{condition:{flag:'supplies'},text:t('之前准备的共用生活用品让商队多了一些调整计划的空间。','Your earlier shared supplies give the caravan more room to adjust its plans.')}],
      choices:[
        choice('A','和居民商量共用水源','Discuss shared water with residents','你听到了农户的顾虑。商队减少用水并帮助搬运，出发时间推迟。','You hear a farmer’s concerns. The caravan uses less water and helps carry it, delaying departure.',{connections:9,knowledge:5,wellBeing:-4},['community'],'farmer'),
        choice('B','请向导调整路线','Ask the guide to adjust the route','你们避开这一处水源，但新路线需要更多体力和当地知识。','You avoid this water source, but another route requires more energy and local knowledge.',{knowledge:9,wellBeing:-7,influence:4},['reroute'],'guide'),
        choice('C','暂停旅程，减少消耗','Pause the journey to reduce demand','同行者获得休息，货物晚些才能到达。你选择暂时缩小自己的活动范围。','Companions rest, while the goods arrive later. You choose to limit your journey for now.',{wellBeing:9,influence:-5,knowledge:3},['pause'],'leader')
      ],
      insight:t('UNESCO 的廊道资料说明，沿线有沙漠、山地、河流和绿洲。水利系统支撑居民、旅人和农业；环境与人们的组织方式共同影响交流。','UNESCO describes deserts, mountains, rivers and oases along the routes. Water systems supported residents, travellers and farming; environments and human organisation both shaped exchange.'),
      inquiry:t('同一处绿洲，对居民和商队意味着什么？','What might the same oasis mean to residents and a caravan?'),fishboneCategories:['geography','transport','people'],vocabularyIds:['oasis','water','guide'],sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',isFictionalScenario:true
    },
    {id:'TANG-M06',era:'tang',characterId:'TANG-MERCHANT-01',location:'samarkand',category:'culture',title:t('留下一条新的联系','Leave a new connection'),
      scenario:t('这段压缩时间与距离的模拟旅程即将结束。你没有走遍欧亚大陆，但已经遇见了家人、商人、旅行者或居民。回望自己的选择，你希望把哪一条联系延续下去？','This journey, with time and distance compressed, is ending. You have not crossed Eurasia, but have met relatives, merchants, travellers or residents. Looking back at your choices, which connection would you like to continue?'),
      beginner:t('故事要结束了。你想继续哪一条联系？','The story is ending. Which connection will you keep?'),
      perspective:t('不同的后续安排会影响家人、伙伴与你自己的生活。','Different next steps will affect your family, partners and your own life.'),
      sentence:{zh:'交流可能改变我们的生活。',pinyin:'Jiāoliú kěnéng gǎibiàn wǒmen de shēnghuó.',en:'Exchange can change our lives.',ja:'交流は私たちの生活を変えることがあります。'},
      followUps:[{condition:{flag:'community'},text:t('你曾与居民商量水源。现在你会怎样向其他商队解释他们的需要？','You discussed water with residents. How would you explain their needs to other caravans?')},{condition:{flag:'pause'},text:t('你曾暂停旅程。留在当地，是否也能参与交流？','You paused your journey. Can someone who stays in one place still take part in exchange?')}],
      choices:[
        choice('A','继续一段向东的旅程','Continue for one more eastward leg','你准备与下一段路线上的伙伴合作。下一步仍需要新的知识，不是独自走完整条路。','You prepare to work with partners on the next leg. You still need new knowledge, rather than crossing the whole network alone.',{influence:8,connections:5,wellBeing:-6},['continue']),
        choice('B','留在本地经营交流联系','Stay and maintain local contacts','你留在当地，让货物或消息由其他人继续传递。你的生活仍然与远方相连。','You remain while others carry goods or messages onward. Your life stays connected to distant places.',{connections:8,wellBeing:5,influence:-3},['stay']),
        choice('C','带着问题回到家人身边','Return to your family with questions','你把经历和未解问题带回家。亲身旅行结束了，交流和研究仍可继续。','You bring experiences and unanswered questions home. Your own travel ends; exchange and inquiry can continue.',{knowledge:8,wellBeing:7,influence:-4},['return'],'aunt')
      ],
      insight:t('长安—天山廊道的遗存显示，交流涉及商品、思想、信仰和技术。物品的流通与思想的传播都值得研究，但不能仅凭一件商品推断一种思想已经传播。','The corridor’s remains show exchanges of goods, ideas, beliefs and technologies. Both deserve investigation, but an object’s movement alone does not prove that a particular idea travelled with it.'),
      inquiry:t('如果你没有远行，你的生活还会与丝绸之路相连吗？','If you did not travel far, could your life still be connected to the Silk Roads?'),fishboneCategories:['culture','people','trade'],vocabularyIds:['exchange','change','evidence'],sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',isFictionalScenario:true
    }
  ];
  C.people={aunt:t('整理织物的姨母','Your aunt, sorting textiles'),cousin:t('留在市场的表兄','Your cousin, staying at the market'),leader:t('商队领队','Caravan leader'),guide:t('熟悉当地的向导','Local guide'),intermediary:t('转手交换的中间商','Trading intermediary'),interpreter:t('协助理解的翻译','Interpreter'),traveller:t('另一位旅行者','Another traveller'),farmer:t('绿洲农户','Oasis farmer')};
})(typeof window!=='undefined'?window:globalThis);
