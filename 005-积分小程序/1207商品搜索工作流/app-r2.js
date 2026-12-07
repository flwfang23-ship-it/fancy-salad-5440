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
  {id:'TB01',name:'新鲜鳐鱼翅膀老板鱼魔鬼鱼鲜活现杀冷冻鳐鱼大翅',img:'assets/taobao-fish.jpg',price:'68.80'},
  {id:'TB02',name:'雅鹿双拼撞色新疆棉花被芯 春秋被加厚保暖冬被',img:'assets/product-duvet.jpg',price:'129.00'},
  {id:'TB03',name:'汇百利免撕印花抽绳家用厨房加厚背心式垃圾袋',img:'assets/product-bags.jpg',price:'19.90'}
];

const PAGE_DEFS = [
  {id:'P01',name:'首页搜索入口',desc:'双生态公共入口，仅绘制搜索区域',states:[
    {id:'F-P01-01',name:'默认入口',desc:'进入公共搜索页'}]},
  {id:'P02',name:'搜索页',desc:'粘贴、平台识别、教程入口与错误提示',states:[
    {id:'F-P02-01',name:'默认缺省',desc:'无输入、无最近搜索'},
    {id:'F-P02-02',name:'美团内容已粘贴',desc:'支持分享链接与小程序口令'},
    {id:'F-P02-03',name:'淘宝内容已粘贴',desc:'支持淘宝分享文本与淘口令'}]},
  {id:'P03A',name:'美团搜索结果',desc:'门店券结果及点击领取',states:[
    {id:'F-P03A-01',name:'美团加载中',desc:'识别门店与优惠券'},
    {id:'F-P03A-02',name:'美团结果',desc:'门店、门店图、满减券、点击领取'},
    {id:'F-P03A-03',name:'美团无结果',desc:'内容合法但未匹配门店券'}]},
  {id:'P03B',name:'淘宝搜索结果',desc:'商品结果及复制口令',states:[
    {id:'F-P03B-01',name:'淘宝加载中',desc:'识别商品与参考价'},
    {id:'F-P03B-02',name:'淘宝结果',desc:'商品、主图、参考价、复制口令'},
    {id:'F-P03B-03',name:'口令已复制',desc:'按钮状态与成功 Toast'}]},
  {id:'P04',name:'教程与搜索记录',desc:'双平台教程、记录 Tab 与缺省态',states:[
    {id:'F-P04-01',name:'美团记录',desc:'美团 Tab 与门店券记录'},
    {id:'F-P04-02',name:'淘宝记录',desc:'淘宝 Tab 与商品记录'},
    {id:'F-P04-03',name:'美团记录缺省',desc:'美团 Tab 无记录'},
    {id:'F-P04-04',name:'淘宝记录缺省',desc:'淘宝 Tab 无记录'},
    {id:'F-P04-05',name:'双平台教程',desc:'美团/淘宝复制方式切换'}]},
  {id:'P05',name:'美团小程序',desc:'点击领取后的打开与返回',states:[
    {id:'F-P05-01',name:'正在打开',desc:'打开美团小程序加载反馈'},
    {id:'F-P05-02',name:'小程序已打开',desc:'模拟美团门店领券页'}]}
];

