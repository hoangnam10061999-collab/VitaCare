'use strict';
// Dữ liệu giả lập. Mỗi bác sĩ phụ trách một chuyên khoa.
const doctors=[
 {name:'Nguyễn Hà An',dept:'Nội tổng quát',fee:180000,room:'A.101',desc:'Khám sức khỏe tổng quát',bio:'Tiếp nhận lượt khám ban đầu cho người lớn. Người đặt lịch có thể chọn buổi sáng hoặc buổi chiều.'},
 {name:'Lê Minh Quân',dept:'Tim mạch',fee:250000,room:'A.203',desc:'Khám chuyên khoa tim mạch',bio:'Phụ trách các buổi khám chuyên khoa tim mạch theo lịch hẹn tại tầng hai, khu A.'},
 {name:'Trần Thanh Mai',dept:'Nhi khoa',fee:200000,room:'B.102',desc:'Khám sức khỏe trẻ em',bio:'Phụ trách phòng khám dành cho trẻ em. Khu chờ dành cho gia đình nằm cạnh phòng khám.'},
 {name:'Phạm Đức Huy',dept:'Da liễu',fee:220000,room:'B.205',desc:'Khám da, tóc và móng',bio:'Tiếp nhận các lượt hẹn chuyên khoa da liễu. Quầy hướng dẫn nằm ở lối vào khu B.'}
];
const articles=[
 ['Trước khi đến khám',5,'Cách kiểm tra giờ hẹn, tên bác sĩ và số phòng.','Mở Tra lịch trên chính trình duyệt đã tạo hẹn. Đối chiếu ngày, giờ và bác sĩ trước khi đến quầy. Nếu muốn thay đổi giờ, hủy lịch cũ và chọn một khung giờ khác. Đây là lịch minh họa, không có giá trị tại cơ sở y tế.'],
 ['Vận động mỗi ngày',6,'Đi bộ, đạp xe và vui chơi đều là vận động.','Bạn có cần tới phòng tập mới được tính là vận động? Theo Tổ chức Y tế Thế giới (WHO), đi bộ, đạp xe, chơi thể thao và tham gia trò chơi vận động đều là những hình thức hoạt động thể chất. Một quãng đi bộ tới trạm xe buýt hay một buổi chơi bóng cùng bạn bè cũng là những ví dụ gần gũi. <a class="link" href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener">Nguồn WHO · Physical activity ↗</a>'],
 ['Quản lý mã hẹn trên máy',7,'Tìm mã và hủy lịch trên thiết bị đã dùng.','Mã hẹn chỉ tra được trên cùng trình duyệt và cùng địa chỉ web. Dữ liệu cục bộ có thể mất khi xóa dữ liệu trang. Bản minh họa không dùng hồ sơ bệnh nhân. Không nhập thông tin y tế cá nhân.']
];
const app=document.querySelector('#app');
const $=s=>document.querySelector(s);
const money=n=>n.toLocaleString('vi-VN')+' đ';
const link=(route,text,cls='primary')=>`<a class="${cls}" href="#${route}">${text}</a>`;
const photo=(id,alt,cls='thumbnail')=>`<img src="photo${id}.jpg" class="${cls}" alt="${alt}">`;
const head=(title,desc,tag='VitaCare')=>`<div class="head"><p class="kicker">${tag}</p><h1>${title}</h1><p>${desc}</p></div>`;
const grid=(cards,col='col-md-6 col-xl-3')=>'<div class="row g-3">'+cards.map(c=>'<div class="'+col+'">'+c+'</div>').join('')+'</div>';
const hero=(label,title,body,actions,img,stamp)=>`<section class="hero"><div class="intro"><p class="kicker">${label}</p><h1>${title}</h1><p>${body}</p><div class="choices">${actions}</div></div><div class="heroMedia">${photo(img,'Hình minh họa tại phòng khám','portrait')}<div class="stamp"><span class="dot">✚</span><strong>${stamp}</strong></div></div></section>`;
function departments(){
 return grid(doctors.map((d,i)=>`<a class="tile" href="#doctors/${i}"><span>0${i+1}　 /　 ${d.room}　 ↗</span><h2 class="smalltitle">${d.dept}</h2><p>${d.desc}</p></a>`),'col-6 col-lg-3');
}
function options(selected=-1){
 return doctors.map((d,i)=>`<option value="${i}" ${selected===i?'selected':''}>${d.dept}</option>`).join('');
}
function fold(s){return s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')}
function listDoctors(i){
 app.innerHTML=head('Tìm bác sĩ','Chọn chuyên khoa hoặc nhập tên bác sĩ, có thể gõ không dấu.')+
 `<div class="row g-3 mb-4"><label class="col-md-8">Tên bác sĩ<input type="search" placeholder="Ví dụ, Thanh Mai" id="search"></label><label class="col-md-4">Chuyên khoa<select id="dept"><option value="-1">Tất cả chuyên khoa</option>${options(i)}</select></label></div><div id="result" aria-live="polite"></div>`;
 function filter(){
  let cards=[];
  doctors.forEach((d,j)=>{
   if((+$('#dept').value<0||+$('#dept').value===j)&&fold(d.name).includes(fold($('#search').value)))
    cards.push(`<article>${photo(j,'Chân dung minh họa')}<p class="kicker">${d.dept}</p><h2 class="smalltitle">BS. ${d.name}</h2><p>${money(d.fee)} / lượt</p>${link('profile/'+j,'Xem hồ sơ →','link')}</article>`);
  });
  $('#result').innerHTML=cards.length?grid(cards):'<div class="block">Không có kết quả. Hãy thử tên khác hoặc chọn tất cả chuyên khoa.</div>';
 }
 $('#search').oninput=filter;$('#dept').onchange=filter;filter();
}
// Chỉ lưu mã hẹn, chỉ số bác sĩ, ngày, giờ và trạng thái. Không thu thông tin cá nhân.
const key='vitacare.demo.v1';
let memory=[],persistent=true;
function read(){
 if(!persistent)return memory;
 try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{persistent=false;return memory}
}
function save(rows){
 memory=rows;
 try{localStorage.setItem(key,JSON.stringify(rows))}catch{persistent=false}
}
function dayISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const vnDate=x=>x.split('-').reverse().join('/');
const hours=['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00'];
function free(doc,date,time){
 const at=new Date(date+'T'+time);
 return hours.includes(time)&&at>new Date()&&at.getDay()!==0&&!read().some(r=>!r.cancelled&&r.doc===doc&&r.date===date&&r.time===time);
}
function booking(i){
 const today=new Date(),next=new Date(),end=new Date();
 next.setDate(today.getDate()+1);if(next.getDay()===0)next.setDate(next.getDate()+1);
 end.setDate(today.getDate()+30);
 app.innerHTML=head('Đặt lịch khám','Chọn giờ trong 30 ngày tới theo đồng hồ trên máy. Phòng khám nghỉ Chủ nhật.','Lịch khám mô phỏng')+
 `<div class="row g-4"><div class="col-lg-8"><form class="block"><div class="row g-3">
 <label class="col-sm-6">Chuyên khoa<select id="doc">${options(i)}</select></label>
 <label class="col-sm-6">Ngày khám<input type="date" id="date" min="${dayISO(today)}" max="${dayISO(end)}" value="${dayISO(next)}" required></label></div>
 <fieldset><legend>Khung giờ</legend><div class="slots" id="slots"></div></fieldset>
 <p>Giờ bị gạch đã qua hoặc đã được đặt trên trình duyệt này.</p><div class="msg" role="alert" id="msg"></div><button class="primary">Xác nhận đặt lịch</button></form></div>
 <div class="col-lg-4"><aside class="summary" id="summary" aria-live="polite"></aside></div></div>`;
 let chosen='';
 function show(){
  const d=doctors[+$('#doc').value],date=$('#date').value;
  $('#summary').innerHTML=`<span class="tag">Thông tin lịch hẹn</span><h2>BS. ${d.name}</h2><p>${d.dept} · Phòng ${d.room}</p><strong>${date?vnDate(date):'Chọn ngày'}　 ${chosen||'Chưa chọn giờ'}</strong><strong>Phí minh họa　 ${money(d.fee)}</strong>`;
 }
 function refresh(){
  chosen='';
  const doc=+$('#doc').value,date=$('#date').value;
  $('#slots').innerHTML=hours.map(t=>`<button type="button" aria-pressed="false" class="slot" ${free(doc,date,t)?'':'disabled'}>${t}</button>`).join('');
  $('#msg').textContent=$('.slot:enabled')?'':'Ngày này không còn giờ trống. Vui lòng chọn ngày khác.';
  show();
 }
 $('#doc').onchange=refresh;$('#date').onchange=refresh;
 $('#slots').onclick=e=>{
  if(!e.target.matches('.slot:enabled'))return;
  chosen=e.target.textContent;
  document.querySelectorAll('.slot').forEach(b=>b.setAttribute('aria-pressed',String(b===e.target)));
  $('#msg').textContent='';show();
 };
 $('form').onsubmit=e=>{
  e.preventDefault();const doc=+$('#doc').value,date=$('#date').value;
  if(!chosen){$('#msg').textContent='Hãy chọn một giờ còn trống.';return}
  if(!free(doc,date,chosen)){refresh();$('#msg').textContent='Giờ vừa chọn không còn trống. Hãy chọn lại.';return}
  const rows=read();let code;
  do{code='VC-'+String(Math.floor(Math.random()*900000)+100000)}while(rows.some(r=>r.code===code));
  rows.unshift({doc,date,time:chosen,code,cancelled:false});save(rows);
  location.hash='ticket/'+code;
 };
 refresh();
}
function ticket(r){
 const d=doctors[r.doc],past=new Date(r.date+'T'+r.time)<=new Date();
 return `<article><span class="tag">${r.cancelled?'Đã hủy':past?'Đã qua':'Đã đặt · Mô phỏng'}</span><h2>${r.code}</h2><p>BS. ${d.name} · ${d.dept} · Phòng ${d.room}</p><strong>${vnDate(r.date)}　 ${r.time}　 /　 ${money(d.fee)}</strong><div class="mt-3">${!r.cancelled&&!past?'<button class="danger" data-cancel="'+r.code+'">Hủy lịch</button>':''}</div></article>`;
}
function lookup(code=''){
 app.innerHTML=head(code?'Phiếu hẹn của bạn':'Tra cứu lịch hẹn',persistent?'Chỉ hiển thị các lịch mẫu đã tạo trên trình duyệt này.':'Máy đang chặn lưu trữ. Lịch chỉ tồn tại khi trang còn mở.')+
 '<div class="reading"><label>Mã hẹn<input id="code" type="search" placeholder="VD: VC-123456" maxlength="9"></label><div id="tickets" class="mt-3" aria-live="polite"></div><div class="choices mt-4">'+link('book','Đặt lịch mới')+link('lookup','Tất cả lịch','secondary')+'</div></div>';
 $('#code').value=code;
 function display(){
  const q=$('#code').value.trim().toUpperCase(),rows=read().filter(r=>r.code.includes(q));
  $('#tickets').innerHTML=rows.length?grid(rows.map(ticket),'col-12'):'<p>Không tìm thấy lịch hẹn.</p>';
 }
 $('#code').oninput=display;
 $('a.secondary[href="#lookup"]').onclick=()=>{$('#code').value='';display()};
 $('#tickets').onclick=e=>{
  const code=e.target.dataset.cancel;
  if(code&&confirm('Hủy lịch mẫu '+code+'?')){
   let rows=read(),r=rows.find(x=>x.code===code);if(r){r.cancelled=true;save(rows)}display();
  }
 };
 display();
}
function theme(dark){
 document.body.classList.toggle('dark',dark);$('#theme').textContent=dark?'☀':'☾';
 $('#theme').setAttribute('aria-pressed',String(dark));
 try{localStorage.setItem('vita.dark',String(dark))}catch{}
}
try{theme(localStorage.getItem('vita.dark')==='true')}catch{theme(false)}
$('#theme').onclick=()=>theme(!document.body.classList.contains('dark'));
function render(){
 const [page,id]=location.hash.slice(1).split('/');
 const i=Number.isInteger(+id)&&doctors[+id]?+id:0,d=doctors[i];
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+page));
 switch(page){
 case 'about': app.innerHTML=hero('Giới thiệu','Phòng khám <em>VitaCare</em>','VitaCare là mô hình phòng khám đa khoa giả lập tại Nghệ An. Bốn chuyên khoa tiếp nhận lịch mẫu từ thứ Hai đến thứ Bảy. Tên bác sĩ, hình ảnh và chi phí chỉ để minh họa.',link('departments','Xem chuyên khoa'),4,'Khu tiếp đón · Tầng 1');break;
 case 'departments':app.innerHTML=head('Chuyên khoa','Chọn một chuyên khoa để xem bác sĩ phụ trách và phí khám.')+departments();break;
 case 'doctors':listDoctors(id===undefined?-1:i);break;
 case 'profile':app.innerHTML=hero(d.dept,'BS. '+d.name,d.bio+' Phí khám mẫu '+money(d.fee)+' mỗi lượt.',link('book/'+i,'Đặt lịch khám')+link('doctors','Quay lại','secondary'),i,'Phòng '+d.room+' · '+d.dept);break;
 case 'fees':app.innerHTML=head('Bảng giá khám','Phí minh họa cho một lượt khám, chưa gồm các dịch vụ bổ sung.')+'<div class="block">'+doctors.map((v,j)=>`<div class="priceRow"><strong>${v.dept}</strong><span>BS. ${v.name}</span><strong>${money(v.fee)}</strong>${link('book/'+j,'Đặt lịch →','link')}</div>`).join('')+'</div>';break;
 case 'book':booking(i);break;
 case 'ticket':lookup(id);break;
 case 'lookup':lookup();break;
 case 'news':app.innerHTML=head('Cẩm nang đi khám','Thông tin giúp bạn chuẩn bị và quản lý lịch khám mẫu.')+grid(articles.map(([t,p,desc],j)=>`<article>${photo(p,'Minh họa cẩm nang')}<h2 class="smalltitle">${t}</h2><p>${desc}</p>${link('article/'+j,'Đọc bài →','link')}</article>`),'col-md-4');break;
 case 'article':{const [t,p,desc,body]=articles[i]||articles[0];app.innerHTML='<div class="reading">'+head(t,desc,'Cẩm nang đi khám')+photo(p,'Ảnh minh họa')+'<p>'+body+'</p>'+link('news','← Cẩm nang','secondary')+'</div>';break}
 default:app.innerHTML=hero('VitaCare　 /　 Đặt lịch trực tuyến','Chọn bác sĩ.<br><em>Chủ động giờ khám.</em>','Xem hồ sơ bác sĩ, so sánh phí khám và chọn giờ còn trống ngay trên thiết bị của bạn.',link('book','Đặt lịch khám ↗')+link('doctors','Tìm bác sĩ','secondary'),0,'BS. Nguyễn Hà An · Nội tổng quát')+'<div class="sectionTitle"><h2>Chuyên khoa</h2>'+link('fees','Xem bảng giá →','link')+'</div>'+departments();
 }
 document.title=$('h1').innerText.replaceAll('\n',' ')+' | VitaCare';scrollTo(0,0);
}
window.addEventListener('hashchange',render);
window.addEventListener('storage',e=>{if(e.key===key&&/^#(ticket|lookup)/.test(location.hash))render()});
render();
