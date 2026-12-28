import {sound} from '../audio.js';

const pages=[
  `askımm ❤️

sana yılbaşında ne alsam diye düşünürken aklıma böyle bi şey geldi. başta bu kadar uğraşırım diye düşünmüyodum da biraz abartmış olabilirim ahahahahaha`,
  `21 nisandan beri yaşadığımız şeyleri elimden geldiğince koymaya çalıştım buraya. kesin unuttuğum bi sürü şey vardır sen söylersin artık onları da 😝

yaparken bazılarına tekrar tekrar güldüm valla. umarım sen de eğlenmişsindir bitanem`,
  `iyi ki o gün buluşmuşuz iyi ki tanımışım seni. bu sene başıma gelen en güzel şey sensin askımm

beraber geçirdiğimiz her gün için esekk ederimm ❤️ daha bi sürü yeni yıla beraber girelim

seni çok seviyorum bitanem. mutlu yıllarr ❤️`
];

export function openLetter(onRead){
  const dialog=document.getElementById('new-year-letter');
  if(dialog.open)return;
  const body=dialog.querySelector('p'),back=dialog.querySelector('.letter-back');
  const next=dialog.querySelector('.letter-next'),close=dialog.querySelector('.letter-close');
  let page=0;
  const show=()=>{
    body.textContent=pages[page];
    body.scrollTop=0;
    dialog.querySelector('output').textContent=(page+1)+' / '+pages.length;
    next.textContent=page===pages.length-1?(onRead?'Devam et ♥':'Kapat'):'Sonraki sayfa →';
    back.disabled=!page;
    sound.playCardFlip();
  };
  close.hidden=!!onRead;
  dialog.oncancel=e=>{if(onRead)e.preventDefault()};
  close.onclick=()=>dialog.close();
  back.onclick=()=>{if(page>0){page--;show()}};
  next.onclick=()=>{
    if(page<pages.length-1){page++;show();return}
    dialog.close();
    onRead?.();
  };
  show();dialog.showModal();next.focus({preventScroll:true});
}
