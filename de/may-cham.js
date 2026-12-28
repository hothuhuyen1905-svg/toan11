(function(){
'use strict';
var D=JSON.parse(document.getElementById('du-lieu').textContent),than=document.getElementById('than'),cc=document.getElementById('cong-cu');
var CAU=[].slice.call(document.querySelectorAll('.cau'));
var KHOA='de-toan:'+location.pathname+':'+D.ma+':'+D.ban;
function doc(){try{return JSON.parse(localStorage.getItem(KHOA)||'null')}catch(e){return null}}
function ghi(o){try{localStorage.setItem(KHOA,JSON.stringify(o))}catch(e){}}
function tao(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function nut(x,f,cha,c){var b=tao('button',c,x);b.type='button';b.addEventListener('click',f);(cha||cc).append(b);return b}
function so(v){return String(v).replace(/\s/g,'').replace('−','-').replace(',','.')}
function bang(a,b){a=so(a);b=so(b);if(a==='')return false;return a===b||(!isNaN(a)&&!isNaN(b)&&Math.abs(a-b)<1e-9)}
/* đọc / đặt câu trả lời của một câu */
function lay(c){var l=c.dataset.loai,x;
  if(l==='mc'){x=c.querySelector('.p.chon');return x?x.dataset.k:''}
  if(l==='tf')return [].map.call(c.querySelectorAll('.y'),function(y){var b=y.querySelector('.chon');return b?b.dataset.k:'-'}).join('');
  x=c.querySelector('input,textarea');return x?x.value.trim():''}
function dat(c,v){var l=c.dataset.loai;if(!v)return;
  if(l==='mc'){var p=c.querySelector('.p[data-k="'+v+'"]');if(p)p.classList.add('chon')}
  else if(l==='tf')c.querySelectorAll('.y').forEach(function(y,i){var b=y.querySelector('[data-k="'+v[i]+'"]');if(b)b.classList.add('chon')});
  else c.querySelector('input,textarea').value=v}
function daLam(c){var v=lay(c);return c.dataset.loai==='tf'?/[DS]/.test(v):v!==''}
function diemCau(l,v,k){
  if(l==='mc')return v===k?.25:0;
  if(l==='sa')return bang(v,k)?.5:0;
  if(l==='tf'){var n=0;for(var i=0;i<4;i++)n+=v[i]===k[i];return n*.25}
  return 0}
function chuDA(l,k){return l==='tf'?k.split('').map(function(x,i){return 'abcd'[i]+') '+(x==='D'?'Đúng':'Sai')}).join(' · '):k}
/* tô đúng/sai; lo = lộ cả đáp án đúng */
function to(c,lo){var l=c.dataset.loai,k=c.dataset.da,v=lay(c);
  if(l==='mc')c.querySelectorAll('.p').forEach(function(p){p.classList.toggle('dung',p.dataset.k===k&&(lo||v===k));p.classList.toggle('sai',p.dataset.k===v&&v!==k)});
  if(l==='tf')c.querySelectorAll('.y').forEach(function(y,i){y.querySelectorAll('button').forEach(function(b){var ch=b.classList.contains('chon');b.classList.toggle('dung',b.dataset.k===k[i]&&(lo||ch));b.classList.toggle('sai',ch&&b.dataset.k!==k[i])})});
  if(l==='sa'){var i=c.querySelector('input');i.classList.toggle('dung',bang(v,k));i.classList.toggle('sai',v!==''&&!bang(v,k))}}
function boTo(c){c.querySelectorAll('.dung,.sai').forEach(function(x){x.classList.remove('dung','sai')});var b=c.querySelector('.bao');if(b)b.textContent=''}
function dungHet(c){var l=c.dataset.loai;return l==='tf'?lay(c)===c.dataset.da:l==='sa'?bang(lay(c),c.dataset.da):lay(c)===c.dataset.da}
var khoa=false,saiKhiDoi=function(){};
than.addEventListener('click',function(ev){
  var b=ev.target.closest('button');if(!b)return;var c=b.closest('.cau');if(!c)return;
  if(b.classList.contains('p')){
    if(khoa||c.dataset.xong)return;
    c.querySelectorAll('.p').forEach(function(x){x.classList.toggle('chon',x===b)});
    if(D.ban!=='lam-bai')kiem(c);saiKhiDoi(c);
  }else if(b.parentNode.classList.contains('nut2')){
    if(khoa||c.dataset.xong)return;
    boTo(c);b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('chon',x===b)});saiKhiDoi(c);
  }else if(b.classList.contains('kt'))kiem(c);
  else if(b.classList.contains('hd')){to(c,true);c.querySelector('.bao').textContent='Đáp án: '+chuDA(c.dataset.loai,c.dataset.da)}
  else if(b.classList.contains('lgb'))moLG(c,c.querySelector('.lg').hidden);
  else if(b.classList.contains('tex')){var t='\\begin{ex}'+b.dataset.tex+'\n\\end{ex}';
    var ok=function(){b.textContent='Đã chép ✓';setTimeout(function(){b.textContent='Chép mã LaTeX'},1500)};
    var tay=function(){var a=tao('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove();ok()};
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,tay);else tay()}
});
than.addEventListener('input',function(ev){var c=ev.target.closest('.cau');if(c){boTo(c);saiKhiDoi(c)}});
than.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&ev.target.tagName==='INPUT'){var c=ev.target.closest('.cau');if(c&&c.dataset.da!==undefined&&D.ban!=='lam-bai')kiem(c)}});
function moLG(c,mo){var g=c.querySelector('.lg'),b=c.querySelector('.lgb');if(!g)return;g.hidden=!mo;b.textContent=mo?'Ẩn lời giải':'Xem lời giải';b.setAttribute('aria-expanded',mo)}
function kiem(c){var bao=c.querySelector('.bao');
  if(!daLam(c)||(c.dataset.loai==='tf'&&/-/.test(lay(c)))){bao.textContent='Em trả lời đủ rồi bấm Kiểm tra nhé.';return}
  var ok=dungHet(c);to(c,D.ban==='luyen-tap');
  bao.textContent=ok?'✓ Chính xác!':D.ban==='luyen-tap'?'✗ Chưa đúng. Đáp án: '+chuDA(c.dataset.loai,c.dataset.da):'✗ Chưa đúng, em thử lại.';
  if(D.ban==='luyen-tap'){c.dataset.xong=ok?'dung':'sai';moLG(c,true)}
  saiKhiDoi(c)}
