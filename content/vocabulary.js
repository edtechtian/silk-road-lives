(function(root){
  'use strict';
  const rows=[
    ['merchant','商人','shāngrén','merchant','商人（しょうにん）'],['connection','联系','liánxì','connection','つながり'],['textile','织物','zhīwù','textile','織物（おりもの）'],['goods','货物','huòwù','goods / cargo','貨物（かもつ）'],['caravan','商队','shāngduì','caravan','隊商（たいしょう）'],['cooperate','合作','hézuò','cooperate','協力（きょうりょく）'],['silk','丝绸','sīchóu','silk','絹（きぬ）'],['intermediary','中间商','zhōngjiānshāng','intermediary','仲介商（ちゅうかいしょう）'],['exchange','交流','jiāoliú','exchange / communication','交流（こうりゅう）'],['language','语言','yǔyán','language','言語（げんご）'],['interpreter','翻译','fānyì','interpreter / translate','通訳（つうやく）'],['trust','信任','xìnrèn','trust','信頼（しんらい）'],['oasis','绿洲','lǜzhōu','oasis','オアシス'],['water','水源','shuǐyuán','water source','水源（すいげん）'],['guide','向导','xiàngdǎo','guide','案内人（あんないにん）'],['change','变化','biànhuà','change','変化（へんか）'],['evidence','证据','zhèngjù','evidence','証拠（しょうこ）'],['kucha','龟兹','Qiūcí','Kucha','クチャ']
  ];
  root.LivesContent.vocabulary=rows.map(([id,zh,pinyin,en,ja])=>({id,zh,pinyin,en,ja}));
  [
    ['port','港口','gǎngkǒu','port','港（みなと）'],['ceramic','陶瓷','táocí','ceramics','陶磁器（とうじき）'],['artisan','工匠','gōngjiàng','artisan','職人（しょくにん）'],['music','音乐','yīnyuè','music','音楽（おんがく）'],['belief','信仰','xìnyǎng','belief / faith','信仰（しんこう）'],['envoy','使者','shǐzhě','envoy','使者（ししゃ）'],['resident','居民','jūmín','resident','住民（じゅうみん）'],['pepper','胡椒','hújiāo','pepper','胡椒（こしょう）'],['glass','玻璃','bōli','glass','ガラス'],['measure','度量衡','dùliànghéng','weights and measures','度量衡（どりょうこう）'],['perspective','观点','guāndiǎn','perspective / viewpoint','観点（かんてん）'],['source','来源','láiyuán','source','出典（しゅってん）']
  ].forEach(([id,zh,pinyin,en,ja])=>root.LivesContent.vocabulary.push({id,zh,pinyin,en,ja}));
})(typeof window!=='undefined'?window:globalThis);
