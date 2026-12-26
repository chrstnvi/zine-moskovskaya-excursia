(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toggle = (id, parent, openText, closedText) => {
    const button = $(id);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      if(parent) parent.classList.toggle('is-open',open);
      if(openText) button.textContent = open ? openText : closedText;
    });
  };
  toggle('hero-book', null);
  $('hero-book').addEventListener('click', () => {
    const open = $('hero-book').getAttribute('aria-expanded') === 'true';
    $('hero-book').setAttribute('aria-label', open?'Закрыть зин':'Открыть зин');
    $('book-label').textContent=open?'Нажми, чтобы закрыть':'Нажми на обложку';
  });
  toggle('strip-toggle',document.querySelector('.landscape-stage'),'Свернуть →','Потянуть ←');
  toggle('slit-toggle',document.querySelector('.pressure-stage'),'Опустить лист ↓','Приподнять лист ↗');
  const foil=document.querySelector('.foil-stage');
  foil.addEventListener('pointermove',e=>{
    if(reduce)return;
    const rect=foil.getBoundingClientRect();
    foil.style.setProperty('--light-x', ((e.clientX-rect.x)/rect.width*100)+'%');
    foil.style.setProperty('--light-y', ((e.clientY-rect.y)/rect.height*100)+'%');
  });
  const scroller=document.querySelector('.slogan__scroller');
  const poster=$('poster-progress');
  const syncPoster=()=>{const max=scroller.scrollWidth-scroller.clientWidth;poster.value=max?Math.round(scroller.scrollLeft/max*100):0;};
  scroller.addEventListener('scroll',syncPoster,{passive:true});
  poster.addEventListener('input',()=>{scroller.scrollLeft=(scroller.scrollWidth-scroller.clientWidth)*poster.value/100;});
  $('poster-prev').addEventListener('click',()=>scroller.scrollBy({left:-scroller.clientWidth*.65,behavior:reduce?'auto':'smooth'}));
  $('poster-next').addEventListener('click',()=>scroller.scrollBy({left:scroller.clientWidth*.65,behavior:reduce?'auto':'smooth'}));
  const names=['Обложка','Миля за милей','Директора','Священная Москва','Москва пузырится','ОНИ приближаются','Кремль','Золото','Не пускают','Полумрак','Гид','Ликвидация','Детские ясли','Плакат','Так-то, детки!','Портрет мальчика','Обожествление','Халаты','Мир глазами Памелы','Задняя обложка'];
  const large=new Set(['00','01','02','05','06','07','08','09','10','15','16','33','34','35']);
  const pageFile=i=>{
    const n=i===25?'14-text':i===26?'14-fold':String(i>26?i-2:i).padStart(2,'0');
    return 'assets/editorial/'+(large.has(n)?'large-'+n+(['33','34'].includes(n)?'.jpg':'.png'):'medium-'+n+'.png');
  };
  const index=$('reader-index'), left=$('page-left'),right=$('page-right'),range=$('reader-range');
  let stop=0;
  names.forEach((name,i)=>{
    const b=document.createElement('button');b.type='button';b.textContent=String(i+1).padStart(2,'0');b.title=name;b.setAttribute('aria-label',name);b.addEventListener('click',()=>show(i));index.append(b);
  });
  function show(n){
    stop=Math.max(0,Math.min(19,n));
    left.hidden=stop===0||stop===19;
    const r=stop===0?0:stop===19?37:stop*2;
    if(!left.hidden){left.src=pageFile(r-1);left.alt=names[stop]+', левая сторона';}
    right.src=pageFile(r);right.alt=names[stop]+(left.hidden?'':', правая сторона');
    $('reader-number').textContent=String(stop+1).padStart(2,'0')+' / 20';
    $('reader-title').textContent=names[stop];
    $('reader-next').disabled=stop===19;$('reader-back').disabled=stop===0;range.value=stop;
    [...index.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===stop)));
  }
  $('reader-back').addEventListener('click',()=>show(stop-1));
  $('reader-next').addEventListener('click',()=>show(stop+1));
  range.addEventListener('input',()=>show(+range.value));
  show(0);
})();
