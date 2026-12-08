const MEITUAN_LINK = '分享给你美团外卖的「烤鸭半只撕好的」，点击链接可查看商品详情 http://dpurl.cn/sv64f72z';
const MEITUAN_MINI = '#小程序://美团/U9E0TDUG2sjoHVf';
const TAOBAO_LINK = '【淘宝】假一赔十 https://e.tb.cn/h.jts2BoREeAk9CFg?tk=wciU69WMNkW HU287 「新鲜鳐鱼翅膀老板鱼魔鬼鱼鲜活现杀冷冻鳐鱼大翅瑶鱼软骨翅鱼刺翅」';
const TAOBAO_TOKEN = '￥wciU69WMNkW￥';
const INVALID_LINK = '今天晚上想吃烤鸭';

const MEITUAN_RECORDS = [
  {id:'MT01',store:'京味烤鸭（万达店）',img:'assets/meituan-duck.jpg',threshold:60,save:15,sub:'烤鸭 · 熟食 · 美团外卖'},
  {id:'MT02',store:'老城面馆（中心街店）',img:'assets/meituan-noodle.jpg',threshold:35,save:8,sub:'面食 · 快餐 · 美团外卖'}
];
const TAOBAO_RECORDS = [
  {id:'TB01',name:'新鲜鳐鱼翅膀老板鱼魔鬼鱼鲜活现杀冷冻鳐鱼大翅',img:'assets/taobao-fish.jpg',price:'68.80',points:4900},
  {id:'TB02',name:'雅鹿双拼撞色新疆棉花被芯 春秋被加厚保暖冬被',img:'assets/product-duvet.jpg',price:'129.00'},
  {id:'TB03',name:'汇百利免撕印花抽绳家用厨房加厚背心式垃圾袋',img:'assets/product-bags.jpg',price:'19.90'}
];

const PAGE_DEFS = [
  {id:'P01',name:'首页搜索入口',desc:'标题下方的双生态公共搜索入口',states:[
    {id:'F-P01-01',name:'默认入口',desc:'搜索优先，后接 Banner 与金刚区'}]},
  {id:'P02',name:'搜索页',desc:'粘贴、三分类识别、最近搜索、教程入口与错误提示',states:[
    {id:'F-P02-01',name:'最近搜索缺省',desc:'暂无搜索记录'},
    {id:'F-P02-02',name:'美团内容已粘贴',desc:'支持分享链接与小程序口令'},
    {id:'F-P02-03',name:'淘宝内容已粘贴',desc:'支持淘宝分享文本与淘口令'},
    {id:'F-P02-04',name:'美团最近搜索',desc:'美团标签 + 原始搜索内容'},
    {id:'F-P02-05',name:'淘宝最近搜索',desc:'淘宝标签 + 原始搜索内容'},
    {id:'F-P02-06',name:'其他最近搜索',desc:'其他标签 + 原始搜索内容，并提示未识别'}]},
  {id:'P03A',name:'美团搜索结果',desc:'门店券结果及点击领取',states:[
    {id:'F-P03A-01',name:'美团加载中',desc:'识别门店与优惠券'},
    {id:'F-P03A-02',name:'美团结果',desc:'门店、门店图、满减券、点击领取'},
    {id:'F-P03A-03',name:'美团无结果',desc:'内容合法但未匹配门店券'}]},
  {id:'P03B',name:'淘宝搜索结果',desc:'商品结果及复制口令',states:[
    {id:'F-P03B-01',name:'淘宝加载中',desc:'识别商品与参考价'},
    {id:'F-P03B-02',name:'淘宝结果',desc:'商品、主图、参考价、预计积分、复制口令'},
    {id:'F-P03B-03',name:'口令已复制',desc:'按钮状态与成功 Toast'}]},
  {id:'P04',name:'教程与搜索记录',desc:'双平台教程、记录 Tab 与缺省态',states:[
    {id:'F-P04-01',name:'美团记录',desc:'美团 Tab 与门店券记录'},
    {id:'F-P04-02',name:'淘宝记录',desc:'淘宝 Tab 与商品记录'},
    {id:'F-P04-03',name:'美团记录缺省',desc:'美团 Tab 无记录'},
    {id:'F-P04-04',name:'淘宝记录缺省',desc:'淘宝 Tab 无记录'},
    {id:'F-P04-05',name:'双平台教程',desc:'美团/淘宝复制方式切换'}]},
  {id:'P05',name:'美团小程序',desc:'点击领取后的打开与返回',states:[
    {id:'F-P05-01',name:'正在打开',desc:'打开美团小程序加载反馈'},
    {id:'F-P05-02',name:'小程序已打开',desc:'模拟美团门店领券页'}]},
  {id:'P06',name:'跨平台返回说明',desc:'非产品页面，仅说明用户从外部平台返回',states:[
    {id:'F-P06-01',name:'从美团返回',desc:'用户完成美团操作后返回当前小程序'},
    {id:'F-P06-02',name:'从淘宝返回',desc:'用户在淘宝使用口令后返回当前小程序'}]}
];

const FLOWS = [
  {id:'J01',name:'进入搜索与教程',desc:'双生态公共入口',steps:[
    {title:'首页内嵌搜索入口',sub:'标题下方，Banner 与金刚区之前',page:'P01',frame:'F-P01-01'},
    {title:'进入搜索页',sub:'最近搜索缺省',page:'P02',frame:'F-P02-01'},
    {title:'点击详情',sub:'进入双平台教程',page:'P04',frame:'F-P04-05'}]},
  {id:'J02',name:'美团搜索与领取',desc:'识别美团内容并打开美团小程序',steps:[
    {title:'粘贴美团内容',sub:'分享链接或小程序口令',page:'P02',frame:'F-P02-02'},
    {title:'识别门店券',sub:'加载中',page:'P03A',frame:'F-P03A-01'},
    {title:'展示美团结果',sub:'门店、满减券、点击领取',page:'P03A',frame:'F-P03A-02'},
    {title:'点击领取',sub:'正在打开美团小程序',page:'P05',frame:'F-P05-01'},
    {title:'进入美团小程序',sub:'门店领券承接页',page:'P05',frame:'F-P05-02'},
    {title:'从美团返回',sub:'纯文字说明帧 · 非产品页面',page:'P06',frame:'F-P06-01'},
    {title:'返回搜索页',sub:'最近搜索出现美团记录',page:'P02',frame:'F-P02-04'}]},
  {id:'J03',name:'淘宝搜索与复制口令',desc:'识别淘宝内容并复制淘口令',steps:[
    {title:'粘贴淘宝内容',sub:'淘宝分享文本',page:'P02',frame:'F-P02-03'},
    {title:'识别淘宝商品',sub:'加载中',page:'P03B',frame:'F-P03B-01'},
    {title:'展示淘宝结果',sub:'商品、主图、参考价、预计积分',page:'P03B',frame:'F-P03B-02'},
    {title:'复制淘宝口令',sub:'成功提示打开淘宝',page:'P03B',frame:'F-P03B-03',toast:'copy'},
    {title:'从淘宝返回',sub:'纯文字说明帧 · 非产品页面',page:'P06',frame:'F-P06-02'},
    {title:'返回搜索页',sub:'最近搜索出现淘宝记录',page:'P02',frame:'F-P02-05'}]},
  {id:'J04',name:'搜索记录平台切换',desc:'从首页进入搜索详情并切换平台记录',steps:[
    {title:'首页搜索入口',sub:'从首页开始进入',page:'P01',frame:'F-P01-01'},
    {title:'进入搜索页',sub:'点击“详情”入口',page:'P02',frame:'F-P02-01'},
    {title:'查看美团记录',sub:'详情页默认美团 Tab',page:'P04',frame:'F-P04-01'},
    {title:'切换淘宝 Tab',sub:'商品卡片与复制口令',page:'P04',frame:'F-P04-02'}]},
  {id:'J05',name:'异常与缺省状态',desc:'识别失败、空记录与无匹配结果',steps:[
    {title:'搜索页缺省',sub:'无输入、无最近搜索',page:'P02',frame:'F-P02-01'},
    {title:'美团记录为空',sub:'美团 Tab 缺省',page:'P04',frame:'F-P04-03'},
    {title:'淘宝记录为空',sub:'淘宝 Tab 缺省',page:'P04',frame:'F-P04-04'},
    {title:'合法内容无结果',sub:'美团无匹配门店券',page:'P03A',frame:'F-P03A-03'},
    {title:'无法识别内容（其他）',sub:'写入其他最近搜索并提示',page:'P02',frame:'F-P02-06',invalid:true,toast:'invalid'}]}
];

