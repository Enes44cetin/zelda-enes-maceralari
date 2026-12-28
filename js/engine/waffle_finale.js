import { sound } from '../audio.js';
import { storyCard } from './story_card.js';
import { drawMeeting, drawTerrace } from './october.js';
import { openOctoberCard, dismissOctoberCard } from '../ui/october_card.js';
import { label, box } from './may_art.js';

export class WaffleFinaleController {
  constructor(config,engine) {
    this.cfg=config;
    this.engine=engine;
    this.lines=config.dialogue;
    this.active=false;
    this.done=false;
    this.lineIndex=0;
    this.cardShown=false;
    this.timer=0;
  }

  get isActive(){return this.active;}

  dispose(){
    if(this.phase==='green_card') dismissOctoberCard();
    this.active=false;
    this.engine.canvas.parentElement.classList.remove('october-focus');
  }

  checkTrigger(player) {
    if(this.active || this.done || player.x+player.w<this.cfg.triggerX)return false;
    this.active=true;
    this.phase='chat';
    this.advanceCooldown=1.1;
    this.engine.input.reset();
    this.engine.canvas.parentElement.classList.add('october-focus');
    this.engine.collectFinalMemory('kasimpati_buketi',player.x,player.y);
    return true;
  }

  onUserTapOrNext(){
    if(!this.active || this.advanceCooldown>0 || this.phase!=='chat')return;
    sound.playUiTap();
    this.advanceCooldown=.32;
    if(this.lines[this.lineIndex].openGreenCard && !this.cardShown){
      this.cardShown=true;
      this.phase='green_card';
      this.engine.collectFinalMemory('yesil_ani_karti',this.engine.player.x,this.engine.player.y);
      openOctoberCard(()=>{
        this.engine.input.reset();
        this.phase='chat';
        this.lineIndex++;
        this.advanceCooldown=.35;
        sound.playCoin();
      });
      return;
    }
    this.lineIndex++;
    if(this.lineIndex===2){
      this.timer=0;
      this.phase='travel';
    }else if(this.lineIndex>=this.lines.length){
      this.phase='outro';
      this.timer=0;
      sound.playWin();
    }
  }

  update(dt,player,input){
    this.timer+=dt;
    this.advanceCooldown=Math.max(0,this.advanceCooldown-dt);
    if(this.phase==='travel' && this.timer>=1.15){
      this.phase='chat';
      this.advanceCooldown=.25;
    }
    if(input.consumeJumpPressed())this.onUserTapOrNext();
    if(this.phase==='outro' && this.timer>=3.65){
      this.done=true;
      this.dispose();
      const e=this.engine;
      e.levelFinished=true;
      e.setPaused(true);
      e.callbacks.onLevelComplete?.({level:e.level,stars:e.starsCollected,score:e.score});
    }
  }

  renderOverlay(ctx,viewW,viewH){
    const meeting=this.lineIndex<2;
    const outro=this.phase==='outro';
    if(meeting)drawMeeting(ctx,viewW,this.timer,this.lineIndex);
    else drawTerrace(ctx,viewW,this.timer,this.cardShown,outro?this.timer:0);
    if(outro)return;
    if(this.phase==='travel'){
      ctx.save();
      ctx.globalAlpha=Math.min(1,(1.15-this.timer)*3);
      box(ctx,0,0,viewW,viewH,'#362036');
      label(ctx,'21 Ekim   ♥   Waffle Kitchen',viewW/2,viewH/2,32,'#ffebb9');
      ctx.restore();
      return;
    }
    if(this.phase!=='chat')return;
    const line=this.lines[this.lineIndex];
    ctx.save();
    box(ctx,viewW/2-172,19,344,41,'#312036eb',21);
    label(ctx,meeting?'21 Ekim   •   Yurdun önünde':'Waffle Kitchen   •   6. ayımız',viewW/2,40,19,'#fff0b6');
    storyCard(ctx,viewW,viewH,line,this.lineIndex,this.lines.length,"Nice 6 Aylara ✨",this.cardShown);
    ctx.restore();
  }
}
