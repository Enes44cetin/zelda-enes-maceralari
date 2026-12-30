import {opening,boots,snowChats,snowPhotos,avenue,eveningChats} from '../levels/level8.js';
import {sound} from '../audio.js';
import {aabbOverlap} from './physics.js';
import {drawDecember,stickerSpot} from './december_art.js';

function initHazards(list){
  return (list||[]).map((h,i)=>({
    ...h,
    startX:h.x,
    startY:h.y,
    dir:h.dir||1,
    vx:(h.dir||1)*(h.speed||72),
    phase:h.phase??i*0.9,
    defeated:false,
    fadeTimer:0,
    aggro:false,
    honkCooldown:0,
    buzzed:false,
    tilt:0,
  }));
}

export class December {
  constructor(g){
    this.g=g;
    g.player.outfit='december';
    this.cp=g.level.spawn;
    this.time=0;
    this.stickers=new Set();
    this.stars=g.platforms.flatMap(p=>{
      const count=p.oneWay?1:Math.floor(p.w/175);
      return Array.from({length:count},(_,i)=>({x:p.x+p.w*(i+.5)/count,y:p.y-49}));
    });
    this.powder=[[874,973,365],[2700,2860,368],[3660,3890,389]];
    this.branches=[654,2138,4375].map((x,i)=>({x,y:[318,320,328][i],age:-1}));
    this.hazards=initHazards(g.level.hazards);
    this.stompGrace=0;
    this.marks=[];this.flakes=[];
    this._resetFriend(133,367);
    this.enter('intro');
    this.tap=e=>{
      if(g.paused)return;
      const rect=g.canvas.getBoundingClientRect();
      this.point={x:(e.clientX-rect.left)*g.viewW/rect.width,y:(e.clientY-rect.top)*460/rect.height};
      this.tapped=true;
    };
    g.canvas.addEventListener('pointerdown',this.tap);
  }
  dispose(){
    this.g.canvas.removeEventListener('pointerdown',this.tap);
    this.g.callbacks.onBirthdayScene(false);
  }
  enter(scene){
    this.scene=scene;this.age=0;this.index=0;this.delay=0;
    if(scene==='walk'&&!this.photos){
      this.photos=snowPhotos.map(({src})=>{const img=new Image();img.src=src;return img});
    }
    this.g.input.reset();
    if(scene==='avenue'){
      const {player,camera,viewW}=this.g;
      this.cp=avenue.spawn;
      player.respawnAt(this.cp.x,this.cp.y);player.deepSnow=false;player.facing=1;
      player.invincibleTimer=player.hurtShakeTimer=0;player.setExpression('mutlu',1.5);
      this.checkpoints=avenue.checkpoints.map(cp=>({...cp}));
      camera.snapTo(player.x,viewW,avenue.width);
      this._resetFriend(128,370);
      this.marks=[];this.flakes=[];this.lit=[];
      this.branches=[];this.powder=[];
      this.hazards=initHazards(avenue.hazards);
      this.stompGrace=0;
      this.g.bubble=null;
      this.g.floatingTexts=[];
      this.stars=avenue.platforms.filter(p=>p.oneWay).map(p=>({x:p.x+p.w/2,y:p.y-41}));
    }
    this.g.callbacks.onBirthdayScene(scene!=='walk'&&scene!=='avenue');
  }
  award(i){
    const item=this.g.collectibles[i];
    if(item.collected)return;
    item.collected=true;this.g.starsCollected++;this.g.score+=100;this.g._emitHud();
    this.g.callbacks.onMemoryCollected({...item,levelId:8});sound.playStar();
  }
  scatter(x,y,color='#ffffff'){
    for(let i=0;i<10;i++)this.flakes.push({x,y,color,dx:Math.random()*190-95,dy:-Math.random()*165,life:.48});
  }
  update(dt){
    const g=this.g,p=g.player;
    this.time+=dt;this.age+=dt;this.delay+=dt;
    const point=this.point,press=this.tapped;
    this.tapped=false;this.point=null;
    if(this.scene==='phone'){
      if(this.age>=4.35){
        this.enter('letter');
        g.callbacks.onReadLetter(()=>{
          if(g.chapter===this&&this.scene==='letter'){
            this.enter('look');sound.playUiTap();
          }
        });
      }
      return;
    }
    if(this.scene==='letter')return;
    if(this.scene==='look'){
      if(this.age>=3.4&&(press||g.input.consumeActionPressed()||g.input.consumeJumpPressed())){
        this.enter('closing');sound.playCardFlip();
      }
      return;
    }
    if(this.scene==='closing'){
      if(this.age>=10&&!g.levelFinished){
        this.enter('end');
        this.award(2);
        g.levelFinished=true;g.setPaused(true);
        g.callbacks.onLevelComplete({level:g.level,stars:g.starsCollected,score:g.score});
      }
      return;
    }
    if(this.scene==='walk'||this.scene==='avenue'){this.walk(dt);return}
    const next=press||g.input.consumeActionPressed()||g.input.consumeJumpPressed();
    if(this.scene==='turn'){
      if(this.age>3.6)this.enter('walk');
      return;
    }
    if(this.scene==='lie'&&this.age>=2.7)this.enter('together');
    if(this.scene==='wrestle'&&this.age>=2.35)this.enter('aim');
    if(this.scene==='throw'){
      if(this.age-dt<.48&&this.age>=.48)sound.playSplat();
      if(this.age>=1.95)this.enter('even');
    }
    if(this.scene==='photos'&&this.age>=5.6)this.enter('stop');
    if(this.scene==='tree'&&this.age>=2.8)this.enter('arrived');
    if(this.scene==='shake'&&this.age>=1.4){this.enter('bag');this.award(1)}
    if(this.scene==='reveal'&&this.age>4.5)this.enter('table');
    if(!next||this.delay<.23)return;
    if(eveningChats[this.scene]){
      this.delay=0;sound.playUiTap();
      if(++this.index===eveningChats[this.scene].length){
        this.enter({campusExit:'bus',bus:'avenue',table:'gift',gift:'phone'}[this.scene]);
      }
      return;
    }
    if(snowChats[this.scene]){
      sound.playUiTap();this.delay=0;
      if(++this.index===snowChats[this.scene].length){
        this.enter({together:'wrestle',even:'photos',stop:'tree',arrived:'shake'}[this.scene]);
        if(this.scene==='photos')sound.playCameraShutter();
        if(this.scene==='tree')sound.playCoin();
      }
      return;
    }
    if(this.scene==='aim'){sound.playJump();this.enter('throw');return}
    if(this.scene==='photos'&&this.age>1.7){this.enter('stop');return}
    if(this.scene==='bag'&&this.age>=3){sound.playCardFlip();this.enter('campusExit');return}
    if(this.scene==='stickers'){
      for(let i=0;i<3;i++){
        const [x,y]=stickerSpot(g.viewW,i);
        if(this.stickers.has(i)||point&&Math.hypot(point.x-x,point.y-y)>49)continue;
        this.stickers.add(i);this.last=i;this.delay=0;sound.playCardFlip();
        if(this.stickers.size===3){
          this.enter('turn');
          this.award(0);
        }
        break;
      }
    }else if(this.scene==='vadi'){
      if(this.age>.4){sound.playSplat();this.enter('lie')}
    }else if(this.scene==='intro'||this.scene==='boots'){
      sound.playUiTap();this.delay=0;
      const intro=this.scene==='intro';
      if(++this.index===(intro?opening:boots).length)this.enter(intro?'stickers':'walk');
    }
  }
  walk(dt){
    const g=this.g,p=g.player;
    const city=this.scene==='avenue';
    const width=city?avenue.width:g.level.width;
    const dust=()=>this.scatter(p.x+p.w/2,p.y+p.h);
    const prevY=p.y;
    p.update(dt,g.input,city?avenue.platforms:g.platforms,width,{
      onJump:()=>{sound.playJump();dust()},onLand:dust,onSkidDust:dust
    });
    if(this.stompGrace>0)this.stompGrace=Math.max(0,this.stompGrace-dt);
    if(g.bubble){
      g.bubble.timer-=dt;
      if(g.bubble.timer<=0)g.bubble=null;
    }
    for(let i=g.floatingTexts.length-1;i>=0;i--){
      const ft=g.floatingTexts[i];
      ft.life-=dt;ft.y+=ft.vy*dt;
      if(ft.life<=0)g.floatingTexts.splice(i,1);
    }
    if(p.y>510){
      p.respawnAt(this.cp.x,this.cp.y);g.camera.snapTo(p.x,g.viewW,width);
      this._resetFriend(this.cp.x-58,this.cp.y);g.lives=g.lives>1?g.lives-1:g.maxLives;
      sound.playRespawn();g._emitHud();
    }
    const x=p.x+p.w/2,y=p.y+p.h;
    this.updateHazards(dt,p,prevY,width);
    g.camera.update(x,p.facing,g.viewW,width,dt);
    p.deepSnow=this.powder.some(([a,b,h])=>x>a&&x<b&&Math.abs(y-h)<3);
    if(p.onGround&&Math.abs(x-(this.lastPrint??-99))>28){
      this.lastPrint=x;this.marks.push({x,y,t:this.time});
      if(this.marks.length>38)this.marks.shift();
    }
    this._updateFriend(dt,p,x,y,width);
    for(const cp of city?this.checkpoints:g.checkpoints)if(!cp.activated&&p.onGround&&x>=cp.x){
      cp.activated=true;this.cp=cp;sound.playCheckpoint();
    }
    for(const star of this.stars)if(!star.got&&Math.abs(star.x-x)<32&&star.y>p.y-20&&star.y<y+7){
      star.got=true;g.score+=10;g._emitHud();sound.playCoin();this.scatter(star.x,star.y,'#ffd35b');
    }
    for(const a of this.branches){
      if(a.age<0&&Math.abs(a.x-x)<136)a.age=0;
      if(a.age<0)continue;
      a.age+=dt;
      if(!a.done&&a.age>.54){
        a.done=true;this.scatter(a.x,a.y-102);
        if(Math.abs(a.x-x)<53){
          p.setExpression('saskin',1,'sweat');this.snowHat=1.15;
        }
      }
    }
    this.snowHat=Math.max(0,(this.snowHat||0)-dt);
    for(const d of this.flakes){d.life-=dt;d.dy+=520*dt;d.y+=d.dy*dt;d.x+=d.dx*dt}
    this.flakes=this.flakes.filter(d=>d.life>0);
    if(city){
      const target=avenue.lights[this.lit.length];
      if(x>=target&&p.onGround){
        this.lit.push(this.time);this.scatter(x,y-52,'#ffcb56');
        g.score+=25;g._emitHud();sound.playCoin();
      }
      if(x>=3910&&p.onGround&&this.lit.length===avenue.lights.length){
        p.vx=0;this.startLeft=g.camera.x;this.startX=x;
        this.enter('reveal');sound.playCheckpoint();
      }
      return;
    }
    if(!this.wet&&p.onGround&&x>1500&&x<1700&&y>360){
      this.wet=true;this.scatter(x,y,'#74c4ff');p.setExpression('saskin',1);sound.playSplat();
      this.enter('boots');
    }
    if(x>=5040&&p.onGround){p.vx=0;sound.playCheckpoint();this.enter('vadi')}
  }
  updateHazards(dt,p,prevY,width){
    const g=this.g,pCenter=p.x+p.w/2,pFoot=p.y+p.h;
    for(const h of this.hazards){
      if(h.defeated){
        if(h.fadeTimer>0)h.fadeTimer=Math.max(0,h.fadeTimer-dt);
        continue;
      }
      if(h.type==='psycho_goose'){
        if(h.honkCooldown>0)h.honkCooldown=Math.max(0,h.honkCooldown-dt);
        const minX=h.minX??h.startX-85,maxX=h.maxX??h.startX+85;
        const gCenter=h.x+h.w/2;
        const wasAggro=h.aggro;
        h.aggro=Math.abs(pCenter-gCenter)<210&&Math.abs(pFoot-(h.y+h.h))<92;
        if(h.aggro){
          h.dir=pCenter<gCenter?-1:1;
          if(!wasAggro&&h.honkCooldown<=0){sound.playGooseHonk();h.honkCooldown=2.6}
        }
        const spd=(h.speed||72)*(h.aggro?1.42:1);
        h.x+=h.dir*spd*dt;
        if(h.x<=minX){h.x=minX;h.dir=1}
        else if(h.x+h.w>=maxX){h.x=maxX-h.w;h.dir=-1}
        h.vx=h.dir*spd;
        h.y=h.startY;
      }else if(h.motion==='patrol'){
        const minX=h.minX??h.startX-80,maxX=h.maxX??h.startX+80;
        const spd=h.speed||84;
        h.x+=h.dir*spd*dt;
        if(h.x<=minX){h.x=minX;h.dir=1}
        else if(h.x+h.w>=maxX){h.x=maxX-h.w;h.dir=-1}
        h.vx=h.dir*spd;
        h.y=h.type==='phone_walker'?h.startY:h.startY+Math.sin(this.time*4.5+h.phase)*4;
      }else if(h.motion==='bounce'){
        const s=Math.abs(Math.sin(this.time*(h.freq||2.55)+h.phase));
        h.y=h.startY-s*(h.jumpH||64);
      }else if(h.motion==='float'){
        const freq=h.freq||2.4;
        h.y=h.startY+Math.sin(this.time*freq+h.phase)*(h.ampY||30);
        h.x=h.startX+Math.cos(this.time*freq*0.7+h.phase)*(h.ampX||0);
        if(h.type==='giant_fly'&&!h.buzzed&&Math.abs(pCenter-(h.x+h.w/2))<175){
          h.buzzed=true;
          if(!g.bubble)g.showBubble('Aralıkta sinek mi olur yaa?! 🪰',2.2);
        }
      }else if(h.motion==='umbrella_gust'){
        const wave=Math.sin(this.time*(h.freq||1.85)+h.phase);
        h.x=h.startX+wave*(h.gustSpan||70);
        h.y=h.startY+Math.cos(this.time*(h.freq||1.85)*1.4+h.phase)*(h.bobAmp||12);
        h.tilt=wave*0.34;
      }

      const pBox={x:p.x+7,y:p.y+8,w:p.w-14,h:p.h-10};
      const hBox={x:h.x+5,y:h.y+5,w:h.w-10,h:h.h-10};
      if(!aabbOverlap(pBox,hBox))continue;

      const falling=p.vy>=0;
      const stompFromAbove=falling&&(prevY+p.h)<=h.y+Math.max(16,h.h*0.48);
      if(stompFromAbove){
        this.stompGrace=0.25;
        if(h.type==='tomato'){
          h.defeated=true;p.bounceUp(-445);
          sound.playSplat();this.scatter(h.x+h.w/2,h.y+h.h/2,'#ef4444');
          g.score+=25;g._emitHud();
          g.addFloatingText('Splat! +25 🍅',h.x+h.w/2,h.y-10,'#fef08a',16);
          if(!g.bubble)g.showBubble('Domatesi ezdim bile! 🍅',1.8);
        }else if(h.type==='giant_fly'){
          h.defeated=true;p.bounceUp(-435);
          sound.playSplat();this.scatter(h.x+h.w/2,h.y+h.h/2,'#c4b5fd');
          g.score+=25;g._emitHud();
          g.addFloatingText('Hop! +25 🪰',h.x+h.w/2,h.y-10,'#e9d5ff',16);
        }else if(h.type==='psycho_goose'){
          p.bounceUp(-455);sound.playGooseHonk();
          this.scatter(h.x+h.w/2,h.y+6,'#ffffff');
          g.addFloatingText('VAK! 🦢',h.x+h.w/2,h.y-14,'#fde68a',16);
        }else if(h.type==='flying_umbrella'){
          p.bounceUp(-445);sound.playWindGust();
          this.scatter(h.x+h.w/2,h.y+6,'#bae6fd');
          g.addFloatingText('Hop! ☂️',h.x+h.w/2,h.y-12,'#e0f2fe',16);
        }else if(h.type==='phone_walker'){
          p.bounceUp(-455);sound.playKumpirBounce();
          this.scatter(h.x+h.w/2,h.y+6,'#bae6fd');
          g.score+=20;g._emitHud();
          g.addFloatingText('Önüne bak kanka! +20',h.x+h.w/2,h.y-14,'#fef08a',15);
        }
        continue;
      }

      if(p.invincibleTimer<=0&&this.stompGrace<=0){
        g.lives=Math.max(0,g.lives-1);
        g._emitHud();
        g.triggerShake(5.5,0.16);
        sound.playHurt();
        p.setExpression('saskin',1.2,'sweat');
        p.hurtShakeTimer=0.35;
        p.invincibleTimer=1.65;
        const pushDir=pCenter<(h.x+h.w/2)?-1:1;
        p.vx=pushDir*185;p.vy=-255;p.onGround=false;
        this.scatter(pCenter,p.y+28,'#fda4af');
        g.showBubble(h.hurtBubble||'Domatesten nefret ederim! 🍅',2.1);
        if(g.lives<=0){
          p.respawnAt(this.cp.x,this.cp.y);
          g.camera.snapTo(p.x,g.viewW,width);
          this._resetFriend(this.cp.x-58,this.cp.y);
          g.lives=g.maxLives;
          sound.playRespawn();g._emitHud();
        }
      }
    }
  }
  _resetFriend(x,y){
    const fx=Math.max(24,x);
    this.path=[{x:fx,y,t:this.time-0.5,land:true,dir:1}];
    this.friend={x:fx,y,vx:0,vy:0,dir:1,land:true,cycle:0,moving:false};
  }
  _updateFriend(dt,p,x,y,width){
    if(!this.friend)this._resetFriend(x-64,y);
    const f=this.friend;
    const prevX=f.x,prevY=f.y;

    this.path.push({x,y,t:this.time,land:p.onGround,dir:p.facing});
    while(this.path.length>2&&this.path[0].t<this.time-1.6){
      this.path.shift();
    }

    const standing=p.onGround&&Math.abs(p.vx)<16;
    const desiredGap=68;
    let targetX=f.x,targetY=y,targetLand=p.onGround,targetDir=p.facing;

    if(!standing&&this.path.length>1){
      // Zelda'nın yürüyüş ve zıplama yayını 0.32 sn geriden pürüzsüz interpolasyonla takip et
      const targetTime=this.time-0.32;
      let i=0;
      while(i<this.path.length-2&&this.path[i+1].t<targetTime)i++;
      const a=this.path[i],b=this.path[i+1];
      const span=Math.max(0.001,b.t-a.t);
      const u=Math.max(0,Math.min(1,(targetTime-a.t)/span));
      const sx=a.x+(b.x-a.x)*u;
      const sy=a.y+(b.y-a.y)*u;
      const sDir=u<0.5?a.dir:b.dir;
      targetX=sx-sDir*22;
      targetY=sy;
      targetLand=a.land&&b.land;
      targetDir=sDir;
      // Zelda çok yakınsa Enes üstüne binmesin
      if(targetLand&&p.onGround&&Math.abs(targetY-y)<18&&Math.abs(targetX-x)<56){
        const side=f.x<=x?-1:1;
        targetX=x+side*62;
      }
    }else if(p.onGround){
      // Zelda durduğunda Enes bulunduğu tarafta platform sınırları içinde yanına yürüyüp dursun (ışınlanmasın!)
      const floor=p.groundPlatform;
      let side=f.x<=x?-1:1;
      if(floor){
        const leftSpace=x-floor.x-18;
        const rightSpace=floor.x+floor.w-x-18;
        if(side<0&&leftSpace<42&&rightSpace>leftSpace)side=1;
        else if(side>0&&rightSpace<42&&leftSpace>rightSpace)side=-1;
        const gap=Math.min(desiredGap,Math.max(46,side<0?leftSpace:rightSpace));
        targetX=Math.max(floor.x+16,Math.min(floor.x+floor.w-16,x+side*gap));
      }else{
        targetX=x+side*desiredGap;
      }
      targetY=y;
      targetLand=true;
      targetDir=x>=f.x?1:-1;
    }

    targetX=Math.max(20,Math.min(width-20,targetX));
    targetY=Math.min(395,targetY);

    const dx=targetX-f.x;
    const dy=targetY-f.y;
    const dist=Math.hypot(dx,dy);
    const rateX=dist>190?12.5:dist>80?9.2:7.0;
    const rateY=dist>140?14.5:11.5;

    f.x+=dx*Math.min(1,dt*rateX);
    f.y+=dy*Math.min(1,dt*rateY);

    const safeDt=Math.max(0.008,dt);
    f.vx=(f.x-prevX)/safeDt;
    f.vy=(f.y-prevY)/safeDt;
    f.land=targetLand&&Math.abs(dy)<11&&Math.abs(f.vy)<110;
    f.moving=f.land&&Math.abs(f.vx)>20;

    if(Math.abs(f.vx)>18){
      f.dir=f.vx>0?1:-1;
    }else if(standing){
      f.dir=Math.abs(x-f.x)>8?(x>f.x?1:-1):p.facing;
    }else{
      f.dir=targetDir;
    }

    if(f.moving){
      f.cycle+=dt*Math.min(13,Math.max(6.5,Math.abs(f.vx)*0.052));
    }else{
      f.cycle=0;
    }
  }
  render(c){drawDecember(c,this)}
}
