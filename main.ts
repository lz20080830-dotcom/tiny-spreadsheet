import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const[V,W,D,J,R,Y,Z]='#VALUE!,#NUM!,#DIV/0!,#N/A,#REF!,#NAME?,#CIRC!'.split(',').map(e=>({e}));
const th=e=>{throw e};
const TR=/"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?|[A-Za-z]\w*|\d+\.?\d*|[<>=]+|[-+*/^&%(),]/g;
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6};
function ps(s){let t=s.match(TR)||[],i=0;
const ex=r=>{let x=t[i++],a;if(!x)throw 0;
if(x[0]=='"')a=['n',x.slice(1,-1).replaceAll('""','"')];
else if(+x==x)a=['n',+x];
else if('+-'.includes(x))a=['u',x,ex(6)];
else if(/^\$?[A-Z]\$?[1-9]/.test(x)){let p=x.replaceAll('$','').split(':'),c=p[0].charCodeAt(0)-64,b=+p[0].slice(1);if(p.length==1)a=['r',c,b];else{let q=p[1],e=q.charCodeAt(0)-64,d=+q.slice(1);a=['g',c<e?c:e,b<d?b:d,c<e?e:c,b<d?d:b]}}
else if(x=='('){a=ex(1);if(t[i]!=')')throw 0;i++}
else{let w=x.toUpperCase();if(t[i]=='('){i++;let A=[];if(t[i]!=')')do{A.push(ex(1))}while(t[i]==','&&i++);if(t[i]!=')')throw 0;i++;a=['f',w,A]}else if(w=='TRUE'||w=='FALSE')a=['n',w[0]=='T'];else a=['m',w]}
while(BP[t[i]]>=r){let o=t[i++],d=BP[o];a=o=='%'?['u','%',a]:['b',o,a,ex(d+1)]}return a};
let r=ex(1);if(i<t.length)throw 0;return r}
const NT=/^\s*([+-]?(?:\d*\.?\d+|\d+\.)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function evW(text){let m;
const M={},od=[];
for(let l of text.split('\n')){if(!l)continue;let p=l.split('\t'),c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),s=p[1],y=s[0]=='=',a=null,v,cl;
if(y){try{a=ps(s.slice(1))}catch{a=['m','?']}}else v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
M[r*32+c]=cl={c,r,y,a,v,t:p[0]};if(y)od.push(cl)}
const w=n=>{let k=n[0];if(k=='r'){let g=M[n[2]*32+n[1]];if(g?.y)S.add(g)}else if(k=='g'){for(let g of od)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])S.add(g)}else for(let a of k=='f'?n[2]:n.slice(2))w(a)};
let S;
const sk=[];
const vs=v=>{v.s=1;sk.push(v);S=new Set();w(v.a);for(let x of[...S]){if(x.s==1){sk.slice(sk.indexOf(x)).forEach(v=>v.z=1)}else if(!x.s)vs(x)}sk.pop();v.s=2};
for(let f of od)if(!f.s)vs(f);
const fin=x=>isFinite(x)?x:th(W);
const N=v=>typeof v=='number'?v:v==null?0:v?.e?th(v):typeof v=='boolean'?+v:((m=NT.exec(v))?+m[1]/(m[2]?100:1):th(V));
const T=v=>typeof v=='string'?v:v==null?'':v?.e?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:v?.e?th(v):v==null?false:typeof v=='number'?v!==0:({TRUE:1,FALSE:0}[v.toUpperCase()]??th(V));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(a,b)=>{if(a?.e||b?.e)th(a?.e?a:b);a=a??[0,'',!1][rk(b)];b=b??[0,'',!1][rk(a)];let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const cv=(c,r)=>{let x=M[r*32+c];if(!x||!x.y)return x?x.v:null;if(x.z)return Z;if(x.v==undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=(q,f)=>{let o=[],e=f?q[1]:q[3];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=e;c++)o.push(cv(c,r));return o};
const nums=a=>{let o=[];for(let n of a){let q=rc(n);if(q){for(let v of co(q))v?.e?th(v):typeof v=='number'&&o.push(v)}else o.push(N(ev(n)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x?.e||rk(x)!==rk(v))continue;let o=C(x,v);if(!o&&!t)return k;if(t){if(o*t<=0)f=k;else break}}return f};
const ac=(a,l,h)=>{if(a.length<l||a.length>h)th(V)};
const vv=a=>{let v=ev(a);if(v?.e)th(v);return v??th(J)};
const rq=a=>rc(a)||th(V);
const wi=a=>Math.trunc(N(ev(a)));
const sm=a=>nums(a).reduce((s,y)=>s+y,0);
const mm=(x,f)=>x.length?f(...x):0;
const H={
SUM:a=>fin(sm(a)),
AVERAGE:a=>{let x=nums(a),s=0;for(let y of x)s+=y;if(!x.length)th(D);return fin(s/x.length)},
MIN:a=>mm(nums(a),Math.min),
MAX:a=>mm(nums(a),Math.max),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q){for(let v of co(q))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch{}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}return n},
IF:a=>{ac(a,2,3);return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{ac(a,3,4);let v=vv(a[0]),q=rq(a[1]),c=wi(a[2]),p=a[3]?B(ev(a[3])):!0;if(c<1)th(V);if(c>q[3]-q[1]+1)th(R);let k=lk(v,co(q,1),p?1:0);if(k<0)th(J);return cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{ac(a,2,3);let q=rq(a[0]),r=wi(a[1]),c=1;if(a[2])c=wi(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)th(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)th(R);return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{ac(a,2,3);let v=vv(a[0]),q=rq(a[1]),t=1;if(a[2])t=Math.sign(wi(a[2]));if(q[2]!=q[4]&&q[1]!=q[3])th(J);let k=lk(v,co(q),t);if(k<0)th(J);return k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rc(x);for(let v of q?co(q):[ev(x)])s+=T(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ac(a,1,1);return T(ev(a[0])).length},
DATE:a=>{ac(a,3,3);let y=wi(a[0]),m=wi(a[1]),d=wi(a[2]);if(y<1900||y>9999)th(W);let t=y*12+m-1,z=F(t/12),s=new Date(0).setUTCFullYear(z,t-z*12,1)/864e5+d+25568;if(!isFinite(s)||s<61||s>2958465)th(W);return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){ac(a,1,2);let t=T(ev(a[0])),n=a[1]?wi(a[1]):1;if(n<0)th(V);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){ac(a,1,1);let n=F(N(ev(a[0])));if(n<61||n>2958465)th(W);let s=new Date((n-25569)*864e5).toISOString();return +s.slice([0,5,8][k],[4,7,10][k])}
function ev(n){switch(n[0]){
case 'n':return n[1];
case 'r':{let v=cv(n[1],n[2]);return v?.e?th(v):v}
case 'g':case 'm':th(n[0]=='g'?V:Y);
case 'u':if(n[1]=='%')return N(ev(n[2]))/100;let v=ev(n[2]);if(n[1]=='+')return v;return-N(v)||0;
case 'f':{let f=H[n[1]]||th(Y);return f(n[2])}
case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o=='&')return T(a)+T(b);
if('<=>'.includes(o[0])){let c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
let x=N(a),y=N(b);
if(o!='/'&&o!='^')return fin(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?th(D):fin(x/y);
if(x==0&&y<=0)th(y==0?W:D);
let p=x**y;return isNaN(p)?th(W):fin(p)}
const fm=v=>v?.e?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return od.map(x=>x.t+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I)){let o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',evW(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
