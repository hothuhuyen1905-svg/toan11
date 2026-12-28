/* Ô họ tên, lớp dùng chung cho mọi trang Làm bài: lời nhắc, nhớ tên của lần trước, sửa cách viết cho thống nhất để cô theo dõi được sự tiến bộ. */
window.THI_SINH=(function(){
  var KHOA='thi-sinh-11';
  function doc(){try{return JSON.parse(localStorage.getItem(KHOA)||'null')}catch(e){return null}}
  function gon(x){return x.normalize('NFC').replace(/\s+/g,' ').trim()}
  function ten(x){return gon(x).toLowerCase().replace(/(^|\s)\S/g,function(c){return c.toUpperCase()})}
  function lop(x){return x.normalize('NFC').toUpperCase().replace(/LỚP|LOP/g,'').replace(/[^0-9A-ZÀ-Ỹ]/g,'')}
  function tao(t,x){var e=document.createElement(t);e.textContent=x;return e}
  function nhac(o,x){var s=tao('span',x);s.style.cssText='display:block;font-weight:400;font-size:.88rem;color:#4b5a60;margin-top:3px';o.after(s)}
  /* bạn cú mèo đeo kính: chỉ có ở màn hình nhập tên, màn hình kết quả và trang chủ, không có trong lúc làm bài */
  var NAVY='#13386b',XANH='#3f74b5',KEM='#fdf3da',VANG='#d9a93f',CAM='#ef9f45';
  function cu(kieu){
    var vui=kieu==='gioi',nheo=vui,mat=nheo?
      '<g fill="none" stroke="'+NAVY+'" stroke-width="4.5"><path d="M50 70q10-12 20 0M90 70q10-12 20 0"/></g>':
      '<g class="cu-mat"><circle cx="62" cy="68" r="10" fill="'+NAVY+'"/><circle cx="98" cy="68" r="10" fill="'+NAVY+'"/><g fill="#fff"><circle cx="66" cy="64" r="3.6"/><circle cx="102" cy="64" r="3.6"/><circle cx="59" cy="72" r="1.8"/><circle cx="95" cy="72" r="1.8"/></g></g>',
    but='<g transform="translate(140 88) rotate(18)"><path d="M-6-30h12v42l-6 12-6-12z" fill="#f4c95d"/><path d="M-6 12h12l-6 12z" fill="'+KEM+'"/><path d="M-2 20h4l-2 4z" fill="'+NAVY+'"/><path d="M-6-30h12v7h-12z" fill="#c9d6e6"/><path d="M-6-32a6 6 0 0112 0v3h-12z" fill="#ee8f8f"/></g>',
    sao=function(x,y,k,m){return '<path transform="translate('+x+' '+y+') scale('+k+')" fill="'+m+'" stroke="'+m+'" stroke-width="3" d="M0-10L3-3.500 10-3 4.500 1.800 6.500 9 0 5-6.500 9-4.500 1.800-10-3-3-3.500z"/>'},
    canh=function(d){return '<path fill="'+NAVY+'" d="'+d+'"/>'},
    xuong=[canh('M34 84c-16 8-20 28-12 44 12-4 19-18 18-34z'),canh('M126 84c16 8 20 28 12 44-12-4-19-18-18-34z')],
    len=[canh('M36 92C18 86 8 70 10 54c14 2 28 12 34 26z'),canh('M124 92c18-6 28-22 26-38-14 2-28 12-34 26z')],
    truoc='',sau='';
    if(kieu==='chao'){sau='<g class="cu-vay">'+len[0]+'</g>';truoc=but+'<path fill="'+NAVY+'" d="M124 84c16 2 24 10 24 20-10 8-24 6-32-4z"/>'}
    else if(vui){sau=len[0]+len[1];truoc=sao(12,34,.9,VANG)+sao(148,32,.9,VANG)+sao(24,14,.5,CAM)+sao(134,12,.5,'#6fa3dc')+
      '<path d="M80 6l36 13-36 13-36-13z" fill="'+NAVY+'"/><path d="M60 25v9c10 6 30 6 40 0v-9l-20 7z" fill="#0b2447"/><path d="M80 19l30 5v12" fill="none" stroke="'+VANG+'" stroke-width="2.500"/><circle cx="110" cy="38" r="3.500" fill="'+VANG+'"/>'}
    else if(kieu==='sach'){sau=xuong[0]+xuong[1];truoc='<path d="M80 108c-12-8-28-8-40-4v30c12-4 28-4 40 4 12-8 28-8 40-4v-30c-12-4-28-4-40 4z" fill="#fff" stroke="'+VANG+'" stroke-width="4"/><path d="M80 108v30M49 114c8-2 16-1 22 2M49 122c8-2 16-1 22 2M111 114c-8-2-16-1-22 2M111 122c-8-2-16-1-22 2" fill="none" stroke="#b9cfe8" stroke-width="2.500"/>'+canh('M30 108c0 10 6 16 14 16 3-6 0-14-6-18z')+canh('M130 108c0 10-6 16-14 16-3-6 0-14 6-18z')}
    else{sau=xuong[0]+xuong[1];truoc='<g fill="#5fae6e"><path d="M80 106c-3-14-14-18-24-16 1 11 11 18 24 16z"/><path d="M80 102c2-15 13-21 25-19 0 12-11 21-25 19z"/></g><path d="M80 120V98" stroke="#3f8a50" stroke-width="4" fill="none"/><path d="M62 116h36l-5 26H67z" fill="'+CAM+'"/><path d="M59 112h42v8H59z" fill="#d9822b"/>'+canh('M32 112c4 10 16 18 32 18 2-6-2-10-8-12-8-2-14-6-18-12z')+canh('M128 112c-4 10-16 18-32 18-2-6 2-10 8-12 8-2 14-6 18-12z')}
    return '<svg class="cu" viewBox="0 0 160 160" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="80" cy="152" rx="40" ry="5" fill="'+NAVY+'" opacity=".12"/>'+
      '<path d="M60 144v7M67 145v7M93 145v7M100 144v7" stroke="'+CAM+'" stroke-width="6"/>'+sau+
      '<path fill="'+XANH+'" d="M36 28c10 1 18 5 24 9 12-4 28-4 40 0 6-4 14-8 24-9 1 12-1 21-4 28 8 14 10 30 10 44 0 30-20 48-50 48s-50-18-50-48c0-14 2-30 10-44-3-7-5-16-4-28z"/>'+
      '<ellipse cx="80" cy="116" rx="31" ry="29" fill="'+KEM+'"/><path d="M66 106q5 6 10 0M84 106q5 6 10 0M75 118q5 6 10 0M60 118q5 6 10 0M90 118q5 6 10 0" fill="none" stroke="#e6cf97" stroke-width="3"/>'+
      '<circle cx="60" cy="68" r="21" fill="#fff"/><circle cx="100" cy="68" r="21" fill="#fff"/>'+mat+
      '<g fill="none" stroke="'+VANG+'" stroke-width="4"><circle cx="60" cy="68" r="21"/><circle cx="100" cy="68" r="21"/><path d="M39 64l-8-4M121 64l8-4"/></g>'+
      '<path d="M73 82q7-5 14 0l-7 11z" fill="'+CAM+'"/><g fill="#f3a6a0" opacity=".75"><ellipse cx="41" cy="92" rx="6.500" ry="4"/><ellipse cx="119" cy="92" rx="6.500" ry="4"/></g>'+truoc+'</svg>'}
  function loi(kieu,dam,x){var d=tao('div','');d.className='cu-loi';d.innerHTML=cu(kieu);var p=tao('p',''),b=tao('b',dam);p.append(b,document.createTextNode(x));d.append(p);return d}
  /* có điểm rồi thì hiện lời động viên ngay dưới điểm */
  function dongVien(){
    var e=document.querySelector('.diem');if(!e||document.querySelector('.cu-kq'))return !!e;
    var s=e.textContent.replace(/[^\d,.\/]/g,'').replace(/,/g,'.').split('/'),t=s[0]/s[1];if(!(t>=0))return true;
    var r=t>=.9?['gioi','Xuất sắc!',' Em giữ vững phong độ này nhé.']:t>=.8?['gioi','Giỏi lắm!',' Thêm một chút nữa là trọn vẹn rồi.']:t>=.65?['sach','Khá tốt!',' Em xem lại mấy câu sai là lên điểm ngay.']:t>=.5?['sach','Em làm được rồi đấy!',' Xem lại các câu sai để lần sau chắc hơn nhé.']:['mam','Không sao cả!',' Mỗi lần luyện là một lần lớn thêm. Em xem lại các câu sai rồi thử tiếp nhé.'];
    var d=loi(r[0],r[1],r[2]);d.classList.add('cu-kq');e.after(d);return true}
  /* thay ô gõ lớp bằng danh sách trong cau-hinh.js; "Lớp khác" mới hiện ô gõ. Ô gõ vẫn giữ lớp được chọn để trang gửi đi như cũ */
  function chonLop(l,ds,cu){
    var s=document.createElement('select');s.required=true;s.setAttribute('aria-label','Lớp');
    s.style.cssText='display:block;width:100%;font:inherit;font-weight:400;padding:9px 12px;min-height:44px;border:1.5px solid #9fb0b4;border-radius:8px;margin-top:4px;background:#fff;color:inherit';
    [['','Chọn lớp của em']].concat(ds.map(function(x){return [x,x]}),[['khac','Lớp khác']]).forEach(function(x){var o=tao('option',x[1]);o.value=x[0];s.append(o)});
    function doi(){var k=s.value==='khac';l.style.display=k?'':'none';l.required=k;l.value=k?'':s.value;l.setCustomValidity('')}
    l.before(s);l.setAttribute('aria-label','Tên lớp khác');
    if(cu)s.value=ds.indexOf(cu.lop)>=0?cu.lop:cu.khac?'khac':'';
    doi();if(cu&&s.value==='khac')l.value=cu.lop;
    s.addEventListener('change',function(){doi();if(s.value==='khac')l.focus()});
    return {o:s,xoa:function(){s.value='';doi()}}}
  /* gọi ngay sau khi dựng biểu mẫu, trước khi trang gắn việc "Bắt đầu làm bài" */
  function gan(f){
    var t=f.elements.ten,l=f.elements.lop,cu=doc(),ds=(window.CAC_LOP||[]).map(lop).filter(function(x){return x}),c=ds.length?chonLop(l,ds,cu):null;
    t.placeholder='Nguyễn Văn An';l.placeholder=c?'Gõ đủ khối và tên lớp, ví dụ 11B1':'11A9';
    nhac(t,'Ghi đủ họ tên, có dấu. Lần nào cũng ghi giống nhau để cô theo dõi được sự tiến bộ của em.');
    nhac(l,(c?'':'Ghi như trường đặt, ví dụ 11A9. ')+'Trong lớp có bạn trùng cả họ tên thì em ghi thêm số thứ tự sau tên, ví dụ: Nguyễn Văn An 15.');
    if(cu){t.value=cu.ten;if(!c)l.value=cu.lop;var p=tao('p','Máy nhớ tên lần trước: '+cu.ten+(l.value?', lớp '+l.value:'')+'. '),b=tao('button','Không phải em, nhập lại');b.type='button';
      b.style.cssText='font:inherit;font-weight:600;color:#13386b;background:#fff;border:1.5px solid #13386b;border-radius:8px;padding:4px 12px;min-height:38px;cursor:pointer';
      b.addEventListener('click',function(){quen();t.value=l.value='';if(c)c.xoa();p.remove();t.focus()});p.append(b);f.querySelector('h2').after(p)}
    f.querySelector('h2').before(loi('chao','Chào em!',' Hít thở sâu, đọc kỹ đề rồi mình bắt đầu nhé.'));
    if(!dongVien()&&window.MutationObserver){var ob=new MutationObserver(function(){if(dongVien())ob.disconnect()});ob.observe(document.body,{childList:true,subtree:true})}
    t.addEventListener('input',function(){t.setCustomValidity('')});l.addEventListener('input',function(){l.setCustomValidity('')});if(c)c.o.addEventListener('change',function(){c.o.setCustomValidity('')});
    f.addEventListener('submit',function(e){
      t.value=ten(t.value);l.value=lop(l.value);
      var x=t.value.split(' ').length<2?[t,'Em ghi đủ cả họ và tên nhé.']:c&&!c.o.value?[c.o,'Em chọn lớp nhé.']:!/^1[0-2][A-ZÀ-Ỹ]/.test(l.value)?[l,'Em ghi đủ khối và tên lớp nhé, ví dụ 11B1.']:null;
      if(x){e.preventDefault();e.stopImmediatePropagation();x[0].setCustomValidity(x[1]);x[0].reportValidity();return}
      try{localStorage.setItem(KHOA,JSON.stringify({ten:t.value,lop:l.value,khac:c&&c.o.value==='khac'?1:0}))}catch(err){}},true)}
  function quen(){try{localStorage.removeItem(KHOA)}catch(e){}}
  /* sau khi bài đã gửi xong: làm lại, hoặc nhường máy cho bạn khác */
  function lamLai(cha,khoaBai){
    if(cha.querySelector('.lam-lai'))return;var d=tao('p','');d.className='lam-lai';d.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
    [['Làm lại đề này',0],['Bạn khác làm trên máy này',1]].forEach(function(x){var b=tao('button',x[0]);b.type='button';
      b.style.cssText='font:inherit;font-weight:600;color:#13386b;background:#fff;border:1.5px solid #13386b;border-radius:10px;padding:8px 16px;min-height:44px;cursor:pointer';
      b.addEventListener('click',function(){if(!b.dataset.hoi){b.dataset.hoi=1;b.textContent='Kết quả đang xem sẽ đóng lại. Bấm lần nữa';setTimeout(function(){delete b.dataset.hoi;b.textContent=x[0]},5000);return}
        try{localStorage.removeItem(khoaBai)}catch(e){}if(x[1])quen();scrollTo(0,0);location.reload()});d.append(b)});
    cha.append(d)}
  return {gan:gan,lamLai:lamLai,cu:cu};
})();