const FIELD_DEFS = {
  P01:[
    {id:'FD-P01-01',area:'搜索区',name:'双生态搜索入口',display:'粘贴美团 / 淘宝分享内容',diff:'固定入口',action:'点击进入 P02 搜索页',status:'已确认'},
    {id:'FD-P01-02',area:'搜索区',name:'搜索按钮',display:'搜索',diff:'无',action:'随整行入口进入 P02 搜索页',status:'已确认'},
    {id:'FD-P01-03',area:'运营位',name:'Banner 占位',display:'灰色运营位，仅表示真实首页结构',diff:'占位示意',action:'不可操作',status:'已确认'}
  ],
  P02:[
    {id:'FD-P02-01',area:'顶部',name:'分享内容输入框',display:'粘贴美团、淘宝或其他内容',diff:'有内容 / 无内容',action:'修改待搜索内容',status:'已确认'},
    {id:'FD-P02-02',area:'顶部',name:'搜索按钮',display:'搜索',diff:'无',action:'识别分类并进入对应状态',status:'已确认'},
    {id:'FD-P02-03',area:'说明区',name:'详情入口',display:'详情',diff:'无',action:'进入 P04 教程与搜索记录',status:'已确认'},
    {id:'FD-P02-04',area:'列表',name:'最近搜索列表',display:'原始搜索内容',diff:'缺省 / 有记录',action:'按分类触发回填或搜索（待确认）',status:'已确认'},
    {id:'FD-P02-05',area:'列表卡片',name:'分类标签',display:'美团 / 淘宝 / 其他',diff:'随识别结果变化（其他为中性灰）',action:'不可操作：标识记录来源',status:'暂定'},
    {id:'FD-P02-06',area:'列表卡片',name:'搜索原文',display:'用户本次搜索内容',diff:'长文本单行省略',action:'点击行为待确认（暂按推荐方案）',status:'待确认'},
    {id:'O-P02-01',area:'Toast',name:'识别失败提示',display:'未识别到链接，请重新复制',diff:'仅其他分类出现',action:'不可操作：停留搜索页',status:'已确认'}
  ],
  P03A:[
    {id:'FD-P03A-01',area:'结果头',name:'美团平台标识',display:'美团',diff:'固定黄标',action:'不可操作',status:'已确认'},
    {id:'FD-P03A-02',area:'结果卡',name:'门店信息',display:'门店名称 + 门店图片',diff:'加载中 / 结果 / 无结果',action:'不可操作',status:'已确认'},
    {id:'FD-P03A-03',area:'优惠区',name:'优惠券',display:'满 X 元可用，省 N 元',diff:'随门店动态变化',action:'不可操作',status:'已确认'},
    {id:'FD-P03A-04',area:'底部按钮',name:'领取按钮',display:'点击领取',diff:'无',action:'打开 P05 美团小程序',status:'已确认'}
  ],
  P03B:[
    {id:'FD-P03B-01',area:'结果头',name:'淘宝平台标识',display:'淘宝',diff:'固定橙标',action:'不可操作',status:'已确认'},
    {id:'FD-P03B-02',area:'结果卡',name:'商品信息',display:'商品名称 + 商品主图',diff:'加载中 / 结果',action:'不可操作',status:'已确认'},
    {id:'FD-P03B-03',area:'价格区',name:'参考价',display:'参考价 ¥N',diff:'随商品变化',action:'不可操作',status:'已确认'},
    {id:'FD-P03B-04',area:'底部按钮',name:'复制按钮',display:'复制口令',diff:'未复制 / 口令已复制',action:'复制口令并弹出 Toast',status:'已确认'},
    {id:'FD-P03B-05',area:'积分区',name:'预计积分',display:'预计 4900 积分（仅淘宝展示）',diff:'随商品变化',action:'不可操作',status:'已确认'},
    {id:'O-P03B-01',area:'Toast',name:'复制成功提示',display:'口令已复制，请打开淘宝',diff:'复制后出现',action:'不可操作',status:'已确认'}
  ],
  P04:[
    {id:'FD-P04-01',area:'记录区',name:'平台 Tab',display:'美团 / 淘宝',diff:'当前平台高亮，展示对应记录数',action:'切换对应平台记录',status:'已确认'},
    {id:'FD-P04-02',area:'美团记录卡',name:'门店券记录',display:'门店、门店图、满 X 省 N',diff:'有记录 / 缺省',action:'点击领取打开美团小程序',status:'已确认'},
    {id:'FD-P04-03',area:'淘宝记录卡',name:'商品记录',display:'商品、单个参考价、复制口令',diff:'有记录 / 缺省',action:'复制淘宝口令',status:'已确认'},
    {id:'FD-P04-04',area:'记录区',name:'平台缺省态',display:'当前平台暂无搜索记录',diff:'美团 / 淘宝分别缺省',action:'不可操作',status:'已确认'},
    {id:'FD-P04-05',area:'教程区',name:'教程平台切换',display:'美团 / 淘宝',diff:'当前平台高亮',action:'切换复制教程步骤',status:'已确认'}
  ],
  P05:[
    {id:'FD-P05-01',area:'加载遮罩',name:'打开反馈',display:'正在打开美团小程序…',diff:'仅 F-P05-01 出现',action:'自动过渡到小程序页面',status:'已确认'},
    {id:'FD-P05-02',area:'承接页',name:'美团门店页',display:'门店与优惠券领取',diff:'门店券承接展示',action:'立即领取 / 左上角返回',status:'已确认'}
  ],
  P06:[
    {id:'TX-P06-01',area:'说明帧',name:'跨平台返回说明',display:'纯文字说明；不属于用户产品页面',diff:'从美团返回 / 从淘宝返回',action:'指示流程走向下一帧 P02',status:'流程说明'}
  ]
};

