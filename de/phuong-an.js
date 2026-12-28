/* Chân trang: màn hình hẹp thì mỗi ý một hàng, không rớt lẻ chữ */
(function(){
  var f=document.querySelector('footer');if(!f||f.children.length)return;
  var ds=f.textContent.trim().split(/ (·|—) /);f.textContent='';
  ds.forEach(function(x,i){var e=document.createElement('span');e.className=i%2?'ft-noi':'ft-y';e.textContent=i%2?' '+x+' ':x;f.appendChild(e)});
})();
/* Phương án có công thức dài thì tự xếp 2 cột hoặc 1 cột, không bị cắt chữ */
(function(){
  if(!window.ResizeObserver)return;
  function vua(pa){
    if(!pa.offsetWidth)return;
    var cot=['','1fr 1fr','1fr'],i=pa.classList.contains('cot4')?0:pa.classList.contains('cot2')?0:3;
    if(i===3)return;
    var ch=[].slice.call(pa.querySelectorAll('.p>span'));ch.forEach(function(s){s.style.fontSize=''});
    for(;i<3;i++){
      pa.style.gridTemplateColumns=cot[i];
      if(!ch.some(function(s){return s.scrollWidth>s.clientWidth+1}))return;
    }
    ch.forEach(function(s){if(s.scrollWidth>s.clientWidth+1)s.style.fontSize=Math.max(.7,Math.floor(97*s.clientWidth/s.scrollWidth)/100)+'em'});
  }
  /* Công thức ngắn thì giữ liền một dòng, chỉ công thức dài mới được xuống dòng */
  function lien(){
    var ds=[].slice.call(document.querySelectorAll('mjx-container')).filter(function(c){return c.offsetWidth&&!c.closest('.p,.bang')});
    ds.forEach(function(c){c.classList.add('lien')});
    ds.map(function(c){
      var k=c.parentElement;while(k&&getComputedStyle(k).display.indexOf('inline')===0)k=k.parentElement;
      return !k||c.getBoundingClientRect().width>k.clientWidth*.6;
    }).forEach(function(dai,i){if(dai)ds[i].classList.remove('lien')});
  }
  var ro=new ResizeObserver(function(ds){ds.forEach(function(d){vua(d.target)})});
  function tim(){document.querySelectorAll('.pa').forEach(function(pa){if(!pa.dataset.vua){pa.dataset.vua=1;ro.observe(pa)}vua(pa)});lien()}
  var hen;function lai(){clearTimeout(hen);hen=setTimeout(tim,60)}
  tim();new MutationObserver(lai).observe(document.body,{childList:true,subtree:true});
  addEventListener('load',lai);addEventListener('resize',lai);
  document.addEventListener('click',lai);document.addEventListener('toggle',lai,true);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lai);
})();