/* ===== Bài giảng ===== */
function baiGiang(){
  var het=nut('Hiện tất cả lời giải',function(){var mo=het.getAttribute('aria-pressed')!=='true';het.setAttribute('aria-pressed',mo);het.textContent=mo?'Ẩn tất cả lời giải':'Hiện tất cả lời giải';CAU.forEach(function(c){moLG(c,mo)})});
  than.prepend(bangSo(function(c){c.scrollIntoView({behavior:'smooth'})}));
}
function bangSo(f){var d=tao('nav','bangso'),truoc='';d.setAttribute('aria-label','Danh sách câu');var p=0;
  CAU.forEach(function(c){if(c.dataset.loai!==truoc){truoc=c.dataset.loai;p++;d.append(tao('i','',['','I','II','III','IV','V','VI'][p]))}
    var b=nut(c.querySelector('.so').textContent.replace('Câu ',''),function(){f(c)},d);b.dataset.c=c.dataset.n;b.setAttribute('aria-label','Phần '+p+' câu '+b.textContent)});
  return d}
function nutSo(c){return than.querySelector('.bangso [data-c="'+c.dataset.n+'"]')}
/* ===== Luyện tập ===== */
function luyenTap(){
  var st=doc()||{i:0,v:{},x:{}},bs=bangSo(function(c){den(CAU.indexOf(c))}),dem=tao('span');
  than.prepend(bs);cc.append(dem);
  nut('Làm lại',function(){try{localStorage.removeItem(KHOA)}catch(e){}location.reload()});
  document.querySelectorAll('.phan').forEach(function(h){h.hidden=true});
  var d=tao('div','dieu');nut('← Câu trước',function(){den(i-1)},d,'nutto');nut('Câu sau →',function(){den(i+1)},d,'nutto');than.append(d);
  CAU.forEach(function(c){dat(c,st.v[c.dataset.n]);if(st.x[c.dataset.n]){c.dataset.xong=st.x[c.dataset.n];to(c,true);moLG(c,true);var n=c.querySelector('input');if(n)n.readOnly=true}});
  var i=Math.min(st.i||0,CAU.length-1);
  function cap(){var x=0,y=0;CAU.forEach(function(c){var b=nutSo(c),k=c.dataset.xong;b.classList.toggle('dung',k==='dung');b.classList.toggle('sai',k==='sai');b.classList.toggle('nay',CAU[i]===c);if(k){y++;x+=k==='dung'}});dem.textContent='Đúng '+x+'/'+y+' · đã làm '+y+'/'+CAU.length}
  function luu(){st={i:i,v:{},x:{}};CAU.forEach(function(c){st.v[c.dataset.n]=lay(c);if(c.dataset.xong)st.x[c.dataset.n]=c.dataset.xong});ghi(st)}
  function den(k){if(k<0||k>=CAU.length)return;i=k;CAU.forEach(function(c,j){c.hidden=j!==i});d.children[0].disabled=i===0;d.children[1].disabled=i===CAU.length-1;cap();luu()}
  saiKhiDoi=function(c){if(c.dataset.xong){var n=c.querySelector('input');if(n)n.readOnly=true}cap();luu()};
  den(i)}
