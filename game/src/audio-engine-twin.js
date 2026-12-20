// Synthesised twin-radial audio: two detuned saws through a lowpass,
// pitch following throttle; scoop spray and drop rush are noise.
let ctx=null,osc=[];
export function startAudio(){if(ctx)return;try{
 ctx=new (window.AudioContext||window.webkitAudioContext)();
 const g=ctx.createGain();g.gain.value=.045;g.connect(ctx.destination);
 [82,83.7].forEach(f=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=f;
  const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=420;
  o.connect(fl);fl.connect(g);o.start();osc.push(o);});}catch(e){}}
export function audioThrottle(t){osc.forEach((o,i)=>{o.frequency.value=(82+i*1.7)*(0.7+t*0.9);});}