const FLOWS = [
  {id:'J01',name:'进入搜索与教程',desc:'双生态公共入口',steps:[
    {title:'首页搜索入口',sub:'公共入口',page:'P01',frame:'F-P01-01'},
    {title:'进入搜索页',sub:'默认缺省',page:'P02',frame:'F-P02-01'},
    {title:'点击详情',sub:'进入双平台教程',page:'P04',frame:'F-P04-05'}]},
  {id:'J02',name:'美团搜索与领取',desc:'识别美团内容并打开美团小程序',steps:[
    {title:'粘贴美团内容',sub:'分享链接或小程序口令',page:'P02',frame:'F-P02-02'},
    {title:'识别门店券',sub:'加载中',page:'P03A',frame:'F-P03A-01'},
    {title:'展示美团结果',sub:'门店、满减券、点击领取',page:'P03A',frame:'F-P03A-02'},
    {title:'点击领取',sub:'正在打开美团小程序',page:'P05',frame:'F-P05-01'},
    {title:'进入美团小程序',sub:'门店领券承接页',page:'P05',frame:'F-P05-02'},
    {title:'返回搜索记录',sub:'保留美团记录',page:'P04',frame:'F-P04-01'}]},
  {id:'J03',name:'淘宝搜索与复制口令',desc:'识别淘宝内容并复制淘口令',steps:[
    {title:'粘贴淘宝内容',sub:'淘宝分享文本',page:'P02',frame:'F-P02-03'},
    {title:'识别淘宝商品',sub:'加载中',page:'P03B',frame:'F-P03B-01'},
    {title:'展示淘宝结果',sub:'商品、主图、参考价',page:'P03B',frame:'F-P03B-02'},
    {title:'复制淘宝口令',sub:'成功提示打开淘宝',page:'P03B',frame:'F-P03B-03',toast:'copy'}]},
  {id:'J04',name:'搜索记录平台切换',desc:'在美团和淘宝记录之间切换',steps:[
    {title:'查看美团记录',sub:'门店券卡片与点击领取',page:'P04',frame:'F-P04-01'},
    {title:'切换淘宝 Tab',sub:'商品卡片与复制口令',page:'P04',frame:'F-P04-02'}]},
  {id:'J05',name:'异常与缺省状态',desc:'识别失败、空记录与无匹配结果',steps:[
    {title:'搜索页缺省',sub:'无输入、无最近搜索',page:'P02',frame:'F-P02-01'},
    {title:'美团记录为空',sub:'美团 Tab 缺省',page:'P04',frame:'F-P04-03'},
    {title:'淘宝记录为空',sub:'淘宝 Tab 缺省',page:'P04',frame:'F-P04-04'},
    {title:'合法内容无结果',sub:'美团无匹配门店券',page:'P03A',frame:'F-P03A-03'},
    {title:'无法识别内容',sub:'显示指定 Toast',page:'P02',frame:'F-P02-01',invalid:true,toast:'invalid'}]}
];

const FIELD_DEFS = {
  P01:[
    {id:'FD-P01-01',name:'双生态搜索入口',display:'粘贴美团/淘宝分享内容'},
    {id:'FD-P01-02',name:'搜索按钮',display:'搜索'}],
  P02:[
    {id:'FD-P02-01',name:'分享内容输入框',display:'美团分享链接/小程序口令、淘宝分享文本'},
    {id:'FD-P02-02',name:'搜索按钮',display:'识别平台后进入对应结果'},
    {id:'FD-P02-03',name:'详情入口',display:'双平台复制教程'},
    {id:'O-P02-01',name:'识别失败 Toast',display:'未识别到链接，请重新复制'}],
  P03A:[
    {id:'FD-P03A-01',name:'美团平台标识',display:'美团'},
    {id:'FD-P03A-02',name:'门店信息',display:'门店名称 + 门店图片'},
    {id:'FD-P03A-03',name:'优惠券',display:'满 X 元可用，省 N 元'},
    {id:'FD-P03A-04',name:'领取按钮',display:'点击领取'}],
  P03B:[
    {id:'FD-P03B-01',name:'淘宝平台标识',display:'淘宝'},
    {id:'FD-P03B-02',name:'商品信息',display:'商品名称 + 商品主图'},
    {id:'FD-P03B-03',name:'参考价',display:'参考价 ¥N'},
    {id:'FD-P03B-04',name:'复制按钮',display:'复制口令'},
    {id:'O-P03B-01',name:'复制成功 Toast',display:'口令已复制，请打开淘宝'}],
  P04:[
    {id:'FD-P04-01',name:'平台记录 Tab',display:'美团 / 淘宝'},
    {id:'FD-P04-02',name:'美团记录卡',display:'门店券 + 点击领取'},
    {id:'FD-P04-03',name:'淘宝记录卡',display:'商品 + 参考价 + 复制口令'},
    {id:'FD-P04-04',name:'平台缺省态',display:'当前平台暂无搜索记录'},
    {id:'FD-P04-05',name:'教程平台切换',display:'美团 / 淘宝复制步骤'}],
  P05:[
    {id:'FD-P05-01',name:'打开反馈',display:'正在打开美团小程序…'},
    {id:'FD-P05-02',name:'美团门店页',display:'门店与优惠券领取'}]
};