/* ===== Làm bài ===== */
function lamBai(){
  var st=doc()||{},dh=tao('span','dongho'),gio;cc.append(dh);
  var bs=bangSo(function(c){c.scrollIntoView({behavior:'smooth'})}),kq=tao('div','the'),dau=tao('form','the'),nop;
  kq.hidden=true;
  dau.innerHTML='<h2>Thông tin thí sinh</h2><label>Họ và tên<input name="ten" required maxlength="80" autocomplete="name"></label><label>Lớp<input name="lop" required maxlength="20"></label><p></p><button class="nutto">Bắt đầu làm bài</button>';
  dau.querySelector('p').textContent='Thời gian '+D.phut+' phút, tính từ lúc bấm Bắt đầu. Hết giờ bài tự nộp. Tải lại trang không mất bài.'+(D.gas?' Họ tên, lớp và bài làm được gửi về bảng điểm của giáo viên.':'');
  than.prepend(dau,kq,bs);
  nop=nut('Nộp bài',function(){var t=CAU.filter(function(c){return !daLam(c)}).length;
    if(!nop.dataset.hoi){nop.dataset.hoi=1;nop.textContent=(t?'Còn '+t+' câu trống. ':'')+'Bấm lần nữa để nộp';setTimeout(function(){delete nop.dataset.hoi;nop.textContent='Nộp bài'},5000);return}
    ketThuc()},than,'nutto');
  function hien(m){[].forEach.call(than.children,function(x){if(x!==dau&&x!==kq)x.hidden=!m});dau.hidden=m}
  function tick(){var c=Math.ceil((st.het-Date.now())/1000);if(c<=0){dh.textContent='HẾT GIỜ';ketThuc();return}
    dh.textContent=('0'+Math.floor(c/60)).slice(-2)+':'+('0'+c%60).slice(-2)}
  function chay(){hien(true);CAU.forEach(function(c){dat(c,(st.v||{})[c.dataset.n])});CAU.forEach(dau1);gio=setInterval(tick,500);tick()}
  function dau1(c){nutSo(c).classList.toggle('day',daLam(c))}
  function gom(){var v={};CAU.forEach(function(c){v[c.dataset.n]=lay(c)});return v}
  saiKhiDoi=function(c){dau1(c);st.v=gom();ghi(st)};
  dau.addEventListener('submit',function(ev){ev.preventDefault();st={ten:dau.ten.value.trim(),lop:dau.lop.value.trim(),het:Date.now()+D.phut*6e4,bat:Date.now(),luot:Date.now().toString(36)+Math.random().toString(36).slice(2,9),v:{}};if(!st.ten||!st.lop)return;ghi(st);chay()});
  function khoaBai(){khoa=true;clearInterval(gio);dh.textContent='ĐÃ NỘP';nop.hidden=true;CAU.forEach(function(c){c.querySelectorAll('input,textarea').forEach(function(x){x.readOnly=true})})}
  function ketThuc(){if(st.nop)return;st.v=gom();st.nop=Date.now();ghi(st);khoaBai();cham()}
  function ra(o){st.kq=o;ghi(st);kq.hidden=false;kq.textContent='';
    kq.append(tao('h2','','Kết quả của '+st.ten+' ('+st.lop+')'));
    var f=function(x){return (Math.round(x*100)/100).toLocaleString('vi-VN')};
    kq.append(tao('p','diem',f(o.diem)+' / '+f(o.tong)+' điểm'));
    if(o.tong>0&&o.tong!==10)kq.append(tao('p','','Quy về thang 10: '+f(o.diem/o.tong*10)));
    if(D.coTuLuan)kq.append(tao('p','','Chưa gồm phần tự luận, thầy cô chấm riêng.'));
    CAU.forEach(function(c){var r=(o.cau||{})[c.dataset.n],b=nutSo(c);if(r===undefined)return;b.classList.remove('day');b.classList.add(r==='dung'?'dung':'sai');
      if(c.dataset.da!==undefined)to(c,true);else if(c.dataset.loai==='mc'){var p=c.querySelector('.p.chon');if(p)p.classList.add(r==='dung'?'dung':'sai')}});
    kq.scrollIntoView()}
  function cho(x,lai){kq.hidden=false;kq.textContent='';kq.append(tao('p','',x));if(lai)nut('Gửi lại',cham,kq,'nutto')}
  var dang=false;
  function cham(){
    if(!D.gas){var o={diem:0,tong:0,cau:{}},m={mc:.25,tf:1,sa:.5,tl:0};CAU.forEach(function(c){var l=c.dataset.loai,s=diemCau(l,st.v[c.dataset.n]||'',c.dataset.da);o.diem+=s;o.tong+=m[l];if(l!=='tl')o.cau[c.dataset.n]=s===m[l]?'dung':'sai'});ra(o);return}
    if(dang)return;dang=true;cho('Đang gửi bài…');
    /* text/plain để trình duyệt không hỏi trước (preflight), Apps Script không trả lời loại yêu cầu đó */
    fetch(D.gas,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({ma:D.ma,ten:st.ten,lop:st.lop,luot:st.luot,giay:Math.round((st.nop-st.bat)/1000),v:st.v})})
    .then(function(r){return r.json()}).then(function(o){dang=false;if(o.loi)cho('Máy chủ báo: '+o.loi+'. Em báo thầy cô, bài vẫn được giữ trên máy này.',true);else ra(o)})
    .catch(function(){dang=false;cho('Chưa gửi được, có thể do mạng. Em giữ nguyên trang này, bài sẽ tự gửi lại khi có mạng.',true)})}
  window.addEventListener('online',function(){if(st.nop&&!st.kq)cham()});
  if(st.nop){chay();khoaBai();if(st.kq)ra(st.kq);else cham()}else if(st.het)chay();else hien(false)}
