// YOUR CALL: three priced answers to a full tank under a walking
// front. Every option names its cost in tonnes, minutes or souls.
export function emberCalls(s){
 return [
  {key:'1',label:'SCOOP FULL 6.0T',cost:'climb margin '+s.marginFull+' ft - ridge may refuse you',tone:s.marginFull<0?'bad':'good'},
  {key:'2',label:'SCOOP HALF 3.0T',cost:'climb safe, town break +8% only',tone:'mid'},
  {key:'3',label:'DROP EARLY ON PINES',cost:'front stalls 2 min, Caldera break +0%',tone:'bad'}];}
