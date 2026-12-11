/* ES site assistant - fixed-question chat widget. No external requests, no tracking. */
(function(){
  if (window.__akwES) return; window.__akwES = 1;
  var D = document;
  var WA = '201554433364';
  var MAIL = 'info@es-industrial.com';
  var SUBJECT = 'Enquiry from the ES Industrial website';

  var CHIPS = {
    products:{ar:'المنتجات',en:'Products'},
    quote:{ar:'طلب عرض سعر',en:'Request a quote'},
    delivery:{ar:'التوصيل',en:'Delivery'},
    about:{ar:'عن الشركة',en:'About us'},
    back:{ar:'رجوع',en:'Back'},
    wa:{ar:'واتساب',en:'WhatsApp'},
    mail:{ar:'إيميل',en:'Email'},
    valves:{ar:'محابس',en:'Valves'},
    pipes:{ar:'مواسير وفلانشات',en:'Pipes & flanges'},
    sheets:{ar:'ألواح وقطاعات',en:'Sheets & sections'},
    rubber:{ar:'كاوتش وجوانات',en:'Rubber & gaskets'},
    belts:{ar:'سيور وجنازير',en:'Belts & chains'},
    mech:{ar:'ميكانيكا',en:'Mechanical'},
    weld:{ar:'لحام',en:'Welding'},
    bolts:{ar:'مسامير',en:'Bolts'},
    tools:{ar:'عدد ومهمات',en:'Tools & safety'},
    comp:{ar:'كمبروسورات',en:'Compressors'}
  };

  var NODES = {
    start:{
      ar:'أهلاً بيك في المصرية للتوريدات الصناعية 👋 نساعدك في إيه؟',
      en:'Welcome to the Egyptian Company for Industrial Supplies 👋 How can we help?',
      chips:['products','quote','delivery','about'],
      wa:'مرحباً المصرية للتوريدات الصناعية، عايز أستفسر عن التوريدات.'
    },
    products:{
      ar:'بنوفّر ٢٣ قسم توريدات صناعية للمصانع وشركات البترول والكيماويات. اختار القسم اللي يهمك:',
      en:'We supply 23 categories of industrial materials for factories and for petroleum and chemical companies. Pick the one you need:',
      chips:['valves','pipes','sheets','rubber','belts','mech','weld','bolts','tools','comp','back'],
      wa:'مرحباً، عايز أعرف أكتر عن المنتجات.'
    },
    valves:{
      ar:'محابس ستانلس ستيل، حديد زهر، PVC و PTFE، ومحابس PTFE كاملة — مقاسات وضغوط مختلفة للمصانع وشبكات المياه والكيماويات.',
      en:'Stainless steel, cast iron, PVC and PTFE valves, and full PTFE valves, in a range of sizes and pressure ratings for plants, water networks and chemicals.',
      href:'valves.html', hrefLabel:{ar:'صفحة المحابس',en:'Valves page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن المحابس.'
    },
    pipes:{
      ar:'مواسير كربون ستيل واستانلس، وفلانشات ووصلات للاتنين، بالمقاسات والمواصفات اللي تحتاجها.',
      en:'Carbon steel and stainless steel pipes, with flanges and fittings for both, in the sizes and specifications you need.',
      href:'pipes.html', hrefLabel:{ar:'صفحة المواسير',en:'Pipes page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن المواسير والفلانشات.'
    },
    sheets:{
      ar:'ألواح استانلس ستيل وقطاعات وأبواب صاج بمقاسات مختلفة.',
      en:'Stainless steel sheets, steel sections and steel doors in different sizes.',
      href:'sheets-stainless.html', hrefLabel:{ar:'صفحة الألواح والقطاعات',en:'Sheets & sections page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن الألواح والقطاعات.'
    },
    rubber:{
      ar:'ألواح كاوتش وتفلون وبلاستيك، وجوانات وأختام للفلانشات والمواسير.',
      en:'Rubber, PTFE and plastic sheets, plus gaskets and seals for flanges and pipes.',
      href:'gaskets.html', hrefLabel:{ar:'صفحة الكاوتش والجوانات',en:'Rubber & gaskets page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن الكاوتش والجوانات.'
    },
    belts:{
      ar:'سيور وجنازير بمقاسات مختلفة لخطوط الإنتاج وماكينات المصانع.',
      en:'Belts and chains in different sizes for production lines and plant machinery.',
      href:'belts-chains.html', hrefLabel:{ar:'صفحة السيور والجنازير',en:'Belts & chains page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن السيور والجنازير.'
    },
    mech:{
      ar:'كوبلنجات، رولمان بلي، وتروس وتصنيع CNC حسب الرسم أو العينة.',
      en:'Couplings, bearings, and gears and CNC machining to your drawing or sample.',
      href:'couplings.html', hrefLabel:{ar:'صفحة الميكانيكا',en:'Mechanical page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن الكوبلنجات والرولمان بلي.'
    },
    weld:{
      ar:'ماكينات لحام، وأسلاك وأقطاب لحام لكل أنواع اللحام.',
      en:'Welding machines, plus welding wire and electrodes for all welding types.',
      href:'welding-machines.html', hrefLabel:{ar:'صفحة اللحام',en:'Welding page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن ماكينات ومستلزمات اللحام.'
    },
    bolts:{
      ar:'مسامير وصواميل استانلس ومجلفنة بكل المقاسات.',
      en:'Stainless steel and galvanized bolts and nuts in all sizes.',
      href:'bolts.html', hrefLabel:{ar:'صفحة المسامير',en:'Bolts page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن المسامير والصواميل.'
    },
    tools:{
      ar:'عدد يدوية وكهربائية، ومهمات الأمن الصناعي للمصانع والورش.',
      en:'Hand and power tools, and industrial safety equipment for plants and workshops.',
      href:'tools.html', hrefLabel:{ar:'صفحة العدد والمهمات',en:'Tools & safety page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن العدد ومهمات الأمن الصناعي.'
    },
    comp:{
      ar:'كمبروسورات هواء، غسالات ضغط، ومولدات ديزل.',
      en:'Air compressors, pressure washers and diesel generators.',
      href:'compressors-generators.html', hrefLabel:{ar:'صفحة الكمبروسورات',en:'Compressors page'},
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن الكمبروسورات والمولدات.'
    },
    quote:{
      ar:'ابعتلنا الصنف والمقاس والكمية، وهنرد عليك بعرض سعر. تقدر تبعتها على واتساب أو من صفحة طلب عرض سعر.',
      en:'Send us the item, size and quantity and we will come back with a quote. You can send it on WhatsApp or from the request-a-quote page.',
      href:'quote.html', hrefLabel:{ar:'صفحة طلب عرض سعر',en:'Request a quote'},
      chips:['wa','mail','back'],
      wa:'مرحباً، عايز عرض سعر. الصنف: ... المقاس: ... الكمية: ...'
    },
    delivery:{
      ar:'التوصيل من الإسكندرية لكل المحافظات، والتوريد بيتم حسب الكمية والمواصفات والمواعيد المتفق عليها.',
      en:'Delivery from Alexandria to all governorates; supply is arranged around the quantity, specification and agreed dates.',
      chips:['quote','back'],
      wa:'مرحباً، عايز أعرف تفاصيل التوصيل.'
    },
    about:{
      ar:'الشركة المصرية للتوريدات الصناعية بتورّد مستلزمات صناعية: محابس ومواسير وفلانشات ووصلات ومسامير وجوانات وعدد وماكينات لحام. بنشتغل مع معظم شركات البترول والكيماويات والغاز.',
      en:'The Egyptian Company for Industrial Supplies provides industrial materials: valves, pipes, flanges, fittings, bolts, gaskets, tools and welding machines. We work with most petroleum, chemical and gas companies.',
      chips:['products','quote','back'],
      wa:'مرحباً، عايز أعرف أكتر عن الشركة.'
    }
  };

  var curWa = NODES.start.wa;
  var lang = (D.documentElement.getAttribute('lang')||'en').toLowerCase().indexOf('ar')===0 ? 'ar' : 'en';

  function t(pair){ return '<span class="akw-ar">'+pair.ar+'</span><span class="akw-en">'+pair.en+'</span>'; }

  var css = ''
  +'.akw-ar{display:none}'
  +'html[lang^="ar"] .akw-ar{display:inline}'
  +'html[lang^="ar"] .akw-en{display:none}'
  +'#akwRoot{position:fixed;z-index:2147483000;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;font-size:15px;line-height:1.6}'
  +'#akwRoot *{box-sizing:border-box}'
  +'#akwLaunch{position:fixed;z-index:2147483000;display:flex;align-items:center;gap:8px;border:0;cursor:pointer;background:#f2c230;color:#171717;font:600 15px/1 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;padding:14px 18px;border-radius:30px;box-shadow:0 8px 22px rgba(0,0,0,.42),0 0 0 1px rgba(255,255,255,.20);right:18px;bottom:18px}'
  +'#akwLaunch:hover{background:#dbab13}'
  +'#akwLaunch svg{width:20px;height:20px;flex:0 0 auto}'
  +'html[lang^="ar"] #akwLaunch{right:auto;left:18px}'
  +'#akwPanel{position:fixed;z-index:2147483000;right:18px;bottom:84px;width:360px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - 120px);background:#fff;color:#1a2430;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;border:1px solid #d9dee4}'
  +'html[lang^="ar"] #akwPanel{right:auto;left:18px}'
  +'#akwPanel.on{display:flex}'
  +'#akwHead{background:#14181d;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:3px solid #ffbd21}'
  +'#akwHead b{font-size:16px;font-weight:700}'
  +'#akwHead small{display:block;font-size:12px;color:#c8ccd2;font-weight:400;margin-top:2px}'
  +'#akwClose{background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0 2px}'
  +'#akwBody{flex:1 1 auto;overflow-y:auto;padding:14px 14px 6px;background:#f5f6f7;-webkit-overflow-scrolling:touch}'
  +'.akwMsg{max-width:88%;padding:10px 13px;border-radius:14px;margin:0 0 10px;white-space:pre-line;word-wrap:break-word}'
  +'.akwBot{background:#fff;border:1px solid #e2e5e8;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.04)}'
  +'html[lang^="ar"] .akwBot{border-bottom-left-radius:14px;border-bottom-right-radius:4px}'
  +'.akwUser{background:#14181d;color:#fff;margin-left:auto;border-bottom-right-radius:4px}'
  +'html[lang^="ar"] .akwUser{margin-left:0;margin-right:auto;border-bottom-right-radius:14px;border-bottom-left-radius:4px}'
  +'.akwMsg a{color:#168747;font-weight:600}'
  +'.akwChips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}'
  +'.akwChip{border:1px solid #168747;background:#fff;color:#0f6234;border-radius:20px;padding:8px 14px;font:600 14px/1.2 inherit;cursor:pointer}'
  +'.akwChip:hover{background:#168747;color:#fff}'
  +'.akwChip.wa{background:#25D366;border-color:#25D366;color:#073b1c}'
  +'.akwChip.wa:hover{background:#1eb457;color:#073b1c}'
  +'#akwFoot{border-top:1px solid #e2e5e8;background:#fff;padding:8px 14px;font-size:11.5px;color:#5a6673;text-align:center}'
  +'#akwRoot.akw-l-ar .akw-ar{display:inline}'
  +'#akwRoot.akw-l-ar .akw-en{display:none}'
  +'#akwRoot.akw-l-en .akw-en{display:inline}'
  +'#akwRoot.akw-l-en .akw-ar{display:none}'
  +'#akwLang{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:14px;padding:6px 11px;font:600 12px/1 inherit;cursor:pointer}'
  +'#akwLang:hover{background:rgba(255,255,255,.3)}'
  +'#akwHeadTools{display:flex;align-items:center;gap:8px;flex:0 0 auto}'
  +'@media(max-width:700px){#akwLaunch{right:12px;bottom:12px;padding:13px 15px}html[lang^="ar"] #akwLaunch{left:12px;right:auto}#akwPanel{right:12px;left:12px;width:auto;bottom:74px;height:70vh;max-height:calc(100vh - 100px)}html[lang^="ar"] #akwPanel{left:12px;right:12px}#akwLaunch .akw-lbl{display:none}}'
  ;

  function el(tag, cls, html){
    var e = D.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function waUrl(text){ return 'https://wa.me/'+WA+'?text='+encodeURIComponent(text); }
  function mailUrl(text){ return 'mailto:'+MAIL+'?subject='+encodeURIComponent(SUBJECT)+'&body='+encodeURIComponent(text); }

  var style = el('style');
  style.appendChild(D.createTextNode(css));
  D.head.appendChild(style);

  var root = el('div'); root.id = 'akwRoot';
  var launch = el('button','','');
  launch.id = 'akwLaunch'; launch.type='button'; launch.setAttribute('aria-label','Ask ES');
  launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 2.8 6.6 2.8 11c0 2.2 1 4.2 2.7 5.6-.1 1.3-.6 2.6-1.4 3.7 1.6-.3 3-1 4.1-1.9 1.2.4 2.5.6 3.8.6 5.1 0 9.2-3.6 9.2-8s-4.1-8-9.2-8z"/></svg><span class="akw-lbl">'+t({ar:'اسأل المصرية',en:'Ask ES'})+'</span>';

  var panel = el('div'); panel.id='akwPanel'; panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','Ask ES');
  var head = el('div','',''); head.id='akwHead';
  head.innerHTML = '<div><b>'+t({ar:'اسأل المصرية',en:'Ask ES'})+'</b><small>'+t({ar:'مساعد موقع المصرية للتوريدات الصناعية',en:'ES Industrial site assistant'})+'</small></div>';
  var close = el('button','','&times;'); close.id='akwClose'; close.type='button'; close.setAttribute('aria-label','Close');
  var langBtn = el('button','','');
  langBtn.id = 'akwLang'; langBtn.type='button'; langBtn.setAttribute('aria-label','Language');
  var headTools = el('div','',''); headTools.id = 'akwHeadTools';
  headTools.appendChild(langBtn); headTools.appendChild(close);
  head.appendChild(headTools);
  var body = el('div'); body.id='akwBody';
  var foot = el('div','',''); foot.id='akwFoot';
  foot.innerHTML = t({ar:'إجابات جاهزة من كتالوج المصرية — أي سؤال تاني ابعته على واتساب أو إيميل.',en:'Answers from the ES catalogue — anything else, send us a WhatsApp or email.'});
  panel.appendChild(head); panel.appendChild(body); panel.appendChild(foot);

  function scrollBottom(){ body.scrollTop = body.scrollHeight; }

  function addBot(node){
    body.appendChild(el('div','akwMsg akwBot', t(node)));
    if (node.href){
      var p = el('div','akwChips','');
      var a = el('a','akwChip','');
      a.href = node.href;
      a.innerHTML = t(node.hrefLabel||{ar:'افتح الصفحة',en:'Open the page'});
      p.appendChild(a); body.appendChild(p);
    }
    if (node.chips && node.chips.length){
      var row = el('div','akwChips','');
      node.chips.forEach(function(id){
        var c = el('button','akwChip'+(id==='wa'?' wa':''),'');
        c.type='button'; c.innerHTML = t(CHIPS[id]);
        c.onclick = function(){ pick(id); };
        row.appendChild(c);
      });
      body.appendChild(row);
    }
    if (node.wa) curWa = node.wa;
    scrollBottom();
  }
  function addUser(pair){ body.appendChild(el('div','akwMsg akwUser', t(pair))); scrollBottom(); }

  function pick(id){
    if (id==='wa'){ window.open(waUrl(curWa),'_blank','noopener'); return; }
    if (id==='mail'){ window.location.href = mailUrl(curWa); return; }
    if (id==='back'){ addUser(CHIPS.back); addBot(NODES.start); return; }
    addUser(CHIPS[id]||{ar:id,en:id});
    addBot(NODES[id]||NODES.start);
  }

  function applyLang(){
    root.className = 'akw-l-'+lang;
    panel.setAttribute('dir', lang==='ar' ? 'rtl' : 'ltr');
    langBtn.textContent = lang==='ar' ? 'EN' : 'عربي';
  }
  langBtn.onclick = function(){ lang = (lang==='ar' ? 'en' : 'ar'); applyLang(); };
  try{
    new MutationObserver(function(){
      var l = (D.documentElement.getAttribute('lang')||'en').toLowerCase().indexOf('ar')===0 ? 'ar' : 'en';
      if (l !== lang){ lang = l; applyLang(); }
    }).observe(D.documentElement, {attributes:true, attributeFilter:['lang']});
  }catch(e){}
  applyLang();

  launch.onclick = function(){
    var on = panel.classList.toggle('on');
    if (on && !body.childNodes.length) addBot(NODES.start);
    if (on) scrollBottom();
  };
  close.onclick = function(){ panel.classList.remove('on'); };

  root.appendChild(launch); root.appendChild(panel);
  function mount(){ D.body.appendChild(root); }
  if (D.body) mount(); else D.addEventListener('DOMContentLoaded', mount);
})();