/* ===== Trình chiếu ===== */
function trinhChieu(){
  var i=0,co=1.5,dem=tao('span'),net={},cv=tao('canvas'),but=false,g;cv.id='ve';than.append(cv);
  var t=nut('◀',function(){den(i-1)});t.setAttribute('aria-label','Câu trước');cc.append(dem);
  var s=nut('▶',function(){den(i+1)});s.setAttribute('aria-label','Câu sau');
  nut('A−',function(){cỡ(-.15)});nut('A+',function(){cỡ(.15)});
  var b=nut('Bút',function(){but=!but;b.setAttribute('aria-pressed',but);cv.classList.toggle('bat',but)});b.setAttribute('aria-pressed',false);
  nut('Xóa nét',function(){net[i]=[];ve()});
  var dhb=nut('Bấm giờ',function(){if(g){clearInterval(g);g=null;dhb.textContent='Bấm giờ';return}var h=Date.now()+12e4;g=setInterval(function f(){var c=Math.max(0,Math.ceil((h-Date.now())/1000));dhb.textContent=Math.floor(c/60)+':'+('0'+c%60).slice(-2);if(!c){clearInterval(g);g=null;dhb.textContent='Hết giờ'}},250)});
  nut('Toàn màn hình',function(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()});
  function cỡ(d){co=Math.min(3,Math.max(.8,co+d));document.body.style.setProperty('--co',co);setTimeout(ve,60)}
  function den(k){if(k<0||k>=CAU.length)return;CAU[i].classList.remove('nay');i=k;CAU[i].classList.add('nay');than.scrollTop=0;dem.textContent=(i+1)+'/'+CAU.length;ve()}
  function ve(){var w=than.clientWidth,h=Math.max(than.clientHeight,CAU[i].offsetHeight+20),r=window.devicePixelRatio||1;cv.style.width=w+'px';cv.style.height=h+'px';cv.width=w*r;cv.height=h*r;var x=cv.getContext('2d');x.scale(r,r);x.strokeStyle='#C62828';x.lineWidth=3;x.lineCap=x.lineJoin='round';(net[i]||[]).forEach(function(n){x.beginPath();n.forEach(function(p,j){j?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.stroke()})}
  var dangVe=null;
  cv.addEventListener('pointerdown',function(e){if(!but)return;cv.setPointerCapture(e.pointerId);dangVe=[[e.offsetX,e.offsetY]];(net[i]=net[i]||[]).push(dangVe)});
  cv.addEventListener('pointermove',function(e){if(dangVe){dangVe.push([e.offsetX,e.offsetY]);ve()}});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){dangVe=null})});
  document.addEventListener('keydown',function(e){if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown')den(i+1);if(e.key==='ArrowLeft'||e.key==='PageUp')den(i-1)});
  window.addEventListener('resize',ve);than.addEventListener('click',function(){setTimeout(ve,30)});den(0)}
({'bai-giang':baiGiang,'luyen-tap':luyenTap,'lam-bai':lamBai,'trinh-chieu':trinhChieu})[D.ban]();
})();

