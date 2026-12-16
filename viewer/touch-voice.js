import regionalRecordings from './touch-voice-catalog.json';

export const voiceBanks = {
  aura:{name:'AuraVoice',files:Array.from({length:7},(_,i)=>'aura-'+i+'.wav')},
  ciciMedium:{name:'Cicifyre · medium',files:[1,2,3].map(i=>'cici-2-'+i+'.wav')},
  ciciMature:{name:'Cicifyre · mature',files:[1,2,3].map(i=>'cici-3-'+i+'.wav')}
};

export function voiceRecordings(bank,region,mode){
  return regionalRecordings[bank]?.[region]?.[mode] ?? [];
}

export class TouchVoice {
  constructor(){
    this.bank='aura';
    this.buffers=new Map();
    this.playing=[];
    this.decks=new Map();
    this.recent=new Map();
    this.sequence=0;
    this.request=0;
  }
  select(bank){
    if(!voiceBanks[bank] || bank===this.bank)return;
    this.pause();this.bank=bank;
  }
  async load(file){
    const cached=this.buffers.get(file);
    this.buffers.delete(file);
    const promise=cached??fetch('voice/recorded/'+file).then(response=>{
      if(!response.ok)throw new Error('Voice recording unavailable');
      return response.arrayBuffer();
    }).then(data=>this.context.decodeAudioData(data));
    this.buffers.set(file,promise);
    if(this.buffers.size>32)this.buffers.delete(this.buffers.keys().next().value);
    if(!cached)promise.catch(()=>{
      if(this.buffers.get(file)===promise)this.buffers.delete(file);
    });
    return promise;
  }
  async play(reaction){
    const {mode,region,intensity}=reaction;
    const files=voiceRecordings(this.bank,region,mode);
    if(!globalThis.AudioContext || !files.length)return;
    const key=[this.bank,region,mode].join('/');
    let remaining=this.decks.get(key);
    if(!remaining?.length)this.decks.set(key,remaining=files.slice());
    const oldest=Math.min(...remaining.map(file=>this.recent.get(file)??0));
    const choices=remaining.filter(file=>(this.recent.get(file)??0)===oldest);
    const file=choices[Math.floor(Math.random()*choices.length)];
    remaining.splice(remaining.indexOf(file),1);
    this.recent.set(file,++this.sequence);
    this.context??=new AudioContext();
    const context=this.context;
    const request=this.request;
    const bank=this.bank;
    try{
      const [,buffer]=await Promise.all([context.resume(),this.load(file)]);
      if(this.request!==request || this.bank!==bank || context.state!=='running')return;
      const source=context.createBufferSource(),gain=context.createGain();
      source.buffer=buffer;
      const level=.32+.32*Math.min(1,intensity);
      gain.gain.value=level*{press:.48,pinch:.78,slap:1}[mode];
      source.connect(gain).connect(context.destination);
      const clip={source,gain};
      source.onended=()=>{
        source.disconnect();gain.disconnect();
        const index=this.playing.indexOf(clip);
        if(index>=0)this.playing.splice(index,1);
      };
      const audible=this.playing.filter(clip=>!clip.fading);
      if(audible.length>=2){
        const oldest=audible[0];
        oldest.fading=true;
        const now=context.currentTime;
        oldest.gain.gain.setTargetAtTime(0,now,.025);
        oldest.source.stop(now+.1);
      }
      this.playing.push(clip);source.start();
    }catch(error){
      if(this.request===request)console.warn('Could not play touch recording',error);
    }
  }
  pause(){
    this.request++;
    for(const {source} of this.playing.splice(0))source.stop();
  }
  dispose(){
    this.pause();this.buffers.clear();this.context?.close().catch(()=>{});
  }
}
