import {PHYSICS} from './physics.js';
import {sound} from '../audio.js';
import {chats, visitors, bumps, cones, mud, herd, ramps, trail, trailStart, trailEnd, roadEnd} from '../levels/level7.js';
import {drawNovember} from './november_art.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ground=365;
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
        this.photo.src='fotolar/kalp_kafe.png';
      }
    }
    Object.assign(this,{scene,x:95,y:ground,vx:0,vy:0,age:0,cycle:0,face:1,land:true,
      notice:null,action:'',timer:0,lock:0,hit:0,stumble:0,lines:null,wait:0,
      balance:0,fall:0,muddy:0,effects:[],stars:[],visited:new Set(),phase:0});
    const bgm={road:'race',rink:'festival',cafe:'mackbear',morning:'night'}[scene];
    if(bgm)sound.setBgmMode(bgm);
    this.g.input.reset();
    this.g.callbacks.onBirthdayScene(['steam','hug','finish','turn','pair','cafe','photo','dawn','morning'].includes(scene));
    this.button('');
    if(scene==='campus'){
      for(const p of this.g.platforms)if(p.oneWay)this.stars.push({x:p.x+p.w/2,y:p.y-38});
      for(const [x,y] of [[430,271],[1920,260],[2935,283],[3240,294]])this.stars.push({x,y});
    }else if(scene==='road'||scene==='ice'){
      for(let x=315;x<4000;x+=215)this.stars.push({x,y:ground-40-65*(x%3===0)});
    }
    if(scene==='road'){
      this.g.camera.x=0;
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
        if(i===2&&p.invincibleTimer<=0){
          p.triggerHurt(-1);g.lives--;g._emitHud();
        }else p.setExpression('saskin',.7,'sweat');
        if(!g.bubble)g.showBubble(['bi siz eksiktiniz ya','bu da mı sınavda','yine mi iktisat 😭'][i],1.15);
      }
    }
    if(p.y>g.viewH+50||g.lives===0){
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
        if(bike===this)sound.playJump();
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
      this.path=[{x:trailStart-92,y:ground,land:true,cycle:0,time:this.age}];this.lastDry=trailStart;this.dirty=true;
      const p=g.player;
      p.respawnAt(this.x-p.w/2,ground);
      p.invincibleTimer=0;p.hurtShakeTimer=0;p.campusBag=false;
      this.say('Salih   •   olm üstümüz başımız çamur oldu 😂',2.5);
    }
    if(this.x>=roadEnd&&this.land){this.vx=0;this.chat('lake','turn')}
  }
  hike(dt){
    const g=this.g,p=g.player;
    p.update(dt,g.input,trail,roadEnd+800,{
      onJump:()=>{sound.playJump();this.burst('#d38957',5)},
      onLand:()=>this.burst('#a86739',6)
    });
    p.x=Math.max(p.x,trailStart-p.w/2);
    this.x=p.x+p.w/2;this.y=p.y+p.h;
    if(p.onGround&&this.x>=3750)this.lastDry=3700;
    if(this.y>510){
      p.respawnAt(this.lastDry-p.w/2,this.lastDry===trailStart?ground:339);
      this.x=this.lastDry;this.y=p.y+p.h;this.path=[{x:this.x-78,y:this.y,land:true,cycle:0,time:this.age}];
      g.camera.snapTo(this.x,g.viewW,roadEnd+900);
      this.say('offf balçık ya',1.1);sound.playSplat();
    }
    // Salih aynı taşların üzerinden kısa bir gecikmeyle geçer.
    const last=this.path[this.path.length-1];
    if(!last||Math.abs(last.x-this.x)>1||Math.abs(last.y-this.y)>1)
      this.path.push({x:this.x,y:this.y,cycle:p.walkCycle,land:p.onGround,time:this.age});
    while(this.path.length>1 && (this.path.length>125 ||
      (this.path[1].time<this.age-.38 && (!this.path[0].land || Math.abs(this.path[1].x-this.x)>78))))this.path.shift();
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
          this.hit=.48;this.burst('#cbeeff',6);
        }else{this.points(15);sound.playCoin()}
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
    }
    for(const x of cones)if(old<x&&this.x>=x&&this.y>332&&!this.visited.has(x)){
      this.visited.add(x);this.hit=.6;this.burst('#beefff');sound.playLeafSlip();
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
