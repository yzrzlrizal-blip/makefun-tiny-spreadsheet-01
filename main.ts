import{readdirSync as RD,readFileSync as F,writeFileSync as W,mkdirSync as M}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const EC=['#VALUE!','#NUM!','#N/A','#DIV/0!','#REF!','#CIRC!','#NAME?'],E=i=>({e:EC[i]}),Q=v=>v&&typeof v=='object';
const P=s=>{let p=0,re=/^\$?([A-Z])\$?(\d+)$/,sk,wd,pr,un,ex;
sk=()=>{while(s[p]<=' ')p++};
wd=()=>{let w=s.slice(p).match(/^[\w$]+/)[0].toUpperCase();p+=w.length;return w};
pr=()=>{sk();let c=s[p],t=s.slice(p),m=t.match(/^(\d*\.?\d+)/);if(m){p+=m[0].length;return[0,+m[0]]}
if(c=='"'){m=t.match(/^"((?:""|[^"])*)"/);p+=m[0].length;return[1,m[1].replace(/""/g,'"')]}
if(c=='('){p++;let e=ex(0);return sk(),p++,e}
if(/[A-Za-z$]/.test(c||'')){let w=wd();
if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];
let n=re.exec(w);
if(n){let x=n[1].charCodeAt(0)-65,y=+n[2];sk();if(s[p]==':'){p++;sk();let u=wd(),v=re.exec(u),x2=v[1].charCodeAt(0)-65,y2=+v[2];x>x2&&([x,x2]=[x2,x]);y>y2&&([y,y2]=[y2,y]);return[5,x,y,x2,y2]}return[4,x,y]}
sk();if(s[p]=='('){p++;let z=[];for(sk();s[p]!=')';sk()){z.push(ex(0));if(s[p]==',')p++}p++;return[6,w,z]}}
return[3,6]};
un=()=>{sk();let c=s[p];if(c=='-'||c=='+'){p++;let e=un();return c=='-'?[8,'-',e]:e}let e=pr();for(;;){sk();if(s[p]!='%')break;p++;e=[8,'%',e]}return e};
ex=m=>{let l=un();for(;;){sk();let c=s[p],i='=<>&+-*/^'.indexOf(c);if(i<0)break;let k=+'000122334'[i],o=c,n=1,d=s[p+1];if((c=='<'||c=='>')&&(d=='='||c=='<'&&d=='>')){o=c+d;n=2}
if(k<m)break;p+=n;let r=ex(k+1);l=[7,o,l,r]}return l};
return ex(0)}
const N=v=>{if(v===+v)return v;if(v===!!v)return+v;if(v===null)return 0;if(Q(v))return v;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)return E(0);let n=+m[1];return m[2]?n/100:n}
const S=v=>{if(''+v===v)return v;if(v===null)return'';if(v===!!v)return v?'TRUE':'FALSE';if(Q(v))return v;return+v.toPrecision(15)+''}
const L=v=>{if(v===!!v)return v;if(v===+v)return v!==0;if(v===null)return false;if(Q(v))return v;let l=v.toLowerCase();return l=='true'?true:l=='false'?false:E(0)}
const G=v=>{let n=N(v);return Q(n)?n:Math.trunc(n)}
const R=v=>v===+v?0:''+v===v?1:2
const C=(a,b)=>{if(a===null)a=R(b)==0?0:R(b)==1?'':false;if(b===null)b=R(a)==0?0:R(a)==1?'':false;let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const H=r=>Math.abs(r)<1/0?r:E(1)
const D=(o,a,b)=>{if(o=='&'){let x=S(a),y=S(b);return Q(x)?x:Q(y)?y:x+y}
if('=<>'.includes(o[0])){let c=C(a,b);return o=='='?c==0:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<1:c>-1}
let x=N(a),y=N(b);if(Q(x))return x;if(Q(y))return y;
if(o=='^'){if(x==0&&y==0)return E(1);if(x==0&&y<0)return E(3);return H(x**y)}
if(o=='/'&&y==0)return E(3);return H(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y)}
const U=(v,n,g,t)=>{let f=-1,w=R(v);for(let i=0;i<n;i++){let x=g(i);if(x===null||Q(x)||R(x)!=w)continue;let k=C(x,v);if(!t){if(!k)return i}else{if(t>0?k>0:k<0)break;f=i}}return f}
const solve=WB=>{
let M={},FL=[];
for(let l of WB){let i=l.indexOf('\t');if(i<0)continue;let r=l.slice(0,i),a=r.charCodeAt(0)-65,b=+r.slice(1),c=l.slice(i+1);
if(c[0]=='='){let g=P(c.slice(1));M[a+','+b]={f:g};FL.push([a,b,r])}
else M[a+','+b]={v:c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
const V=(c,r)=>{let q=M[c+','+r];if(!q)return null;if(!q.f)return q.v;if('z'in q)return q.z;if(q.g)return E(5);q.g=1;let v=X(q.f);q.g=0;q.z=v;return v}
const RH=n=>n[0]==4?[1,1,n[1],n[2]]:n[0]==5?[n[3]-n[1]+1,n[4]-n[2]+1,n[1],n[2]]:null
const CO=n=>{let t=RH(n);if(!t)return null;let s=[];for(let r=0;r<t[1];r++)for(let c=0;c<t[0];c++)s.push(V(t[2]+c,t[3]+r));return s}
const AG=z=>{let n=[];for(let a of z){let s=CO(a);if(s){for(let v of s){if(Q(v))return v;v===+v&&n.push(v)}}else{let q=N(X(a));if(Q(q))return q;n.push(q)}}return n}
const FN=(nm,z)=>{
if(nm=='IF'){if(z.length<2||z.length>3)return E(0);let b=L(X(z[0]));if(Q(b))return b;return b?X(z[1]):z.length>2?X(z[2]):false}
if(['SUM','AVERAGE','MIN','MAX'].includes(nm)){let n=AG(z);if(!Array.isArray(n))return n;if(!n.length)return nm=='AVERAGE'?E(3):0;let s=0;for(let v of n)s+=v;return nm=='SUM'?H(s):nm=='AVERAGE'?H(s/n.length):Math[nm=='MIN'?'min':'max'](...n)}
if(nm=='COUNT'){let k=0;for(let a of z){let s=CO(a);if(s){for(let v of s)k+=v===+v}else{let v=X(a);if(!Q(v)&&(v===+v||v===!!v||''+v===v&&!Q(N(v))))k++}}return k}
if(nm=='CONCAT'){let s='';for(let a of z){let q=CO(a);if(q){for(let v of q){if(Q(v))return v;let x=S(v);if(Q(x))return x;s+=x}}else{let v=X(a);if(Q(v))return v;let x=S(v);if(Q(x))return x;s+=x}}return s}
if(nm=='VLOOKUP'){if(z.length<3||z.length>4)return E(0);let v=X(z[0]);if(Q(v))return v;if(v===null)return E(2);let t=RH(z[1]);if(!t)return E(0);let o=G(X(z[2]));if(Q(o))return o;let ap=z.length>3?L(X(z[3])):true;if(Q(ap))return ap;if(o<1)return E(0);if(o>t[0])return E(4);let q=U(v,t[1],i=>V(t[2],t[3]+i),ap?1:0);return q<0?E(2):V(t[2]+o-1,t[3]+q)}
if(nm=='INDEX'){if(z.length<2||z.length>3)return E(0);let t=RH(z[0]);if(!t)return E(0);let r=G(X(z[1]));if(Q(r))return r;let o=z.length==3?G(X(z[2])):1;if(Q(o))return o;if(z.length<3&&t[1]==1&&t[0]>1){o=r;r=1}if(r<1||o<1)return E(0);if(r>t[1]||o>t[0])return E(4);return V(t[2]+o-1,t[3]+r-1)}
if(nm=='MATCH'){if(z.length<2||z.length>3)return E(0);let v=X(z[0]);if(Q(v))return v;if(v===null)return E(2);let t=RH(z[1]);if(!t)return E(0);let ty=z.length>2?G(X(z[2])):1;if(Q(ty))return ty;ty=ty<0?-1:ty>0?1:0;if(t[0]>1&&t[1]>1)return E(2);let q=U(v,t[0]*t[1],i=>V(t[2]+i%t[0],t[3]+(i/t[0]|0)),ty);return q<0?E(2):q+1}
if(nm=='LEFT'||nm=='RIGHT'){if(!z.length||z.length>2)return E(0);let t=S(X(z[0]));if(Q(t))return t;let n=1;if(z.length>1){n=G(X(z[1]));if(Q(n))return n}if(n<0)return E(0);return nm=='LEFT'?t.slice(0,n):n?t.slice(-n):''}
if(nm=='LEN'){if(z.length!=1)return E(0);let t=S(X(z[0]));return Q(t)?t:t.length}
if(nm=='DATE'){if(z.length!=3)return E(0);let a=z.map(a=>G(X(a)));for(let v of a)if(Q(v))return v;let y=a[0],m=a[1],d=a[2];if(y<1900||y>9999)return E(1);let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?E(1):s}
if(['YEAR','MONTH','DAY'].includes(nm)){if(z.length!=1)return E(0);let n=N(X(z[0]));if(Q(n))return n;let s=n|0;if(s<61||s>2958465)return E(1);let d=new Date((s-25569)*864e5);return{YEAR:d.getUTCFullYear(),MONTH:d.getUTCMonth()+1,DAY:d.getUTCDate()}[nm]}
return E(6)}
const X=n=>{let t=n[0];if(t<3)return n[1];if(t==3)return E(n[1]);if(t==4)return V(n[1],n[2]);if(t==5)return E(0);if(t==6)return FN(n[1],n[2]);let a=X(n[2]);if(Q(a))return a;if(t==8){let q=N(a);if(Q(q))return q;return n[1]=='%'?q/100:-q}let b=X(n[3]);if(Q(b))return b;return D(n[1],a,b)}
let o='';
for(let[c,r,s]of FL){let u=V(c,r);o+=s+'\t'+(u===null?'0':Q(u)?u.e:u===+u?''+u:''+u===u?JSON.stringify(u):u?'TRUE':'FALSE')+'\n'}
return o}
for(let id of RD(I).sort()){let w=I+'/'+id+'/workbook.txt',y=O+'/'+id,L,o;try{L=F(w,'utf8').split('\n');o=solve(L)}catch(e){o=L.filter(l=>l.includes('\t=')).map(l=>l.split('\t')[0]+'\t0\n').join('')}M(y,{recursive:true});W(y+'/values.txt',o)}
