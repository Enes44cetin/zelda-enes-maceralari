import {PHYSICS, aabbOverlap} from './physics.js';
import {sound} from '../audio.js';
import {chats, visitors, bumps, cones, mud, herd, ramps, trail, trailStart, trailEnd, roadEnd, hikeHazards} from '../levels/level7.js';
import {drawNovember} from './november_art.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ground=365;
function initHazards(list){
  return (list||[]).map((h,i)=>({
    ...h,
    startX:h.x,
    startY:h.y,
    dir:h.dir||1,
    vx:(h.dir||1)*(h.speed||64),
    phase:h.phase??i*0.8,
    defeated:false,
    fadeTimer:0,
    aggro:false,
    honkCooldown:0,
    buzzed:false,
  }));
}
export class November {
  constructor(game){
    this.g=game;
    this.falls=0;
    this.tap=()=>{if(!game.paused)this.tapped=true};
    game.canvas.addEventListener('pointerdown',this.tap);
    this.enter('campus');
    this.checkpoint=game.level.spawn;
    game.player.outfit='october';game.player.campusBag=true;
  }
  dispose(){
    this.deskMode(false);
    this.g.canvas.removeEventListener('pointerdown',this.tap);
    this.g.actionBtnEl.classList.add('hidden');
    this.g.callbacks.onBirthdayScene(false);
  }
  deskMode(active){
    this.g.canvas.parentElement.classList.toggle('desk-mode',active);
  }
  enter(scene){
    this.deskMode(scene==='desk');
    if(scene==='pair'||scene==='cafe'){
      if(!this.photo){
        this.photo=new Image();
        this.photo.src='fotolar/kalp_kafe.jpg';
      }
    }
    Object.assign(this,{scene,x:95,y:ground,vx:0,vy:0,age:0,cycle:0,face:1,land:true,
      notice:null,action:'',timer:0,lock:0,hit:0,stumble:0,lines:null,wait:0,
      balance:0,fall:0,muddy:0,effects:[],stars:[],visited:new Set(),phase:0,
      hazards:[],stompGrace:0});
    this.g.floatingTexts=[];
    this.g.bubble=null;
    const bgm={road:'race',rink:'festival',cafe:'mackbear',morning:'night'}[scene];
    if(bgm)sound.setBgmMode(bgm);
    this.g.input.reset();
    this.g.callbacks.onBirthdayScene(['steam','hug','finish','turn','pair','cafe','photo','dawn','morning'].includes(scene));
    this.button('');
    if(scene==='campus'){
      this.hazards=initHazards(this.g.level.hazards);
      for(const p of this.g.platforms)if(p.oneWay)this.stars.push({x:p.x+p.w/2,y:p.y-38});
      for(const [x,y] of [[430,271],[1920,260],[2935,283],[3240,294]])this.stars.push({x,y});
    }else if(scene==='road'||scene==='ice'){
      for(let x=315;x<4000;x+=215)this.stars.push({x,y:ground-40-65*(x%3===0)});
    }
    if(scene==='road'){
      this.g.camera.x=0;
      this.hazards=initHazards(hikeHazards);
      Object.assign(this,{riding:true,returning:false,dirty:false,wet:false,engineBeat:0,suspension:0,
        other:{x:-81,y:ground,vx:0,vy:0,cycle:0,land:true,suspension:0}});
      this.stars=[];
      for(let x=385;x<roadEnd;x+=253)if(x<trailStart||x>trailEnd)this.stars.push({x,y:ground-68});
      for(const p of trail)this.stars.push({x:p.x+p.w/2,y:p.y-52});
      for(const x of ramps)this.stars.push({x:x+132,y:196});
    }
    if(scene==='ice'){
      this.g.camera.x=0;
      this.pendingFall=false;this.zx=274;this.zv=0;this.zCycle=0;this.skateCycle=0;this.brake=0;
      this.traces=[];
      this.skaters=[1320,2580].map(x=>({x,y:306,passed:false}));
    }
    if(scene==='ice')for(const x of bumps)this.stars.push({x:x+86,y:214});
  }
  button(title){
    this.action=title;
    const btn=this.g.actionBtnEl;
    btn.classList.toggle('hidden',!title);
    if(title){
      btn.querySelector('.touch-action-label').textContent=title;
      btn.setAttribute('aria-label',title);
    }
  }
  chat(key,next){
    this.deskMode(false);this.key=key;
    this.lines=chats[key];this.index=0;this.next=next;this.timer=0;
    this.button('');this.g.input.reset();this.g.callbacks.onBirthdayScene(true);
  }
  advance(){
    if(this.scene==='cafe'&&this.index===1&&this.timer<.79)return;
    if(this.timer<.25||this.scene==='morning'&&this.timer<1.1)return;
    sound.playUiTap();this.timer=0;
    if(++this.index<this.lines.length)return;
    this.lines=null;
    if(this.next==='ice')this.enter('ice');
    if(this.next==='desk')this.enter('desk');
    if(this.next==='lake'){this.award(0);this.enter('steam')}
    if(this.next==='turn')this.enter('turn');
    if(this.next==='hug'){this.award(2);this.enter('hug')}
    if(this.next==='finish')this.enter('finish');
    this.g.input.reset();
  }
  points(n){this.g.score+=n;this.g._emitHud()}
  award(i){
    const m=this.g.collectibles[i];
    if(m.collected)return;
    m.collected=true;this.g.starsCollected++;this.points(100);
    sound.playStar();this.g.callbacks.onMemoryCollected({...m,levelId:7});
  }
  say(text,d=2){this.notice=text;this.wait=d}
  burst(color,count=10){
    for(let i=0;i<count;i++)this.effects.push({x:this.x,y:this.y-7,v:(Math.random()-.72)*200,vy:-70-160*Math.random(),life:.55,color});
  }
  update(dt){
    const g=this.g,input=g.input;
    const walking=this.scene==='campus'||(this.scene==='road'&&!this.riding);
    const jump=walking&&!this.lines?false:input.consumeJumpPressed(),action=input.consumeActionPressed(),press=this.tapped||jump||action;
    this.tapped=false;this.timer+=dt;this.age+=dt;
    if((this.wait-=dt)<=0)this.notice=null;
    if(this.lines){if(press)this.advance();return}
    const s=this.scene;
    if(s==='campus'){
      this.campus(dt);
      this.collect(dt);
      return;
    }
    if(s==='desk'){
      const ready=this.timer>=1.25;
      if(ready&&!this.saved&&!this.action)this.button('🎒 ARKADAŞIM GELİYO!');
      if(ready&&action&&!this.saved){
        this.saved=true;this.timer=0;this.button('');
        this.points(25);sound.playGuideCheer();
      }
      if(this.saved&&this.timer>.89){
        this.saved=false;this.timer=0;
        if(++this.phase===visitors.length)this.chat('desk','lake');
      }else if(!this.saved&&this.timer>4.3){
        this.button('');this.timer=.5;this.say('bi saniye, çantam orda!',1.1);sound.playSplat();
      }
      return;
    }
    if(s==='steam'){if(this.age>3.4)this.enter('road');return}
    if(s==='turn'){
      if(!this.phase&&press){this.phase=1;this.timer=0;this.button('');sound.playSplat()}
      if(this.phase&&this.timer>2.5){this.award(1);this.enter('rink');this.chat('rink','ice')}
      return;
    }
    if(s==='pair'){
      if(this.age>6){this.enter('cafe');this.chat('cafe','hug')}
      return;
    }
    if(s==='hug'){
      if(this.age>3.3){
        if(this.photo?.naturalWidth){
          sound.playCameraShutter();
          this.enter('photo');
        }else this.enter('dawn');
      }
      return;
    }
    if(s==='photo'){
      if(press&&this.age>1)this.age=Math.max(this.age,2.95);
      if(this.age>=3.6)this.enter('dawn');
      return;
    }
    if(s==='dawn'){
      if(this.age>2.45){
        this.enter('morning');sound.playClick();this.chat('morning','finish');
      }
      return;
    }
    if(s==='finish'){
      if(this.age>1.7&&!g.levelFinished){
        g.levelFinished=true;g.paused=true;sound.playWin();
        g.callbacks.onLevelComplete({level:g.level,stars:g.starsCollected,score:g.score});
      }
      return;
    }
    if(s==='road')return this.updateRoad(dt,jump);
    this.move(dt,jump,action||press);
  }
  loseBalance(){
    this.falls++;this.fall=1.35;this.vx*=.52;sound.playSplat();
    this.say(['oha çok kayıyo bu ya','Zelda   •   askımm iyi misinn ahahaha','3 oldu bu ya 😭'][this.falls-1]||'bi dur yaa');
  }
  move(dt,jump,action){
    const g=this.g;
    const dir=Number(g.input.right)-Number(g.input.left);
    this.hit=Math.max(0,this.hit-dt);
    this.fall=Math.max(0,this.fall-dt);
    // İlk sendeleme hikâyeye ait. Yere değmeden düşüş pozu başlamaz.
    if(this.pendingFall && this.land){
      this.pendingFall=false;
      this.loseBalance();
    }
    if(this.balance>0){
      this.balance-=dt;
      if(action||jump){
        this.balance=0;this.points(35);this.say('heee öğrendim bak 😎');sound.playCoin();
        this.burst('#c5faff');jump=false;
      }else if(this.balance<=0){
        if(this.land)this.loseBalance();else this.pendingFall=true;
      }
      if(this.balance<=0)this.button('');
    }
    const braking=dir*this.vx<0;
    this.brake+=((braking?1:0)-this.brake)*Math.min(1,dt*12);
    const target=this.fall?0:dir*(this.hit?162:285);
    const accel=this.fall?470:braking?620:dir?367:99;
    this.vx+=clamp(target-this.vx,-accel*dt,accel*dt);
    if(dir)this.face=dir;
    if(jump&&this.land&&!this.fall&&!this.pendingFall){
      this.vy=-419;this.land=false;sound.playJump();
    }
    const old=this.x;
    this.x=Math.max(45,this.x+this.vx*dt);this.cycle+=Math.abs(this.x-old)*.063;
    this.vy+=1160*dt;this.y+=this.vy*dt;this.land=false;
    if(this.y>=ground){this.y=ground;this.vy=0;this.land=true}
    this.skate(old,dt);
    this.collect(dt);
  }
  collect(dt){
    for(const star of this.stars){
      if(!star.got&&Math.abs(star.x-this.x)<30&&star.y>this.y-100&&star.y<this.y+9){
        star.got=true;this.points(10);sound.playCoin();this.burst('#ffdf6e',5);
      }
    }
    for(const p of this.effects){p.life-=dt;p.x+=p.v*dt;p.vy+=530*dt;p.y+=p.vy*dt}
    this.effects=this.effects.filter(p=>p.life>0);
    for(let i=this.g.floatingTexts.length-1;i>=0;i--){
      const ft=this.g.floatingTexts[i];
      ft.life-=dt;ft.y+=ft.vy*dt;
      if(ft.life<=0)this.g.floatingTexts.splice(i,1);
    }
    if(this.stompGrace>0)this.stompGrace=Math.max(0,this.stompGrace-dt);
  }
  campus(dt){
    const g=this.g,p=g.player;
    for(const item of g.platforms)item.bounceOffset=Math.max(0,item.bounceOffset-dt);
    for(const key of ['zeldaDm','enesDm','bubble']){
      if(g[key]&&(g[key].timer-=dt)<=0)g[key]=null;
    }
    if(!g.zeldaDm&&!g.enesDm&&this.phase<chats.campus.length){
      const [who,text]=chats.campus[this.phase++];
      const note={text,sender:who+' • WhatsApp',duration:3.1};
      if(who==='Zelda')g.showZeldaDm(note);else g.showEnesDm(note);
    }
    const prevY=p.y;
    p.update(dt,g.input,g.platforms,g.level.width,{
      onJump:()=>{sound.playJump();this.burst('#ffedba',4)},
      onLand:()=>this.burst('#fff1de',4),
      onSkidDust:()=>this.burst('#f5d4a3',2)
    });
    if(p.onGround&&p.groundPlatform?.spring){
      p.groundPlatform.bounceOffset=.32;p.bounceUp(PHYSICS.TRAMPOLINE_VELOCITY);
      sound.playTrampoline();
    }
    this.x=p.x+p.w/2;this.y=p.y+p.h;this.face=p.facing;
    for(const cp of g.checkpoints){
      if(!cp.activated&&this.x>=cp.x&&p.onGround){
        cp.activated=true;this.checkpoint=cp;sound.playCheckpoint();
      }
    }
    for(let i=0;i<3;i++){
      const {x,y}=this.sheet(i);
      if(!this.visited.has(i)&&Math.abs(x-this.x)<39&&y>p.y-14&&y<this.y){
        this.visited.add(i);sound.playCardFlip();
        if(p.vy>=0&&prevY+p.h<=y+18){
          p.bounceUp(-415);this.stompGrace=0.22;this.points(20);
          this.burst('#fff3b0',8);
          g.addFloatingText('Notları kaptım! +20 📄',x,y-14,'#fef08a',15);
          if(!g.bubble)g.showBubble(['kolaymış bu ya 😎','slaytı da geçtik!','iktisatı bile ezdim! 😂'][i],1.4);
        }else if(i===2&&p.invincibleTimer<=0){
          p.triggerHurt(-1);g.lives--;g._emitHud();sound.playHurt();
          g.showBubble('yine mi iktisat 😭',1.8);
        }else{
          p.setExpression('saskin',.7,'sweat');
          if(!g.bubble)g.showBubble(['bi siz eksiktiniz ya','bu da mı sınavda','yine mi iktisat 😭'][i],1.35);
        }
      }
    }
    this.updateHazards(dt,p,prevY,g.level.width,true);
    if(p.y>g.viewH+50||g.lives<=0){
      const cp=this.checkpoint;
      p.respawnAt(cp.x,cp.y);this.x=cp.x+p.w/2;this.y=cp.y;
      g.camera.snapTo(this.x,g.viewW,g.level.width);
      g.lives=g.lives>1?g.lives-1:g.maxLives;g._emitHud();sound.playRespawn();
    }
    g.camera.update(this.x,p.facing,g.viewW,g.level.width,dt);
    if(this.x>3660&&p.onGround&&p.groundPlatform?.style==='floor'){
      this.chat('found','desk');
    }
  }
  updateHazards(dt,p,prevY,width,canLoseLife){
    const g=this.g,pCenter=p.x+p.w/2,pFoot=p.y+p.h;
    for(const h of this.hazards){
      if(h.defeated){
        if(h.fadeTimer>0)h.fadeTimer=Math.max(0,h.fadeTimer-dt);
        continue;
      }
      if(h.type==='psycho_goose'){
        if(h.honkCooldown>0)h.honkCooldown=Math.max(0,h.honkCooldown-dt);
        const minX=h.minX??h.startX-85,maxX=h.maxX??h.startX+85;
        const gCenter=h.x+h.w/2,wasAggro=h.aggro;
        h.aggro=Math.abs(pCenter-gCenter)<205&&Math.abs(pFoot-(h.y+h.h))<92;
        if(h.aggro){
          h.dir=pCenter<gCenter?-1:1;
          if(!wasAggro&&h.honkCooldown<=0){sound.playGooseHonk();h.honkCooldown=2.6}
        }
        const spd=(h.speed||68)*(h.aggro?1.4:1);
        h.x+=h.dir*spd*dt;
        if(h.x<=minX){h.x=minX;h.dir=1}
        else if(h.x+h.w>=maxX){h.x=maxX-h.w;h.dir=-1}
        h.vx=h.dir*spd;h.y=h.startY;
      }else if(h.motion==='patrol'){
        const minX=h.minX??h.startX-80,maxX=h.maxX??h.startX+80;
        const spd=h.speed||60;
        h.x+=h.dir*spd*dt;
        if(h.x<=minX){h.x=minX;h.dir=1}
        else if(h.x+h.w>=maxX){h.x=maxX-h.w;h.dir=-1}
        h.vx=h.dir*spd;h.y=h.startY;
      }else if(h.motion==='float'){
        const freq=h.freq||2.4;
        h.y=h.startY+Math.sin(this.age*freq+h.phase)*(h.ampY||22);
        h.x=h.startX+Math.cos(this.age*freq*0.7+h.phase)*(h.ampX||32);
      }

      const pBox={x:p.x+7,y:p.y+8,w:p.w-14,h:p.h-10};
      const hBox={x:h.x+5,y:h.y+5,w:h.w-10,h:h.h-10};
      if(!aabbOverlap(pBox,hBox))continue;

      const stompFromAbove=p.vy>=0&&(prevY+p.h)<=h.y+Math.max(16,h.h*0.48);
      if(stompFromAbove){
        this.stompGrace=0.25;
        if(h.type==='psycho_goose'){
          p.bounceUp(-455);sound.playGooseHonk();
          this.burst('#ffffff',8);
          g.addFloatingText('VAK! 🦢',h.x+h.w/2,h.y-14,'#fde68a',16);
        }else if(h.type==='phone_walker'){
          p.bounceUp(-455);sound.playKumpirBounce();
          this.points(20);this.burst('#bae6fd',8);
          g.addFloatingText('Önüne bak kanka! +20',h.x+h.w/2,h.y-14,'#fef08a',15);
        }else if(h.type==='giant_fly'){
          h.defeated=true;p.bounceUp(-430);sound.playSplat();
          this.points(25);this.burst('#c4b5fd',9);
          g.addFloatingText('Hop! +25 🪰',h.x+h.w/2,h.y-12,'#e9d5ff',16);
        }
        continue;
      }

      if(p.invincibleTimer<=0&&this.stompGrace<=0){
        const pushDir=pCenter<(h.x+h.w/2)?-1:1;
        sound.playHurt();
        p.setExpression('saskin',1.1,'sweat');
        p.hurtShakeTimer=0.35;p.invincibleTimer=1.55;
        p.vx=pushDir*175;p.vy=-245;p.onGround=false;
        this.burst('#fda4af',8);
        if(canLoseLife){
          g.lives=Math.max(0,g.lives-1);g._emitHud();
          g.showBubble(h.hurtBubble||'Önüne baksana kanka!',2);
        }else{
          this.say(h.hurtBubble||'Göl sineği rahat bırakmıyo! 🪰',1.8);
        }
      }
    }
  }
  sheet(i){
    return {x:[735,1670,3190][i]+40*Math.cos(this.age*1.9+i),y:228+41*Math.sin(this.age*2+i*5)};
  }
  // Motorlar kendi teker konumlarına göre sıçrar. İkinci sürücü aradaki mesafeyi kapatır.
  drive(dt,jump){
    const g=this.g,dir=Number(g.input.right)-Number(g.input.left);
    const other=this.other;
    const gap=this.x-other.x-176;
    this.vx+=clamp(dir*342-this.vx,-820*dt,820*dt);
    other.vx+=clamp(clamp(this.vx+gap*3,-345,379)-other.vx,-760*dt,760*dt);
    for(const bike of [this,other]){
      const old=bike.x;
      const wet=bike.land&&mud.some(x=>old>=x&&old<x+163);
      if(wet&&!bike.wet){
        bike.dirty=true;
        if(bike===this){this.burst('#945235',17);sound.playSplat()}
      }
      bike.wet=wet;
      const speed=bike.vx*(wet?(old>1800&&old<trailStart ? .63:.81):1);
      bike.x=Math.max(bike===this?(this.returning?trailEnd:95):-81,old+speed*dt);
      bike.cycle+=(bike.x-old)/17;
      const launch=ramps.some(x=>old<x&&bike.x>=x);
      if(bike.land&&(launch||(jump&&bike===this))){
        bike.vy=launch?-545:-465;bike.land=false;
        if(bike===this){
          sound.playJump();
          if(launch){
            this.points(20);
            g.addFloatingText('Uçuyoruz! +20 🛵',this.x,this.y-88,'#fef08a',16);
          }
        }
      }
      bike.vy+=PHYSICS.GRAVITY*dt;bike.y+=bike.vy*dt;
      if(bike.y>=ground){
        if(!bike.land)bike.suspension=1;
        bike.y=ground;bike.vy=0;bike.land=true;
      }
      bike.suspension=Math.max(0,bike.suspension-3.5*dt);
      if(herd.some(x=>old<x&&bike.x>=x)&&bike.y>320){
        bike.vx*=.5;
        if(bike===this)this.say('mööö 🐃');
      }
    }
    if(Math.abs(this.vx)>10&&(this.engineBeat-=dt)<=0){
      this.engineBeat=.16;
      sound.playTone(56+Math.abs(this.vx)*.18,{type:'triangle',duration:.2,volume:.034,slideTo:71});
    }
    if(!this.returning&&this.x>=trailStart&&this.land){
      this.riding=false;this.x=trailStart;this.vx=0;
      this._resetSalih(trailStart-78,ground);this.lastDry=trailStart;this.dirty=true;
      const p=g.player;
      p.respawnAt(this.x-p.w/2,ground);
      p.invincibleTimer=0;p.hurtShakeTimer=0;p.campusBag=false;
      this.say('Salih   •   olm üstümüz başımız çamur oldu 😂',2.5);
    }
    if(this.x>=roadEnd&&this.land){this.vx=0;this.chat('lake','turn')}
  }
  _resetSalih(x,y){
    const sx=Math.max(trailStart-85,x);
    this.path=[{x:sx,y,t:this.age-0.5,land:true,dir:1}];
    this.salihPos={x:sx,y,vx:0,vy:0,dir:1,land:true,cycle:0,moving:false};
  }
  _updateSalih(dt,p){
    if(!this.salihPos)this._resetSalih(this.x-72,this.y);
    const f=this.salihPos,prevX=f.x,prevY=f.y;
    const x=this.x,y=this.y;
    this.path.push({x,y,t:this.age,land:p.onGround,dir:p.facing});
    while(this.path.length>2&&this.path[0].t<this.age-1.6)this.path.shift();

    const standing=p.onGround&&Math.abs(p.vx)<16;
    let targetX=f.x,targetY=y,targetLand=p.onGround,targetDir=p.facing;
    if(!standing&&this.path.length>1){
      const targetTime=this.age-0.33;
      let i=0;
      while(i<this.path.length-2&&this.path[i+1].t<targetTime)i++;
      const a=this.path[i],b=this.path[i+1];
      const u=Math.max(0,Math.min(1,(targetTime-a.t)/Math.max(0.001,b.t-a.t)));
      const sx=a.x+(b.x-a.x)*u,sy=a.y+(b.y-a.y)*u;
      const sDir=u<0.5?a.dir:b.dir;
      targetX=sx-sDir*24;targetY=sy;targetLand=a.land&&b.land;targetDir=sDir;
      if(targetLand&&p.onGround&&Math.abs(targetY-y)<18&&Math.abs(targetX-x)<56){
        targetX=x+(f.x<=x?-1:1)*62;
      }
    }else if(p.onGround){
      const floor=p.groundPlatform;
      let side=f.x<=x?-1:1;
      if(floor){
        const leftSpace=x-floor.x-18,rightSpace=floor.x+floor.w-x-18;
        if(side<0&&leftSpace<42&&rightSpace>leftSpace)side=1;
        else if(side>0&&rightSpace<42&&leftSpace>rightSpace)side=-1;
        const gap=Math.min(68,Math.max(46,side<0?leftSpace:rightSpace));
        targetX=Math.max(floor.x+16,Math.min(floor.x+floor.w-16,x+side*gap));
      }else targetX=x+side*68;
      targetY=y;targetLand=true;targetDir=x>=f.x?1:-1;
    }
    const dx=targetX-f.x,dy=targetY-f.y,dist=Math.hypot(dx,dy);
    const rateX=dist>190?12.5:dist>80?9.2:7.0;
    const rateY=dist>140?14.5:11.5;
    f.x+=dx*Math.min(1,dt*rateX);
    f.y+=dy*Math.min(1,dt*rateY);
    const safeDt=Math.max(0.008,dt);
    f.vx=(f.x-prevX)/safeDt;f.vy=(f.y-prevY)/safeDt;
    f.land=targetLand&&Math.abs(dy)<11&&Math.abs(f.vy)<110;
    f.moving=f.land&&Math.abs(f.vx)>20;
    f.dir=Math.abs(f.vx)>18?(f.vx>0?1:-1):(standing?(x>=f.x?1:-1):targetDir);
    f.cycle=f.moving?f.cycle+dt*Math.min(13,Math.max(6.5,Math.abs(f.vx)*0.052)):0;
  }
  hike(dt){
    const g=this.g,p=g.player;
    const prevY=p.y;
    p.update(dt,g.input,trail,roadEnd+800,{
      onJump:()=>{sound.playJump();this.burst('#d38957',5)},
      onLand:()=>this.burst('#a86739',6)
    });
    p.x=Math.max(p.x,trailStart-p.w/2);
    this.x=p.x+p.w/2;this.y=p.y+p.h;
    this.updateHazards(dt,p,prevY,roadEnd+800,false);
    if(p.onGround&&this.x>=3750)this.lastDry=3700;
    if(this.y>510){
      p.respawnAt(this.lastDry-p.w/2,this.lastDry===trailStart?ground:339);
      this.x=this.lastDry;this.y=p.y+p.h;this._resetSalih(this.x-72,this.y);
      g.camera.snapTo(this.x,g.viewW,roadEnd+900);
      this.say('offf balçık ya',1.1);sound.playSplat();
    }
    this._updateSalih(dt,p);
    if(this.x>=trailEnd&&p.onGround){
      this.riding=true;this.returning=true;this.vx=Math.max(0,p.vx);
      Object.assign(this.other,{x:this.x-176,y:ground,vx:this.vx,vy:0,land:true});
      this.say('Akif   •   hadi bin',1.4);
    }
  }
  updateRoad(dt,jump){
    if(this.riding)this.drive(dt,jump);else this.hike(dt);
    this.g.camera.update(this.x,1,this.g.viewW,roadEnd+1100,dt);
    this.collect(dt);
  }
  skate(old,dt){
    this.g.camera.update(this.x,this.face,this.g.viewW,5300,dt);
    const speed=Math.abs(this.vx);
    for(const rider of this.skaters){
      rider.y=325+37*Math.sin(this.age*2+rider.x);
      if(!rider.passed&&old<rider.x&&this.x>=rider.x){
        rider.passed=true;
        if(rider.y>337&&this.y>317){
          this.hit=.52;this.burst('#cbeeff',8);sound.playSplat();
          this.say('pardon hocam! ⛸️',1.6);
        }else{
          this.points(20);sound.playCoin();
          this.g.addFloatingText('Hop! +20 ⛸️',rider.x,this.y-88,'#fef08a',16);
        }
      }
    }
    this.skateCycle+=dt*(2+speed*.014);
    // Zelda önden kayar, bekler ve düşüşte Enes'e yaklaşır.
    const gap=this.zx-this.x;
    const desired=this.fall?clamp((85-gap)*3,-165,195):clamp(295+(150-gap)*2,-122,354);
    this.zv+=clamp(desired-this.zv,-434*dt,434*dt);
    this.zx=Math.max(this.x+85,this.zx+dt*this.zv);
    this.zCycle+=dt*(2+Math.abs(this.zv)*.015);
    if(this.land&&speed>55&&(this.traceTimer=(this.traceTimer||0)-dt)<=0){
      this.traceTimer=.048;
      this.traces.push({x:this.x,y:365+Math.sin(this.skateCycle)*4,born:this.age});
    }
    while(this.traces.length&&this.age-this.traces[0].born>1.2)this.traces.shift();
    if(this.land&&Math.abs(this.vx)>110&&(this.skid=(this.skid||0)-dt)<=0){
      this.skid=.16;this.burst('#ffffff',3);
    }
    for(const x of bumps)if(old<x&&this.x>=x&&this.land&&!this.fall&&!this.balance&&!this.pendingFall){
      this.vy=-472;this.land=false;sound.playTrampoline();
      this.points(15);this.g.addFloatingText('Süper atlayış! ❄️',x+18,this.y-85,'#bae6fd',16);
    }
    for(const x of cones)if(old<x&&this.x>=x&&!this.visited.has(x)){
      this.visited.add(x);
      if(this.y>332){
        this.hit=.6;this.burst('#beefff',9);sound.playLeafSlip();
        this.say('koniye girdim ya 😂',1.6);
      }else{
        this.points(20);sound.playCoin();
        this.g.addFloatingText('Hop! +20 ⛸️',x,this.y-85,'#fef08a',16);
      }
    }
    if(old<735&&this.x>=735&&!this.visited.has(735)){
      this.visited.add(735);this.pendingFall=true;
    }
    for(const x of [1680,2860])if(old<x&&this.x>=x&&!this.visited.has(x)){
      this.visited.add(x);this.balance=1.6;this.button('⚖ Dengeni koru!');sound.playClick();
    }
    if(this.x>=4100&&this.land&&!this.fall){
      const offset=this.x-this.g.camera.x;
      this.pairStart={offset,gap:this.zx-this.x,left:this.g.camera.x};
      this.enter('pair');
    }
  }
  render(c){drawNovember(c,this,this.g.viewW,this.g.elapsed)}
}