const PENDING_Q_LIST = [
  {id:'Q00',q:'“其他”的准确范围是什么？',plan:'先包含所有无法归类为美团或淘宝的搜索内容'},
  {id:'Q01',q:'点击“其他”最近搜索后做什么？',plan:'将原文回填输入框，不自动搜索'},
  {id:'Q02',q:'点击美团/淘宝最近搜索后是否自动再次搜索？',plan:'回填并自动搜索，保持当前原型行为'},
  {id:'Q03',q:'“清空最近搜索”是否同时清空教程内商品搜索记录？',plan:'两类记录相互独立，只清空当前区域'},
  {id:'Q04',q:'相同搜索内容重复出现时如何展示？',plan:'最近搜索去重并置顶；教程记录按业务结果去重'},
  {id:'Q05',q:'“其他”标签的视觉样式是什么？',plan:'使用中性灰色，不与美团黄、淘宝橙混淆'}
];

const NOTES = {
  P01:{
    status:'已确认',
    rules:[
      '首页采用积分首页真实结构：标题 → 搜索 → Banner → 金刚区 → 领外卖红包。',
      '搜索是美团与淘宝共用入口，也允许用户进入搜索页粘贴其他内容。',
      'Banner 为首页运营位，原型仅用灰色框表示。'
    ],
    actions:[
      {trigger:'点击首页搜索栏 / 搜索按钮',result:'进入 P02 搜索页并自动聚焦输入框。'}
    ],
    records:{
      rows:[
        {type:'入口交互',recent:'不写入',tutorial:'不写入'}
      ]
    },
    tip:'首页搜索为双生态公共入口，不区分美团或淘宝独立搜索框。'
  },
  P02:{
    status:'已确认',
    frameStatus:{'F-P02-06':'暂定'},
    rules:[
      '最近搜索分为美团、淘宝和其他三类。',
      '用户点击搜索后，原始搜索内容进入最近搜索。',
      '美团与淘宝识别成功后进入对应结果页。',
      '当前原型中，无法识别的其他内容停留在搜索页，并提示“未识别到链接，请重新复制”。',
      '其他内容只进入最近搜索，不进入教程内商品搜索记录。'
    ],
    actions:[
      {trigger:'点击「搜索」',result:'识别为美团/淘宝进入结果页；识别为其他则写入最近搜索并提示“未识别到链接，请重新复制”。'},
      {trigger:'点击「详情」',result:'进入 P04 教程与搜索记录（展示教程与美团/淘宝记录）。'},
      {trigger:'点击最近搜索卡片',result:'美团/淘宝回填并自动搜索；其他仅回填原文到输入框，不自动搜索（按推荐方案暂定）。'},
      {trigger:'点击「清空」',result:'仅清空 P02 最近搜索，不影响 P04 商品搜索记录。'}
    ],
    records:{
      headers:['当前分类','最近搜索','教程内搜索记录'],
      rows:[
        {type:'美团',recent:'写入',tutorial:'识别成功后写入美团 Tab'},
        {type:'淘宝',recent:'写入',tutorial:'识别成功后写入淘宝 Tab'},
        {type:'其他',recent:'写入',tutorial:'不写入'}
      ]
    },
    tip:'本轮新增“其他”最近搜索分类。请重点确认“其他”记录的视觉标签、点击行为与清空规则。',
    pending:PENDING_Q_LIST
  },
  P03A:{
    status:'已确认',
    rules:[
      '展示门店名称、门店图片和满减券。',
      '按钮固定为“点击领取”。',
      '识别成功后进入 P02 最近搜索与 P04 美团记录。'
    ],
    actions:[
      {trigger:'点击「点击领取」',result:'进入 P05 正在打开美团小程序状态，随后打开门店领券页。'},
      {trigger:'点击左上角返回',result:'回到 P02 搜索页并展示本次美团最近搜索记录。'}
    ],
    records:{
      headers:['当前分类','最近搜索','教程内搜索记录'],
      rows:[
        {type:'美团',recent:'已写入搜索原文',tutorial:'识别成功后按门店券结果去重写入美团 Tab'}
      ]
    },
    tip:'美团搜索结果仅展示门店与满减券，不展示“预计积分”或淘口令。'
  },
  P03B:{
    status:'已确认',
    rules:[
      '展示商品名称、主图、参考价和预计积分。',
      '预计积分示例为“预计 4900 积分”，仅淘宝结果展示。',
      '按钮固定为“复制口令”，不直接打开淘宝小程序。',
      '识别成功后进入 P02 最近搜索与 P04 淘宝记录。'
    ],
    actions:[
      {trigger:'点击「复制口令」',result:'复制淘口令，按钮变为“口令已复制”，并弹出“口令已复制，请打开淘宝”。'},
      {trigger:'点击左上角返回',result:'回到 P02 搜索页并展示本次淘宝最近搜索记录。'}
    ],
    records:{
      headers:['当前分类','最近搜索','教程内搜索记录'],
      rows:[
        {type:'淘宝',recent:'已写入搜索原文',tutorial:'识别成功后按商品结果去重写入淘宝 Tab'}
      ]
    },
    tip:'淘宝结果卡固定展示“预计积分”，复制成功仅在页面内提示用户前往淘宝。'
  },
  P04:{
    status:'已确认',
    rules:[
      '页面入口路径为“首页 → 搜索页 → 详情”。',
      '商品搜索记录只包含识别成功的美团和淘宝结果。',
      '美团与淘宝通过 Tab 分开展示。',
      '其他分类不进入本页，也不影响两个 Tab 的记录数量。',
      '美团记录提供“点击领取”，淘宝记录提供“复制口令”。',
      '淘宝记录卡只展示一次参考价。'
    ],
    actions:[
      {trigger:'切换美团 / 淘宝记录 Tab',result:'切换对应平台卡片列表或平台独立缺省态。'},
      {trigger:'点击「如何获取分享内容」',result:'展开或收起美团 / 淘宝复制教程，支持按平台切换步骤。'},
      {trigger:'点击「点击领取」/「复制口令」',result:'美团进入 P05 打开美团小程序；淘宝直接复制淘口令并提示。'}
    ],
    records:{
      headers:['记录分类','是否进入 P04','归属位置与统计'],
      rows:[
        {type:'美团',recent:'进入',tutorial:'写入美团 Tab 并计入美团数量'},
        {type:'淘宝',recent:'进入',tutorial:'写入淘宝 Tab 并计入淘宝数量'},
        {type:'其他',recent:'不进入',tutorial:'不创建 Tab、卡片或数量统计'}
      ],
      exclude:'「其他」仅属于 P02 最近搜索，不在 P04 创建 Tab、卡片或数量统计。'
    },
    tip:'请重点核对：搜索“其他”内容后进入 P04，美团/淘宝 Tab 计数与列表均不受影响。'
  },
  P05:{
    status:'已确认',
    rules:[
      '只有美团“点击领取”进入目标小程序。',
      '用户完成外部操作后返回当前小程序。',
      '返回 P02 后显示对应美团最近搜索记录。'
    ],
    actions:[
      {trigger:'点击「立即领取」',result:'在模拟美团门店页弹出领券成功提示。'},
      {trigger:'点击左上角返回',result:'从结果页发起时返回 P02 显示美团最近搜索；从 P04 记录发起时返回 P04 美团记录。'}
    ],
    records:{
      headers:['当前分类','最近搜索','教程内搜索记录'],
      rows:[
        {type:'美团',recent:'返回 P02 后保留展示',tutorial:'保留在 P04 美团 Tab'}
      ]
    },
    tip:'仅美团流程涉及小程序跳转；淘宝口令不经过此页面。'
  },
  P06:{
    status:'流程说明',
    rules:[
      'P06 是评审说明帧，不是用户产品页面。',
      '分为从美团返回、从淘宝返回两种状态。',
      '下一帧统一进入 P02 最近搜索状态。'
    ],
    actions:[
      {trigger:'切换到下一旅程步骤',result:'进入 P02 搜索页并展示对应平台的最近搜索记录。'}
    ],
    records:{
      headers:['返回来源','下一帧状态','最近搜索展示'],
      rows:[
        {type:'美团',recent:'P02 / F-P02-04',tutorial:'显示美团最近搜索'},
        {type:'淘宝',recent:'P02 / F-P02-05',tutorial:'显示淘宝最近搜索'}
      ]
    },
    tip:'该帧仅供流程评审串讲“跨平台返回”动作，开发无需实现页面 UI。'
  }
};

