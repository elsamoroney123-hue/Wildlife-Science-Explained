
const S="#9db89a";
const oak=(x,y,r,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><g fill="#c3d4c0" fill-opacity=".35" stroke="'+S+'" stroke-width="1.3" stroke-linejoin="round"><path id="h" d="M0 0 C4 -4 10 -6 9 -12 C16 -12 18 -18 11 -22 C18 -26 17 -33 10 -34 C15 -40 11 -47 5 -45 C6 -52 2 -57 0 -60 C-2 -57 -6 -52 -5 -45 C-11 -47 -15 -40 -10 -34 C-17 -33 -18 -26 -11 -22 C-18 -18 -16 -12 -9 -12 C-10 -6 -4 -4 0 0Z"/></g><path d="M0 4 V-56 M0 -14 L7 -19 M0 -14 L-7 -19 M0 -26 L8 -31 M0 -26 L-8 -31 M0 -38 L6 -42 M0 -38 L-6 -42" fill="none" stroke="'+S+'" stroke-width=".9" stroke-linecap="round"/></g>';
const birch=(x,y,r,s=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')"><path d="M0 0 C11 -10 14 -26 0 -46 C-14 -26 -11 -10 0 0Z" fill="#c3d4c0" fill-opacity=".35" stroke="'+S+'" stroke-width="1.3" stroke-linejoin="round"/><path d="M0 2 V-40 M0 -10 L6 -17 M0 -10 L-6 -17 M0 -20 L7 -28 M0 -20 L-7 -28 M0 -30 L4 -35 M0 -30 L-4 -35" fill="none" stroke="'+S+'" stroke-width=".9" stroke-linecap="round"/></g>';
const fern=(x,y,r,s=1)=>{let p='';for(let i=1;i<=11;i++){const t=i/12,yy=-i*9,l=26*(1-t*0.85)+3;p+='M0 '+yy+' q'+(l*.5)+' -'+(l*.25)+' '+l+' -'+(l*.6)+' M0 '+yy+' q-'+(l*.5)+' -'+(l*.25)+' -'+l+' -'+(l*.6)+' ';}
return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')" fill="none" stroke="'+S+'" stroke-width="1.2" stroke-linecap="round"><path d="M0 6 Q3 -50 -2 -112"/><path d="'+p+'" stroke-width="1.5"/></g>';};
const tree=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="'+S+'" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M0 0 V-34 M0 -20 L-10 -32 M0 -26 L10 -40 M0 -34 L-4 -46"/><g fill="#c3d4c0" fill-opacity=".38"><circle cx="0" cy="-52" r="15"/><circle cx="-16" cy="-40" r="12"/><circle cx="16" cy="-44" r="12"/><circle cx="-6" cy="-66" r="9"/><circle cx="10" cy="-62" r="9"/></g><path d="M-18 0 H18 M-10 3 H10" opacity=".7"/></g>';
const pine=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="'+S+'" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M0 0 V-14"/><g fill="#c3d4c0" fill-opacity=".38"><path d="M-17 -14 L0 -40 L17 -14Z"/><path d="M-14 -32 L0 -58 L14 -32Z"/><path d="M-10 -50 L0 -74 L10 -50Z"/></g><path d="M-18 0 H18" opacity=".7"/></g>';
const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="1.6" fill="'+S+'"/>';
const W=560,H=560;
let b='';
b+=tree(70,150,1.1)+pine(300,120,1.05)+tree(470,470,1)+pine(120,520,1)+tree(330,330,0.85);
b+=oak(190,260,-25,.95)+oak(460,160,30,.8)+oak(60,380,18,.9)+oak(400,520,-150,.75);
b+=birch(250,60,15)+birch(520,300,-20,.9)+birch(170,400,160,.8)+birch(40,40,-40,.7);
b+=fern(400,300,25,.6)+fern(230,500,-30,.65)+fern(510,60,-15,.5)+fern(110,300,70,.5);
b+=dot(150,50)+dot(350,220)+dot(30,230)+dot(500,400)+dot(300,440)+dot(220,180)+dot(440,100);
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><g opacity=".42">'+b+'</g></svg>';
require('fs').writeFileSync('public/bg-sage-botanical.svg',svg);
console.log(svg.length);
