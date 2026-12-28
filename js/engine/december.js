import {opening,boots,snowChats,snowPhotos,avenue,eveningChats} from '../levels/level8.js';
import {sound} from '../audio.js';
import {drawDecember,stickerSpot} from './december_art.js';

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
    this.marks=[];this.flakes=[];this.path=[{x:133,y:367,t:-1,land:true,dir:1,cycle:0}];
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
      this.path=[{x:128,y:370,t:this.time-1,land:true,dir:1,cycle:0}];
      this.friend=this.path[0];this.marks=[];this.flakes=[];this.lit=[];
      this.branches=[];this.powder=[];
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
    p.update(dt,g.input,city?avenue.platforms:g.platforms,width,{
      onJump:()=>{sound.playJump();dust()},onLand:dust,onSkidDust:dust
    });
    if(p.y>510){
      p.respawnAt(this.cp.x,this.cp.y);g.camera.snapTo(p.x,g.viewW,width);
      this.path=[{x:this.cp.x-56,y:this.cp.y,t:this.time-1,land:true,dir:1,cycle:0}];this.friend=null;g.lives=g.lives>1?g.lives-1:g.maxLives;
      sound.playRespawn();g._emitHud();
    }
    const x=p.x+p.w/2,y=p.y+p.h;
    g.camera.update(x,p.facing,g.viewW,width,dt);
    p.deepSnow=this.powder.some(([a,b,h])=>x>a&&x<b&&Math.abs(y-h)<3);
    if(p.onGround&&Math.abs(x-(this.lastPrint??-99))>28){
      this.lastPrint=x;this.marks.push({x,y,t:this.time});
      if(this.marks.length>38)this.marks.shift();
    }
    // Keep a short movement history. Waiting must not pull Enes into Zelda.
    const last=this.path.at(-1);
    if(Math.hypot(last.x-x,last.y-y)>2||last.land!==p.onGround){
      this.path.push({x,y,t:this.time,land:p.onGround,cycle:p.walkCycle,dir:p.facing});
    }
    while(this.path.length>1&&this.path[1].t<this.time-.39){
      if(this.path[0].land&&Math.abs(this.path[1].x-x)<93&&this.path.length<110)break;
      this.path.shift();
    }
    this.friend=this.path[0];
    if(p.onGround&&Math.abs(this.friend.x-x)<68&&Math.abs(this.friend.y-y)<100){
      const floor=p.groundPlatform;
      if(floor){
        const dir=x-floor.x>=floor.w/2?1:-1;
        const offset=Math.min(92,Math.max(x-floor.x,floor.x+floor.w-x)-9);
        this.friend={x:x-dir*offset,y,dir,land:true,cycle:0};
      }
    }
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
  render(c){drawDecember(c,this)}
}