const state = {
  railMode:'flow',activeFlow:'J01',activeStep:0,
  activePage:'P01',activeFrame:'F-P01-01',route:'home',variant:'default',
  query:'',platform:null,recentSearches:[],recordTab:'mt',
  mtRecords:[...MEITUAN_RECORDS],tbRecords:[...TAOBAO_RECORDS],
  guideOpen:false,guidePlatform:'mt',copiedIds:new Set(),buyOrigin:'result',handoffPlatform:'mt'
};

const byPage = id => PAGE_DEFS.find(p => p.id === id);
const byFlow = id => FLOWS.find(f => f.id === id);
const escapeAttr = v => String(v || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const escapeHtml = v => String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

function nav(title,back=true){
  return `<div class="mini-nav"><div>${back?'<button class="back" data-action="back" aria-label="返回">‹</button>':''}</div><div class="mini-title">${title}</div><div class="capsule"><span class="dot">•••</span><i></i><span class="circle"></span></div></div>`;
}

function platformLabel(platform,mini=false){
  if(platform==='mt') return mini?'美':'美团';
  if(platform==='tb') return mini?'淘':'淘宝';
  return mini?'其':'其他';
}

function platformPill(platform,mini=false,extraAttr=''){
  const label = platformLabel(platform,mini);
  const attr = extraAttr ? ` ${extraAttr}` : '';
  return `<span class="platform-pill ${platform} ${mini?'mini':''}"${attr}>${label}</span>`;
}

function addRecentSearch(platform,text){
  const clean = String(text || '').trim();
  if(!clean) return;
  state.recentSearches = [{platform,text:clean}, ...state.recentSearches.filter(x => x.text !== clean)];
}

function upsertBusinessRecord(platform,record){
  if(platform==='mt'){
    state.mtRecords = [record, ...state.mtRecords.filter(x => x.id !== record.id)];
  }else if(platform==='tb'){
    state.tbRecords = [record, ...state.tbRecords.filter(x => x.id !== record.id)];
  }
}

function recentFrameFor(list){
  if(!list || !list.length) return 'F-P02-01';
  const top = list[0].platform;
  if(top==='mt') return 'F-P02-04';
  if(top==='tb') return 'F-P02-05';
  return 'F-P02-06';
}

function homeView(){
  const coupons = [
    ['10–18 元红包','抢大额红包','去下单'],['天天红包','每天都能领','领取'],
    ['叠加红包','可叠加使用','领取'],['甄选好店','优惠专享','领取'],
    ['最高 20 元红包','天天必领','领取'],['9.9 大额神券包','抵扣省更多','领取']
  ];
  return `<div class="mobile-page home-shell"><div class="home-top"><div class="home-hero-row"><h1 class="home-slogan">吃饭有趣，<span>饭后有效</span></h1><div class="home-capsule" aria-label="小程序菜单"><span class="dots">•••</span><i></i><span class="ring"></span></div></div></div><div class="scroll"><div class="home-search-slot"><button class="home-search" data-action="open-search" data-field-id="FD-P01-01"><span class="search-mark">⌕</span><span class="hint" data-field-id="FD-P01-02">粘贴美团 / 淘宝分享内容</span><span class="platform-pair">${platformPill('mt',true)}${platformPill('tb',true)}</span><span class="go">搜索</span></button></div><div class="home-banner" data-field-id="FD-P01-03"><strong>BANNER 运营位</strong><span>活动图片 / 文案占位</span></div><div class="home-quick-card" aria-label="首页快捷入口"><div class="quick-item"><span class="quick-icon">记</span><b>记账</b></div><div class="quick-item"><span class="quick-icon">签</span><b>签到</b></div><div class="quick-item"><span class="quick-icon">券</span><b>活动</b></div></div><div class="home-section-title"><h2>领外卖红包</h2><span class="home-hot">HOT</span></div><div class="home-coupon-grid">${coupons.map(c=>`<article class="home-coupon"><b>${c[0]}</b><span>${c[1]}</span><button tabindex="-1">${c[2]}</button><em></em></article>`).join('')}</div></div><div class="home-tabbar" aria-label="底部导航"><div class="home-tab"><i>积</i><span>积分商城</span></div><div class="home-tab on"><i>券</i><span>领神券</span></div><div class="home-tab"><i>我</i><span>我的</span></div></div></div>`;
}

function recentSearchesView(){
  if(!state.recentSearches.length){
    return `<div class="section"><div class="section-head"><h3>最近搜索</h3></div><div class="empty-box" data-field-id="FD-P02-04"><div class="icon">⌕</div><b>暂无搜索记录</b><p>粘贴美团、淘宝或其他内容<br>搜索记录会按分类保存在这里</p></div></div>`;
  }
  return `<div class="section"><div class="section-head"><h3>最近搜索</h3><button class="clear" data-action="clear-recent">清空</button></div><div class="raw-history" data-field-id="FD-P02-04">${state.recentSearches.map(x=>`<button class="raw-item" data-action="recent-search" data-platform="${x.platform}" data-link="${escapeAttr(x.text)}">${platformPill(x.platform,false,'data-field-id="FD-P02-05"')}<span class="raw-text" data-field-id="FD-P02-06">${escapeHtml(x.text)}</span></button>`).join('')}</div></div>`;
}

function searchView(){
  return `<div class="mobile-page">${nav('搜索')}<div class="search-wrap"><div class="search-row"><input id="linkInput" value="${escapeAttr(state.query)}" placeholder="粘贴美团、淘宝或其他内容" data-field-id="FD-P02-01"><button class="search-btn" data-action="search" data-field-id="FD-P02-02">搜索</button></div></div><div class="search-platform-hint">支持美团分享链接 / 小程序口令，以及淘宝分享文本 / 淘口令</div><div class="link-guide"><span>支持粘贴</span><span class="platform-pair">${platformPill('mt')}${platformPill('tb')}</span><span class="copy">分享内容搜优惠</span><button class="detail-link" data-action="open-tutorial" data-field-id="FD-P02-03">详情</button></div><div class="scroll">${recentSearchesView()}</div></div>`;
}

function skeletons(){
  return `<div class="result-list">${[1,2].map(()=>'<div class="skeleton"><div class="sk-img"></div><div class="sk-copy"><div class="sk-line"></div><div class="sk-line short"></div><div class="sk-line tiny"></div></div></div>').join('')}</div>`;
}

function meituanResultCard(record,compact=false){
  if(compact){
    return `<div class="platform-record" data-field-id="FD-P04-02"><img src="${record.img}" alt="${record.store}"><div class="platform-record-main"><div class="record-meta">${platformPill('mt')}<span class="record-detail">满${record.threshold}省${record.save}</span></div><div class="platform-record-title">${record.store}</div><div class="record-detail">满 ${record.threshold} 元可用 · 省 ${record.save} 元</div><button class="record-action mt" data-action="claim" data-record="${record.id}">点击领取</button></div></div>`;
  }
  return `<div class="business-card" data-field-id="FD-P03A-02"><div class="business-card-main"><img src="${record.img}" alt="${record.store}"><div class="business-info"><div class="result-platform" data-field-id="FD-P03A-01">${platformPill('mt')}<span>美团外卖门店券</span></div><div class="store-name">${record.store}</div><div class="store-sub">${record.sub}</div><div class="coupon-box" data-field-id="FD-P03A-03"><span class="coupon-rule">满 ${record.threshold} 元可用</span><span class="coupon-save">省 <b>${record.save}</b> 元</span></div></div></div><div class="card-action-row"><button class="platform-action mt" data-action="claim" data-record="${record.id}" data-field-id="FD-P03A-04">点击领取</button></div></div>`;
}

function taobaoResultCard(record,compact=false){
  const copied = state.copiedIds.has(record.id);
  if(compact){
    return `<div class="platform-record" data-field-id="FD-P04-03"><img src="${record.img}" alt="${record.name}"><div class="platform-record-main"><div class="record-meta">${platformPill('tb')}</div><div class="platform-record-title">${record.name}</div><div class="record-detail">参考价 ¥${record.price}</div><button class="record-action tb" data-action="copy-token" data-record="${record.id}">${copied?'已复制':'复制口令'}</button></div></div>`;
  }
  return `<div class="business-card" data-field-id="FD-P03B-02"><div class="business-card-main"><img src="${record.img}" alt="${record.name}"><div class="business-info"><div class="result-platform" data-field-id="FD-P03B-01">${platformPill('tb')}<span>淘宝商品</span></div><div class="goods-name">${record.name}</div><div class="reference-price" data-field-id="FD-P03B-03">参考价 <b>¥${record.price}</b></div><div class="estimated-points" data-field-id="FD-P03B-05">预计 <b>${record.points||4900} 积分</b></div></div></div><div class="card-action-row"><button class="platform-action tb ${copied?'copied':''}" data-action="copy-token" data-record="${record.id}" data-field-id="FD-P03B-04">${copied?'口令已复制':'复制口令'}</button></div></div>`;
}

function emptyResult(platform){
  const name = platform === 'mt' ? '门店优惠券' : '淘宝商品';
  return `<div class="result-copy"><h2>暂未找到匹配结果</h2><div class="reward-line" style="font-size:12px;color:#999">内容可以识别，但当前没有可用的${name}</div></div><div class="result-list"><div class="empty-box"><div class="icon">⌕</div><b>换一条分享内容试试</b><p>返回后重新复制对应平台的分享内容</p><button class="buy" style="margin-top:14px" data-action="result-back">返回搜索</button></div></div>`;
}

function resultView(platform){
  const isMt = platform === 'mt';
  let body = '';
  if(state.variant === 'loading'){
    body = `<div class="result-copy"><div class="result-platform">${platformPill(platform)}<span>${isMt?'正在识别门店与优惠券':'正在识别商品与参考价'}</span></div><h2>正在匹配${isMt?'美团门店券':'淘宝商品'}</h2></div>${skeletons()}`;
  }else if(state.variant === 'empty'){
    body = emptyResult(platform);
  }else{
    body = `<div class="result-copy"><div class="result-platform">${platformPill(platform)}<span>已识别分享内容</span></div><h2>为你找到以下${isMt?'门店优惠':'淘宝商品'}</h2></div>${isMt?meituanResultCard(MEITUAN_RECORDS[0]):taobaoResultCard(TAOBAO_RECORDS[0])}`;
  }
  return `<div class="mobile-page result-page">${nav('搜索结果')}<div class="search-wrap"><div class="search-row"><input value="${escapeAttr(state.query)}" readonly><button class="search-btn" data-action="search-again">搜索</button></div></div><div class="scroll">${body}</div></div>`;
}

function emptyRecords(platform){
  const name = platform === 'mt' ? '美团' : '淘宝';
  return `<div class="empty-box" data-field-id="FD-P04-04"><div class="icon">▤</div><b>暂无${name}搜索记录</b><p>搜索${name}分享内容后<br>识别成功的结果会保存在这里</p></div>`;
}

function recordsView(){
  const isMt = state.recordTab === 'mt';
  const list = isMt ? state.mtRecords : state.tbRecords;
  const cards = list.length ? list.map(x=>isMt?meituanResultCard(x,true):taobaoResultCard(x,true)).join('') : emptyRecords(state.recordTab);
  return `<div class="records"><h3>商品搜索记录</h3><div class="record-tabs" data-field-id="FD-P04-01"><button class="record-tab mt ${isMt?'on':''}" data-action="record-tab" data-platform="mt">美团 <span class="record-count">${state.mtRecords.length}</span></button><button class="record-tab tb ${!isMt?'on':''}" data-action="record-tab" data-platform="tb">淘宝 <span class="record-count">${state.tbRecords.length}</span></button></div>${cards}</div>`;
}

function guidePanel(){
  const mt = state.guidePlatform === 'mt';
  const steps = mt ? [
    ['在美团 APP 找到商品','进入商品详情或分享菜单。'],
    ['复制分享内容','支持 dpurl.cn 链接或 #小程序://美团 口令。'],
    ['回到小程序粘贴搜索','识别成功后点击领取，打开美团小程序。']
  ] : [
    ['在淘宝 APP 找到商品','点击分享并复制完整分享文本。'],
    ['保留淘宝链接与口令','分享内容通常包含 e.tb.cn 链接和 tk 口令。'],
    ['回到小程序粘贴搜索','识别成功后复制口令，再打开淘宝使用。']
  ];
  return `<div class="guide-panel"><div class="platform-guide-tabs" data-field-id="FD-P04-05"><button class="platform-guide-tab mt ${mt?'on':''}" data-action="guide-tab" data-platform="mt">美团复制方式</button><button class="platform-guide-tab tb ${!mt?'on':''}" data-action="guide-tab" data-platform="tb">淘宝复制方式</button></div>${steps.map((s,i)=>`<div class="guide-step"><i>${i+1}</i><div><b>${s[0]}</b><p>${s[1]}</p></div></div>`).join('')}</div>`;
}

function tutorialView(){
  return `<div class="mobile-page tutorial-page">${nav('复制内容找优惠')}<div class="scroll"><div class="tutorial-card"><div class="tutorial-brand"><span class="platform-pair">${platformPill('mt')}${platformPill('tb')}</span><b>双平台分享内容识别</b></div><h2>复制 APP 里的分享内容<br>搜索对应商品优惠</h2><button class="paste-search" data-action="paste-search" data-field-id="FD-P04-05">粘贴并搜索（${state.guidePlatform==='mt'?'美团':'淘宝'}示例）</button><div class="example">美团支持分享链接 / 小程序口令<br>淘宝支持分享文本 / e.tb.cn 链接 / 淘口令</div></div><button class="howto-toggle" data-action="toggle-guide">${state.guideOpen?'收起获取教程':'如何获取分享内容'} ${state.guideOpen?'⌃':'⌄'}</button>${state.guideOpen?guidePanel():''}${recordsView()}</div></div>`;
}

function meituanMiniView(){
  const opening = state.variant === 'opening';
  const r = MEITUAN_RECORDS[0];
  return `<div class="mobile-page mini-page"><div class="mini-program-nav"><button class="back" data-action="mini-back">‹</button><strong>美团外卖<small>小程序</small></strong><div class="capsule"><span class="dot">•••</span><i></i><span class="circle"></span></div></div><div class="scroll"><div class="mt-mini-hero"><div class="mt-mini-brand">美团外卖 · 门店优惠</div><div class="mt-store"><img src="${r.img}" alt="${r.store}"><div><b>${r.store}</b><p>${r.sub}<br>月售 1000+</p></div></div></div><div class="mt-coupon"><div><span>满 ${r.threshold} 元可用</span><br><strong>省 ${r.save} 元</strong></div><button data-action="mini-claim">立即领取</button></div></div>${opening?'<div class="opening-mask" data-field-id="FD-P05-01"><div class="loading-card"><div><div class="spinner"></div>正在打开美团小程序…</div></div></div>':''}</div>`;
}

function handoffView(){
  const isMt = state.handoffPlatform === 'mt';
  return `<div class="mobile-page handoff-page"><div class="handoff-note" data-field-id="TX-P06-01"><div class="handoff-kicker">流程说明帧 · 非产品页面</div><h2>用户从${isMt?'美团':'淘宝'}<br>返回当前小程序</h2><p>${isMt?'用户已在美团完成领券或浏览操作。':'用户已复制淘宝口令，并前往淘宝使用。'}<br>随后手动返回当前小程序。</p><div class="handoff-next">下一帧：搜索页 · 最近搜索出现${isMt?'美团':'淘宝'}记录</div></div></div>`;
}

function renderPhone(){
  const root = document.getElementById('phoneRoot');
  root.innerHTML = state.route === 'home' ? homeView() : state.route === 'search' ? searchView() : state.route === 'mtResult' ? resultView('mt') : state.route === 'tbResult' ? resultView('tb') : state.route === 'tutorial' ? tutorialView() : state.route === 'handoff' ? handoffView() : meituanMiniView();
  const input = document.getElementById('linkInput');
  if(input) input.addEventListener('input',e=>state.query=e.target.value);
}

function renderRail(){
  document.querySelectorAll('.mode-btn').forEach(b=>b.classList.toggle('on',b.dataset.mode===state.railMode));
  const root = document.getElementById('railBody');
  if(state.railMode === 'page'){
    root.innerHTML = `<div class="group-label">页面与状态</div>${PAGE_DEFS.map(p=>`<button class="nav-item ${state.activePage===p.id?'on':''}" data-page="${p.id}"><span class="nav-code">${p.id.replace('P','')}</span><span class="nav-name">${p.name}</span><span class="nav-count">${p.states.length}</span></button>`).join('')}`;
  }else{
    root.innerHTML = `<div class="group-label">5 条用户旅程</div>${FLOWS.map(f=>`<button class="nav-item ${state.activeFlow===f.id?'on':''}" data-flow="${f.id}"><span class="nav-code">${f.id.slice(1)}</span><span class="nav-name">${f.name}</span><span class="nav-count">${f.steps.length}</span></button>`).join('')}`;
  }
}

function renderSteps(){
  const title = document.getElementById('stepsTitle');
  const sub = document.getElementById('stepsSub');
  const root = document.getElementById('stepsBody');
  if(state.railMode === 'page'){
    const p = byPage(state.activePage);
    title.textContent = `${p.id} · ${p.name}`;sub.textContent = p.desc;
    root.innerHTML = p.states.map((s,i)=>`${i?'<div class="step-line"></div>':''}<button class="step-card ${state.activeFrame===s.id?'on':''}" data-frame="${s.id}"><span class="step-num">${String(i+1).padStart(2,'0')}</span><span class="step-copy"><b>${s.name}</b><span>${s.id} · ${s.desc}</span></span></button>`).join('');
  }else{
    const f = byFlow(state.activeFlow);
    title.textContent = `${f.id} · ${f.name}`;sub.textContent = f.desc;
    root.innerHTML = f.steps.map((s,i)=>`${i?'<div class="step-line"></div>':''}<button class="step-card ${state.activeStep===i?'on':''}" data-step="${i}"><span class="step-num">${String(i+1).padStart(2,'0')}</span><span class="step-copy"><b>${s.title}</b><span>${s.page} · ${s.sub}</span></span></button>`).join('');
  }
}

function statusClass(status){
  if(status==='暂定') return 'tentative';
  if(status==='待确认') return 'pending';
  if(status==='流程说明') return 'note';
  return 'confirmed';
}

function renderInspector(){
  const pageDef = byPage(state.activePage);
  const frameDef = pageDef?.states.find(s => s.id === state.activeFrame);
  const note = NOTES[state.activePage];
  const fields = FIELD_DEFS[state.activePage] || [];
  const activeStatus = note.frameStatus?.[state.activeFrame] || note.status;

  const statusPill = document.getElementById('noteStatus');
  statusPill.textContent = activeStatus;
  statusPill.className = `status-pill ${statusClass(activeStatus)}`;

  document.getElementById('noteSub').textContent = `${state.activePage} / ${state.activeFrame}${frameDef ? ` · ${frameDef.name}` : ''}`;

  const demoTools = state.activePage === 'P02'
    ? `<section class="note-section"><h4>演示快捷操作 · 不属于用户页面</h4><div class="demo-helper"><button class="sample-chip mt" data-action="sample" data-platform="mt">填入美团示例</button><button class="sample-chip tb" data-action="sample" data-platform="tb">填入淘宝示例</button><button class="sample-chip other" data-action="sample" data-platform="other">填入其他示例</button></div></section>`
    : '';

  const rulesHtml = `<section class="note-section"><h4>当前确认规则</h4>${note.rules.map((x,i)=>`<div class="note-row"><span class="note-id">${String(i+1).padStart(2,'0')}</span><span>${x}</span></div>`).join('')}</section>`;

  const fieldsHtml = `<section class="note-section"><h4>页面字段 · ${fields.length}</h4><div class="field-list">${fields.map(f=>`<div class="field-item"><div class="field-head"><code>${f.id}</code><span class="field-area">${f.area}</span><span class="field-tag ${statusClass(f.status)}">${f.status}</span></div><b>${f.name}</b><span class="field-display">${f.display}</span><div class="field-meta">差异：${f.diff} · 结果：${f.action}</div></div>`).join('')}</div></section>`;

  const actionsHtml = `<section class="note-section"><h4>操作与结果</h4><div class="action-list">${note.actions.map(a=>`<div class="action-item"><b>${a.trigger}</b> → ${a.result}</div>`).join('')}</div></section>`;

  const headers = note.records.headers || ['场景','最近搜索','教程内搜索记录'];
  const recordsTable = `<table class="record-table"><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${note.records.rows.map(r=>`<tr><td>${r.type}</td><td>${r.recent}</td><td>${r.tutorial}</td></tr>`).join('')}</tbody></table>`;
  const excludeNote = note.records.exclude ? `<div class="exclude-note">${note.records.exclude}</div>` : '';
  const recordsHtml = `<section class="note-section"><h4>记录归属</h4>${recordsTable}${excludeNote}</section>`;

  const pendingHtml = note.pending ? `<div class="pending-list">${note.pending.map(p=>`<div class="pending-item"><b>${p.id}</b>${p.q}<span>推荐：${p.plan}</span></div>`).join('')}</div>` : '';
  const tipHtml = `<section class="note-section"><h4>评审提示</h4><div class="review-tip">${note.tip}</div>${pendingHtml}</section>`;

  document.getElementById('noteBody').innerHTML = `${demoTools}${rulesHtml}${fieldsHtml}${actionsHtml}${recordsHtml}${tipHtml}`;
}

function syncLabels(){
  const p = byPage(state.activePage);
  document.getElementById('previewTitle').textContent = `${p.id} · ${p.name}`;
  document.getElementById('previewState').textContent = state.activeFrame;
}
function renderAll(){renderRail();renderSteps();renderPhone();renderInspector();syncLabels();}

function resetBase(){
  state.query='';state.platform=null;state.recentSearches=[];
  state.mtRecords=[...MEITUAN_RECORDS];state.tbRecords=[...TAOBAO_RECORDS];
  state.recordTab='mt';state.guideOpen=false;state.guidePlatform='mt';
  state.copiedIds=new Set();state.buyOrigin='result';state.handoffPlatform='mt';
}

function applyFrame(pageId,frameId,extra={}){
  clearTimeout(toastTimer);document.getElementById('toast')?.classList.remove('on');
  state.activePage=pageId;state.activeFrame=frameId;state.guideOpen=false;
  if(pageId==='P01'){
    resetBase();state.route='home';state.variant='default';
  }else if(pageId==='P02'){
    state.route='search';state.variant='default';state.platform=null;
    state.query = frameId==='F-P02-02' ? MEITUAN_LINK : frameId==='F-P02-03' ? TAOBAO_LINK : frameId==='F-P02-06' ? INVALID_LINK : '';
    state.recentSearches = frameId==='F-P02-04'
      ? [{platform:'mt',text:MEITUAN_LINK}]
      : frameId==='F-P02-05'
        ? [{platform:'tb',text:TAOBAO_LINK}]
        : frameId==='F-P02-06'
          ? [{platform:'other',text:INVALID_LINK}]
          : [];
    if(extra.invalid) state.query=INVALID_LINK;
  }else if(pageId==='P03A'){
    state.route='mtResult';state.platform='mt';state.query=MEITUAN_LINK;
    state.variant=frameId==='F-P03A-01'?'loading':frameId==='F-P03A-03'?'empty':'ready';
  }else if(pageId==='P03B'){
    state.route='tbResult';state.platform='tb';state.query=TAOBAO_LINK;
    state.variant=frameId==='F-P03B-01'?'loading':'ready';
    if(frameId==='F-P03B-03') state.copiedIds.add('TB01');
    else state.copiedIds.delete('TB01');
  }else if(pageId==='P04'){
    state.route='tutorial';state.variant='default';state.guidePlatform='mt';state.copiedIds=new Set();
    if(frameId==='F-P04-01'){state.recordTab='mt';state.mtRecords=[...MEITUAN_RECORDS];state.tbRecords=[...TAOBAO_RECORDS];}
    if(frameId==='F-P04-02'){state.recordTab='tb';state.mtRecords=[...MEITUAN_RECORDS];state.tbRecords=[...TAOBAO_RECORDS];}
    if(frameId==='F-P04-03'){state.recordTab='mt';state.mtRecords=[];state.tbRecords=[...TAOBAO_RECORDS];}
    if(frameId==='F-P04-04'){state.recordTab='tb';state.mtRecords=[...MEITUAN_RECORDS];state.tbRecords=[];}
    if(frameId==='F-P04-05'){state.recordTab='mt';state.mtRecords=[...MEITUAN_RECORDS];state.tbRecords=[...TAOBAO_RECORDS];state.guideOpen=true;}
  }else if(pageId==='P05'){
    state.route='mini';state.platform='mt';state.variant=frameId==='F-P05-01'?'opening':'opened';
  }else if(pageId==='P06'){
    state.route='handoff';state.handoffPlatform=frameId==='F-P06-01'?'mt':'tb';state.variant='default';
  }
  renderAll();
  const shouldToastInvalid = extra.toast==='invalid' || (pageId==='P02' && frameId==='F-P02-06' && extra.toast===undefined);
  if(shouldToastInvalid) setTimeout(()=>toast('未识别到链接，请重新复制'),30);
  if(extra.toast==='copy') setTimeout(()=>toast('口令已复制，请打开淘宝','success'),30);
}

function applyFlowStep(i){
  const f=byFlow(state.activeFlow),s=f.steps[i];if(!s)return;
  state.activeStep=i;applyFrame(s.page,s.frame,{invalid:s.invalid,toast:s.toast});
}

function detectPlatform(text){
  const v=String(text||'').trim();
  if(!v) return null;
  if(/dpurl\.cn|#小程序:\/\/美团|美团外卖/.test(v)) return 'mt';
  if(/【淘宝】|e\.tb\.cn|\btk=|淘宝搜索/.test(v)) return 'tb';
  return 'other';
}

function performSearch(input){
  const raw = String(input ?? state.query).trim();
  state.query = raw;
  const platform = detectPlatform(raw);
  if(!platform){
    toast('未识别到链接，请重新复制');
    return;
  }
  if(platform==='other'){
    addRecentSearch('other', raw);
    state.platform = null;
    state.route = 'search';
    state.activePage = 'P02';
    state.activeFrame = 'F-P02-06';
    state.variant = 'default';
    renderAll();
    toast('未识别到链接，请重新复制');
    return;
  }
  state.platform = platform;
  addRecentSearch(platform, raw);
  state.activePage = platform==='mt'?'P03A':'P03B';
  state.activeFrame = platform==='mt'?'F-P03A-01':'F-P03B-01';
  state.route = platform==='mt'?'mtResult':'tbResult';
  state.variant = 'loading';
  renderAll();
  setTimeout(()=>{
    if(state.variant!=='loading'||state.platform!==platform)return;
    state.variant = 'ready';
    state.activeFrame = platform==='mt'?'F-P03A-02':'F-P03B-02';
    upsertBusinessRecord(platform, platform==='mt' ? MEITUAN_RECORDS[0] : TAOBAO_RECORDS[0]);
    renderAll();
  },720);
}

let toastTimer;
function toast(msg,kind='normal'){
  const el=document.getElementById('toast');el.textContent=msg;
  el.classList.toggle('success',kind==='success');el.classList.add('on');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),1900);
}

