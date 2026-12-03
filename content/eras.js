(function(root){
  'use strict';
  const C=root.LivesContent;
  C.eras=[
    {id:'han',name:{zh:'汉代',en:'Han era'},period:{zh:'约公元前2世纪—公元2世纪',en:'c. 2nd century BCE–2nd century CE'},mark:'汉',tag:{zh:'网络的形成',en:'Networks take shape'},question:{zh:'相隔遥远的人，如何交换商品？',en:'How could people far apart exchange goods?'},summary:{zh:'从中国与罗马世界之间的接力贸易，寻找中间商的作用。',en:'Investigate intermediaries between China and the Roman world.'},playable:true,sourceIds:['SRC-CORRIDOR'],teacherReviewStatus:'pending',locations:['luoyang','changan','dunhuang','kucha','kashgar','samarkand','antioch','rome']},
    {id:'tang',name:{zh:'唐代',en:'Tang era'},period:{zh:'约公元7—9世纪',en:'c. 7th–9th centuries CE'},mark:'唐',tag:{zh:'在相遇中改变',en:'Lives meet, ideas move'},question:{zh:'你的生活，如何与远方的人相连？',en:'How is your life connected to people far away?'},summary:{zh:'从粟特商人、音乐家、僧侣、工匠与居民的生活，发现不同的需要。',en:'Explore merchants, musicians, monks, artisans and residents with different needs.'},playable:true,sourceIds:['SRC-CORRIDOR','SRC-SOGDIAN'],teacherReviewStatus:'pending',locations:['constantinople','antioch','baghdad','bukhara','samarkand','kashgar','kucha','dunhuang','changan']},
    {id:'yuan',name:{zh:'元代',en:'Yuan era'},period:{zh:'约公元13—14世纪',en:'c. 13th–14th centuries CE'},mark:'元',tag:{zh:'陆地与海洋',en:'Across land and sea'},question:{zh:'港口怎样连接内陆与海洋？',en:'How did ports connect inland communities with the sea?'},summary:{zh:'从泉州的生产与港口联系出发，体验海陆交流的新视角。',en:'Explore the connections between production, ports and maritime exchange.'},playable:true,sourceIds:['SRC-QUANZHOU'],teacherReviewStatus:'pending',locations:['venice','constantinople','baghdad','samarkand','kashgar','dunhuang','quanzhou']}
  ];
  C.locations={
    luoyang:{zh:'洛阳',en:'Luoyang',x:1025,y:245},
    rome:{zh:'罗马',en:'Rome',x:100,y:240},venice:{zh:'威尼斯',en:'Venice',x:125,y:130},constantinople:{zh:'君士坦丁堡',en:'Constantinople',x:220,y:185},antioch:{zh:'安条克',en:'Antioch',x:285,y:265},baghdad:{zh:'巴格达',en:'Baghdad',x:355,y:325},bukhara:{zh:'布哈拉',en:'Bukhara',x:465,y:220},samarkand:{zh:'撒马尔罕',en:'Samarkand',x:540,y:265},kashgar:{zh:'喀什',en:'Kashgar',x:635,y:215},kucha:{zh:'龟兹',en:'Kucha',x:730,y:190},dunhuang:{zh:'敦煌',en:'Dunhuang',x:815,y:255},changan:{zh:'长安',en:'Chang’an',x:965,y:290},quanzhou:{zh:'泉州',en:'Quanzhou',x:1015,y:420}
  };
})(typeof window!=='undefined'?window:globalThis);
