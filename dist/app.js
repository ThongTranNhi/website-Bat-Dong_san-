const $$=(selector,scope=document)=>[...scope.querySelectorAll(selector)];
const $=(selector,scope=document)=>scope.querySelector(selector);

const menuButton=$('.menu-button');
const mobileNav=$('.mobile-nav');
menuButton?.addEventListener('click',()=>{
  const open=menuButton.getAttribute('aria-expanded')!=='true';
  menuButton.setAttribute('aria-expanded',String(open));
  mobileNav.classList.toggle('open',open);
  document.body.classList.toggle('menu-open',open);
});
$$('.mobile-nav a').forEach(link=>link.addEventListener('click',()=>{
  menuButton.setAttribute('aria-expanded','false');mobileNav.classList.remove('open');document.body.classList.remove('menu-open');
}));

const tabs=$$('.search-tabs button');
const locationInput=$('#location');
const placeholders={Mua:'Thảo Điền, Quận 1, The Metropole…',Thuê:'Khu vực, tòa nhà hoặc ngân sách…','Dự án':'Tên dự án hoặc chủ đầu tư…'};
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(item=>item.setAttribute('aria-selected','false'));
  tab.setAttribute('aria-selected','true');
  locationInput.placeholder=placeholders[tab.dataset.mode];
}));

$$('.suggestions button').forEach(button=>button.addEventListener('click',()=>{
  locationInput.value=button.dataset.location||'';
  locationInput.focus();
}));

const filterToggle=$('.filter-toggle');
const filters=$('.advanced-filters');
filterToggle?.addEventListener('click',()=>{
  const open=filterToggle.getAttribute('aria-expanded')!=='true';
  filterToggle.setAttribute('aria-expanded',String(open));
  filters.setAttribute('aria-hidden',String(!open));
  filters.classList.toggle('open',open);
  $('span',filterToggle).textContent=open?'−':'＋';
});

$('#property-search')?.addEventListener('submit',event=>{
  event.preventDefault();
  const mode=$('.search-tabs button[aria-selected=true]').dataset.mode.toLowerCase();
  const place=locationInput.value.trim()||'khu vực bạn chọn';
  $('.search-status').textContent=`Demo đã tìm 24 lựa chọn để ${mode} tại ${place}.`;
  $('#properties').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});

let saved=0;
$$('.save-button').forEach(button=>button.addEventListener('click',()=>{
  const active=button.getAttribute('aria-pressed')==='true';
  button.setAttribute('aria-pressed',String(!active));
  saved+=active?-1:1;
  $$('.saved-count').forEach(counter=>counter.textContent=String(saved));
}));
$('.saved-trigger')?.addEventListener('click',()=>{
  $('.search-status').textContent=saved?`Bạn đã lưu ${saved} bất động sản trong phiên demo này.`:'Bạn chưa lưu bất động sản nào.';
  $('#property-search').scrollIntoView({behavior:'smooth',block:'center'});
});

const currency=new Intl.NumberFormat('vi-VN',{maximumFractionDigits:1});
function calculate(){
  const price=Number($('#home-price').value)||0;
  const down=Math.min(Number($('#down-payment').value)||0,price);
  const months=(Number($('#years').value)||20)*12;
  const monthlyRate=(Number($('#rate').value)||0)/1200;
  const principal=Math.max(price-down,0);
  const payment=monthlyRate?principal*monthlyRate*Math.pow(1+monthlyRate,months)/(Math.pow(1+monthlyRate,months)-1):principal/months;
  $('#monthly-payment strong').textContent=`${currency.format(payment/1000000)} triệu ₫`;
}
$$('#calculator input,#calculator select').forEach(control=>control.addEventListener('input',calculate));calculate();

$('#contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  $('.contact-status').textContent='Đã ghi nhận trong phiên demo — chưa có dữ liệu nào được gửi đi.';
  event.currentTarget.reset();
});

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced){$$('.reveal').forEach(item=>item.classList.add('visible'));}
else{
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }),{threshold:.13,rootMargin:'0px 0px -40px'});
  $$('.reveal').forEach(item=>observer.observe(item));
}