async function copyTaobaoToken(recordId){
  try{await navigator.clipboard.writeText(TAOBAO_TOKEN);}catch(_e){}
  state.copiedIds.add(recordId||'TB01');
  if(state.route==='tbResult'){state.activeFrame='F-P03B-03';state.variant='ready';}
  renderAll();toast('口令已复制，请打开淘宝','success');
}

document.addEventListener('click',e=>{
  const mode=e.target.closest('[data-mode]');
  if(mode){state.railMode=mode.dataset.mode;renderAll();return;}
  const page=e.target.closest('[data-page]');
  if(page){const p=byPage(page.dataset.page);applyFrame(p.id,p.states[0].id);return;}
  const frame=e.target.closest('[data-frame]');
  if(frame){applyFrame(state.activePage,frame.dataset.frame);return;}
  const flow=e.target.closest('[data-flow]');
  if(flow){state.activeFlow=flow.dataset.flow;state.activeStep=0;applyFlowStep(0);return;}
  const step=e.target.closest('[data-step]');
  if(step){applyFlowStep(Number(step.dataset.step));return;}
  const act=e.target.closest('[data-action]');if(!act)return;
  const a=act.dataset.action;

  if(a==='open-search'){
    state.activePage='P02';state.activeFrame='F-P02-01';state.route='search';state.query='';state.platform=null;renderAll();
    setTimeout(()=>document.getElementById('linkInput')?.focus(),0);
  }
  if(a==='back'){
    if(state.route==='search'){applyFrame('P01','F-P01-01');}
    else if(state.route==='mtResult'||state.route==='tbResult'){
      const p=state.platform;
      addRecentSearch(p, state.query || (p==='mt'?MEITUAN_LINK:TAOBAO_LINK));
      state.activePage='P02';state.activeFrame=p==='mt'?'F-P02-04':'F-P02-05';state.route='search';state.query='';state.platform=null;renderAll();
    }
    else if(state.route==='tutorial'){
      state.activePage='P02';state.activeFrame=recentFrameFor(state.recentSearches);state.route='search';state.query='';renderAll();
    }
    else{applyFrame('P01','F-P01-01');}
  }
  if(a==='sample'){
    const target=act.dataset.platform;
    if(target==='mt'){state.query=MEITUAN_LINK;state.activeFrame='F-P02-02';}
    else if(target==='tb'){state.query=TAOBAO_LINK;state.activeFrame='F-P02-03';}
    else{state.query=INVALID_LINK;state.activeFrame=recentFrameFor(state.recentSearches);}
    renderAll();
  }
  if(a==='search') performSearch();
  if(a==='search-again'){state.activePage='P02';state.activeFrame=state.platform==='mt'?'F-P02-02':'F-P02-03';state.route='search';renderAll();}
  if(a==='recent-search'){
    if(act.dataset.platform==='other'){
      state.query=act.dataset.link||'';
      renderAll();
      setTimeout(()=>document.getElementById('linkInput')?.focus(),0);
    }else{
      performSearch(act.dataset.link);
    }
  }
  if(a==='clear-recent'){state.recentSearches=[];state.activeFrame='F-P02-01';renderAll();toast('最近搜索已清空');}
  if(a==='open-tutorial'){
    state.activePage='P04';state.activeFrame='F-P04-05';state.route='tutorial';state.guideOpen=true;state.guidePlatform='mt';state.recordTab='mt';renderAll();
  }
  if(a==='toggle-guide'){state.guideOpen=!state.guideOpen;state.activeFrame=state.guideOpen?'F-P04-05':state.recordTab==='mt'?'F-P04-01':'F-P04-02';renderAll();}
  if(a==='guide-tab'){state.guidePlatform=act.dataset.platform;renderAll();}
  if(a==='paste-search'){performSearch(state.guidePlatform==='mt'?MEITUAN_LINK:TAOBAO_LINK);}
  if(a==='record-tab'){state.recordTab=act.dataset.platform;state.activeFrame=state.recordTab==='mt'?(state.mtRecords.length?'F-P04-01':'F-P04-03'):(state.tbRecords.length?'F-P04-02':'F-P04-04');renderAll();}
  if(a==='claim'){
    state.buyOrigin=state.route==='tutorial'?'records':'result';state.activePage='P05';state.activeFrame='F-P05-01';state.route='mini';state.variant='opening';renderAll();
    setTimeout(()=>{if(state.route!=='mini')return;state.variant='opened';state.activeFrame='F-P05-02';renderAll();},850);
  }
  if(a==='copy-token') copyTaobaoToken(act.dataset.record);
  if(a==='mini-back'){
    if(state.buyOrigin==='records'){state.activePage='P04';state.activeFrame='F-P04-01';state.route='tutorial';state.recordTab='mt';}
    else{state.activePage='P02';state.activeFrame='F-P02-04';state.route='search';state.platform=null;state.query='';addRecentSearch('mt',MEITUAN_LINK);}
    renderAll();
  }
  if(a==='mini-claim') toast('优惠券领取成功','success');
  if(a==='result-back'){state.activePage='P02';state.activeFrame=state.platform==='mt'?'F-P02-02':'F-P02-03';state.route='search';renderAll();}
});

document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.id==='linkInput') performSearch();
});

renderAll();
