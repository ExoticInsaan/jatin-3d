// first option in each question is the correct one; order is shuffled on screen
const Q={
'iv-cannula':[
['What does blood in the flashback chamber show?',['The needle tip is in the vein','The catheter is blocked','An artery has been ruled out']],
['Which way should the bevel face on insertion?',['Up','Down','Sideways']],
['Which colour is an 18G cannula?',['Green','Pink','Blue']],
['After partly withdrawing the needle, you should',['never push it back into the catheter','push it back to reposition','rotate it inside the catheter']],
['What is the injection port for?',['Giving drugs without disconnecting the drip','Venting air from the chamber','Fixing the cannula to skin']]],
'sphygmomanometer':[
['Systolic pressure is read at',['the first Korotkoff sound','the loudest sound','the point sounds vanish']],
['In adults, diastolic pressure is usually read when sounds',['disappear','first appear','become loudest']],
['During measurement the cuff should be level with the',['heart','shoulder','waist']],
['The lower edge of the cuff sits',['2 to 3 cm above the elbow crease','over the elbow crease','just below the elbow']],
['Deflate the cuff at about',['2 to 3 mmHg per second','10 mmHg per second','20 mmHg per second']]]};
const box=document.getElementById('quiz'),set=Q[box.dataset.id],out=box.querySelector('div');let i=0,score=0;
function show(){
 if(i===set.length){out.innerHTML=`<p>You scored ${score} of ${set.length}.</p><button class="c">Try again</button>`;out.querySelector('button').onclick=()=>{i=score=0;show()};return}
 const [q,o]=set[i];out.innerHTML=`<p>${q}</p>`;
 o.map((t,k)=>[Math.random(),t,k]).sort((a,b)=>a[0]-b[0]).forEach(([,t,k])=>{const b=document.createElement('button');b.className='c';b.textContent=t;
  b.onclick=()=>{if(!k)score++;out.innerHTML=`<p>${k?'Not quite. Answer: '+o[0]:'Correct.'}</p><button class="c">Continue</button>`;out.querySelector('button').onclick=()=>{i++;show()}};out.append(b)})}
show();