const NOTES = {
  P01:{status:'已确认',rows:['首页仍只绘制搜索区域。','美团与淘宝共用同一个搜索入口。']},
  P02:{status:'已确认',rows:['美团支持 dpurl.cn 分享链接和 #小程序://美团 口令。','淘宝支持【淘宝】分享文本、e.tb.cn 链接和 tk 口令。','无法识别时停留当前页，提示“未识别到链接，请重新复制”。']},
  P03A:{status:'已确认',rows:['美团结果展示门店名称、门店图片和满减券。','按钮固定为“点击领取”。','领取动作打开美团小程序。']},
  P03B:{status:'已确认',rows:['淘宝结果展示商品名称、主图和参考价。','按钮固定为“复制口令”。','只复制淘宝口令，不打开淘宝小程序。']},
  P04:{status:'已确认',rows:['搜索记录通过美团/淘宝 Tab 分平台展示。','两种记录使用不同卡片字段和不同按钮动作。','每个平台都有独立缺省态。']},
  P05:{status:'已确认',rows:['只有美团“点击领取”进入目标小程序。','返回后回到美团搜索记录并保留当前记录。']}
};

const state = {
  railMode:'flow',activeFlow:'J01',activeStep:0,
  activePage:'P01',activeFrame:'F-P01-01',route:'home',variant:'default',
  query:'',platform:null,recentSearches:[],recordTab:'mt',
  mtRecords:[...MEITUAN_RECORDS],tbRecords:[...TAOBAO_RECORDS],
  guideOpen:false,guidePlatform:'mt',copiedIds:new Set(),buyOrigin:'result'
};

