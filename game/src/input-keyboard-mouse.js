// Keyboard and mouse input: arrows/WASD fly, Shift/Ctrl throttle,
// Space scoops, B drops, 1/2/3 answer YOUR CALL, R restarts.
export function bindInput(keys,onCall,onDrop,onRestart){
 addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code==='Digit1')onCall(1);if(e.code==='Digit2')onCall(2);if(e.code==='Digit3')onCall(3);
  if(e.code==='KeyB'||e.code==='Enter')onDrop();
  if(e.code==='KeyR')onRestart();
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();});
 addEventListener('keyup',e=>{keys[e.code]=false;});
 addEventListener('pointerdown',e=>{keys.mouseX=e.clientX/innerWidth;keys.mouse=true;});
 addEventListener('pointerup',()=>{keys.mouse=false;});}