const byPage = id => PAGE_DEFS.find(p => p.id === id);
const byFlow = id => FLOWS.find(f => f.id === id);
const escapeAttr = v => String(v || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');

function nav(title,back=true){
  return `<div class="mini-nav"><div>${back?'<button class="back" data-action="back" aria-label="返回">‹</button>':''}</div><div class="mini-title">${title}</div><div class="capsule"><span class="dot">•••</span><i></i><span class="circle"></span></div></div>`;
}

function platformPill(platform,mini=false){
  const label = platform === 'mt' ? '美团' : '淘宝';
  return `<span class="platform-pill ${platform} ${mini?'mini':''}">${mini?(platform==='mt'?'美':'淘'):label}</span>`;
}

function homeView(){
  return `<div class="mobile-page home-shell">${nav('买好物')}<div class="scroll"><div class="home-tabs"><b>买好物</b><span>点外卖</span></div><div class="home-promo">复制分享内容 <strong>搜索商品优惠</strong></div><div class="home-search-panel"><button class="home-search" data-action="open-search" data-field-id="FD-P01-01"><span class="hint">粘贴美团 / 淘宝分享内容</span><span class="platform-pair">${platformPill('mt',true)}${platformPill('tb',true)}</span><span class="go" data-field-id="FD-P01-02">搜索</span></button></div><div class="home-scope">首页其他区域<br>不在本次工作流绘制范围</div></div></div>`;
}

function recentSearchesView(){
  if(!state.recentSearches.length){
    return `<div class="section"><div class="section-head"><h3>最近搜索</h3></div><div class="empty-box"><div class="icon">⌕</div><b>暂无搜索记录</b><p>粘贴美团或淘宝分享内容<br>搜索结果会按平台保存</p></div></div>`;
  }
  return `<div class="section"><div class="section-head"><h3>最近搜索</h3><button class="clear" data-action="clear-recent">清空</button></div><div class="raw-history">${state.recentSearches.map(x=>`<button class="raw-item" data-action="recent-search" data-link="${escapeAttr(x.text)}">${platformPill(x.platform,true)} ${x.text}</button>`).join('')}</div></div>`;
}

function searchView(){
  return `<div class="mobile-page">${nav('搜索')}<div class="search-wrap"><div class="search-row"><input id="linkInput" value="${escapeAttr(state.query)}" placeholder="粘贴美团或淘宝分享内容" data-field-id="FD-P02-01"><button class="search-btn" data-action="search" data-field-id="FD-P02-02">搜索</button></div></div><div class="search-platform-hint">支持美团分享链接 / 小程序口令，以及淘宝分享文本 / 淘口令</div><div class="link-guide"><span>支持粘贴</span><span class="platform-pair">${platformPill('mt')}${platformPill('tb')}</span><span class="copy">分享内容搜优惠</span><button class="detail-link" data-action="open-tutorial" data-field-id="FD-P02-03">详情</button></div><div class="sample-helper"><button class="sample-chip mt" data-action="sample" data-platform="mt">填入美团示例</button><button class="sample-chip tb" data-action="sample" data-platform="tb">填入淘宝示例</button></div><div class="scroll">${recentSearchesView()}</div></div>`;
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
    return `<div class="platform-record" data-field-id="FD-P04-03"><img src="${record.img}" alt="${record.name}"><div class="platform-record-main"><div class="record-meta">${platformPill('tb')}<span class="record-detail">参考价 ¥${record.price}</span></div><div class="platform-record-title">${record.name}</div><div class="record-detail">参考价 ¥${record.price}</div><button class="record-action tb" data-action="copy-token" data-record="${record.id}">${copied?'已复制':'复制口令'}</button></div></div>`;
  }
  return `<div class="business-card" data-field-id="FD-P03B-02"><div class="business-card-main"><img src="${record.img}" alt="${record.name}"><div class="business-info"><div class="result-platform" data-field-id="FD-P03B-01">${platformPill('tb')}<span>淘宝商品</span></div><div class="goods-name">${record.name}</div><div class="reference-price" data-field-id="FD-P03B-03">参考价 <b>¥${record.price}</b></div></div></div><div class="card-action-row"><button class="platform-action tb ${copied?'copied':''}" data-action="copy-token" data-record="${record.id}" data-field-id="FD-P03B-04">${copied?'口令已复制':'复制口令'}</button></div></div>`;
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

function renderPhone(){
  const root = document.getElementById('phoneRoot');
  root.innerHTML = state.route === 'home' ? homeView() : state.route === 'search' ? searchView() : state.route === 'mtResult' ? resultView('mt') : state.route === 'tbResult' ? resultView('tb') : state.route === 'tutorial' ? tutorialView() : meituanMiniView();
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

function renderInspector(){
  const note = NOTES[state.activePage];
  const fields = FIELD_DEFS[state.activePage] || [];
  document.getElementById('noteStatus').textContent = note.status;
  document.getElementById('noteSub').textContent = `${state.activePage} / ${state.activeFrame}`;
  document.getElementById('noteBody').innerHTML = `<section class="note-section"><h4>当前确认规则</h4>${note.rows.map((x,i)=>`<div class="note-row"><span class="note-id">${String(i+1).padStart(2,'0')}</span><span>${x}</span></div>`).join('')}</section><section class="note-section"><h4>页面字段 · ${fields.length}</h4><div class="field-list">${fields.map(f=>`<div class="field-item"><code>${f.id}</code><b>${f.name}</b><span>${f.display}</span></div>`).join('')}</div></section><section class="note-section"><div class="review-tip">R2 已拆为美团与淘宝两套结果卡。可从左侧 5 条旅程直接检查完整链路。</div></section>`;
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
  state.copiedIds=new Set();state.buyOrigin='result';
}

function applyFrame(pageId,frameId,extra={}){
  state.activePage=pageId;state.activeFrame=frameId;state.guideOpen=false;
  if(pageId==='P01'){
    resetBase();state.route='home';state.variant='default';
  }else if(pageId==='P02'){
    state.route='search';state.variant='default';state.platform=null;
    state.query=frameId==='F-P02-02'?MEITUAN_LINK:frameId==='F-P02-03'?TAOBAO_LINK:'';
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
  }
  renderAll();
  if(extra.toast==='invalid') setTimeout(()=>toast('未识别到链接，请重新复制'),30);
  if(extra.toast==='copy') setTimeout(()=>toast('口令已复制，请打开淘宝','success'),30);
}

function applyFlowStep(i){
  const f=byFlow(state.activeFlow),s=f.steps[i];if(!s)return;
  state.activeStep=i;applyFrame(s.page,s.frame,{invalid:s.invalid,toast:s.toast});
}

function detectPlatform(text){
  const v=String(text||'');
  if(/dpurl\.cn|#小程序:\/\/美团|美团外卖/.test(v)) return 'mt';
  if(/【淘宝】|e\.tb\.cn|\btk=|淘宝搜索/.test(v)) return 'tb';
  return null;
}

function performSearch(input){
  state.query=String(input||state.query).trim();
  const platform=detectPlatform(state.query);
  if(!platform){toast('未识别到链接，请重新复制');return;}
  state.platform=platform;
  if(!state.recentSearches.some(x=>x.text===state.query)) state.recentSearches.unshift({platform,text:state.query});
  state.activePage=platform==='mt'?'P03A':'P03B';
  state.activeFrame=platform==='mt'?'F-P03A-01':'F-P03B-01';
  state.route=platform==='mt'?'mtResult':'tbResult';state.variant='loading';renderAll();
  setTimeout(()=>{
    if(state.variant!=='loading'||state.platform!==platform)return;
    state.variant='ready';state.activeFrame=platform==='mt'?'F-P03A-02':'F-P03B-02';renderAll();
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
    else if(state.route==='mtResult'||state.route==='tbResult'){state.activePage='P02';state.activeFrame=state.platform==='mt'?'F-P02-02':'F-P02-03';state.route='search';renderAll();}
    else if(state.route==='tutorial'){state.activePage='P02';state.activeFrame='F-P02-01';state.route='search';state.query='';renderAll();}
    else{applyFrame('P01','F-P01-01');}
  }
  if(a==='sample'){
    state.query=act.dataset.platform==='mt'?MEITUAN_LINK:TAOBAO_LINK;
    state.activeFrame=act.dataset.platform==='mt'?'F-P02-02':'F-P02-03';renderAll();
  }
  if(a==='search') performSearch();
  if(a==='search-again'){state.activePage='P02';state.activeFrame=state.platform==='mt'?'F-P02-02':'F-P02-03';state.route='search';renderAll();}
  if(a==='recent-search') performSearch(act.dataset.link);
  if(a==='clear-recent'){state.recentSearches=[];renderAll();toast('最近搜索已清空');}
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
    else{state.activePage='P03A';state.activeFrame='F-P03A-02';state.route='mtResult';state.platform='mt';state.variant='ready';}
    renderAll();
  }
  if(a==='mini-claim') toast('优惠券领取成功','success');
  if(a==='result-back'){state.activePage='P02';state.activeFrame=state.platform==='mt'?'F-P02-02':'F-P02-03';state.route='search';renderAll();}
});

document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.id==='linkInput') performSearch();
});

renderAll();
