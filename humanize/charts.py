import json,os,warnings
warnings.filterwarnings('ignore')
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
from PIL import Image,ImageDraw,ImageFont
plt.rcParams['font.family']=['PingFang HK','Heiti TC']; plt.rcParams['axes.unicode_minus']=False
BG,GR,TX,MU,UP,DN,YE,VW,LV='#131722','#232938','#E6E9EF','#8B93A7','#F23645','#4CAF50','#FFD60A','#5AA9FF','#C792EA'
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../trading-slides/slides/trading-report/assets/')
B=json.load(open('data/bars.json'))
CLOSE={'8046_1022':1265,'8021_1022':479,'8046_1105':972,'8021_1105':340.5,'2609_1105':60.0,'8021_1126':261.5,'2368_1215':623}
def fmt(v): return f'{v:,.0f}' if v>=1000 or float(v).is_integer() else f'{v:,.1f}'
def k(key,title,price=None,tag='',levels=(),w=1110,h=554,settle=None,vol='張',left=False,lab_x=0,below=False,at=()):
    R=[r[:] for r in B[key]]
    if key in CLOSE: R.append(['13:30']+[CLOSE[key]]*4+[0])
    s=2; fs=lambda x:x*s*72/200
    f=plt.figure(figsize=(w*s/200,h*s/200),dpi=200,facecolor=BG)
    a=f.add_axes([.02,.285,.865,.60],facecolor=BG); v=f.add_axes([.02,.085,.865,.17],facecolor=BG,sharex=a)
    n=len(R); pv=vv=0; vw=[]
    for i,(t,o,hi,lo,c,q) in enumerate(R):
        col=UP if c>=o else DN
        a.plot([i,i],[lo,hi],color=col,lw=2.2,solid_capstyle='butt',zorder=3)
        top=max(hi for _,_,hi,_,_,_ in R); bot=min(x[3] for x in R)
        a.add_patch(Rectangle((i-.34,min(o,c)),.68,max(abs(c-o),(top-bot)*.004),color=col,lw=0,zorder=4))
        v.bar(i,q,.72,color=col,alpha=.75)
        pv+=(hi+lo+c)/3*q; vv+=q; vw.append(pv/vv if vv else c)
    a.plot(range(n),vw,color=VW,lw=2.6,zorder=5)
    pad=(top-bot)*.07; a.set_ylim(bot-pad,top+pad); a.set_xlim(-1,n+.2)
    for y,l in levels:
        if bot-pad<y<top+pad:
            a.axhline(y,color=LV,lw=2,ls=(0,(6,4)),zorder=2); a.text(.3,y,l,color=LV,fontsize=fs(19),va='bottom',ha='left',zorder=6)
    for p,c,tg in ((price,YE,tag),(settle,YE,tag)):
        if p is None: continue
        a.axhline(p,color=c,lw=2.6,zorder=6)
        a.text(1.006,p,fmt(p),transform=a.get_yaxis_transform(),color='#111',fontsize=fs(23),va='center',ha='left',bbox=dict(fc=c,ec='none',boxstyle='square,pad=.22'),zorder=9)
        a.text(lab_x if left else n-1,p+(top-bot)*(-.022 if below else .018),tg,color=c,fontsize=fs(24),va='top' if below else 'bottom',ha='left' if left else 'right',zorder=9,bbox=dict(fc=BG,ec='none',alpha=.75,pad=2))
    for t in at:  # 成交時間：落在哪一根 5 分 K（12:34 在 12:30 那根）
        m=int(t[:2])*60+int(t[3:]); key5=f'{m//5*5//60:02d}:{m//5*5%60:02d}'; i=[r[0] for r in R].index(key5); assert R[i][3]<=price<=R[i][2],(key,t,R[i])
        x=i+(m%5)/5-.4; a.plot([x,x],[bot-pad,price],color=YE,lw=2,ls=(0,(2,2)),zorder=6); v.axvline(x,color=YE,lw=2,ls=(0,(2,2)))
        a.scatter([x],[price],s=230,color=YE,edgecolors=BG,linewidths=3,zorder=10)
    a.yaxis.tick_right(); a.tick_params(colors=MU,labelsize=fs(20),length=0); a.grid(color=GR,lw=1); a.tick_params(labelbottom=False)
    a.yaxis.set_major_formatter(lambda y,_:fmt(y)); a.yaxis.set_major_locator(plt.MaxNLocator(6))
    if price or settle:
        P=price or settle
        for tl in a.get_yticks(): pass
        a.set_yticks([y for y in a.get_yticks() if abs(y-P)>(top-bot)*.055 and bot-pad<y<top+pad])
    ti=[i for i,r in enumerate(R) if r[0].endswith(':00') or (r[0].endswith(':30') and r[0]!='13:30')]
    v.set_xticks(ti,[R[i][0] for i in ti]); v.yaxis.tick_right(); v.set_yticks([]); v.tick_params(colors=MU,labelsize=fs(20),length=0); v.grid(color=GR,lw=1,axis='x')
    for x in (a,v): [sp.set_visible(False) for sp in x.spines.values()]
    f.text(.022,.938,title,color=TX,fontsize=fs(27),va='center')
    o,c=R[0][1],R[-1][4]
    f.text(.978,.938,f'開 {fmt(o)}  高 {fmt(top)}  低 {fmt(bot)}  收 {fmt(c)}',color=MU,fontsize=fs(20),va='center',ha='right')
    f.text(.895,.115,f'量({vol})',color=MU,fontsize=fs(17),va='center')
    f.savefig(OUT+key+'.png',facecolor=BG); plt.close(f); print(key,'ok')
VL='VWAP'
k('8046_1022','南電 8046　10/22　5 分 K',1340,'10:01 買進 1,340 × 2 張',at=['10:01'])
k('8021_1022','尖點 8021　10/22　5 分 K',509,'10:35 買進 509 × 2 張',at=['10:35'])
k('8046_1105','南電 8046　11/5　5 分 K',1030,'10:27 賣出 1,030 × 1 張',[(1042.4,'日線 EMA144  1,042')],w=850,h=560,at=['10:27'])
k('8021_1105','尖點 8021　11/5　5 分 K',350.5,'10:28 賣出 350.5 × 1 張',w=850,h=560,at=['10:28'])
k('2609_1105','陽明 2609　11/5　5 分 K',60.9,'10:29、10:30 買進 60.9 × 2 張',[(59.6,'日線 EMA676  59.6')],at=['10:29','10:30'])
k('mxf_1118','小台 202611　11/18 結算日　5 分 K',settle=40024,tag='最後結算價 40,024',vol='口',left=True,below=True)
k('8021_1126','尖點 8021　11/26　5 分 K',254,'11:04 買進 254 × 1 張',[(236.7,'日線 EMA576  236.7')],at=['11:04'])
k('txf_1208','大台 202612　12/8　5 分 K',39013,'10:45 買進 39,013 × 1 口',vol='口',left=True,lab_x=37,at=['10:45'])
k('2368_1215','金像電 2368　12/15　5 分 K',625,'10:54 買進 625 × 3 張',at=['10:54'])
k('txf_1216','大台 202612　12/16 結算日　5 分 K',settle=36834,tag='最後結算價 36,834',vol='口',left=True)
# TradingView screenshots: crop to the chart, 2x, add my fill line
F=lambda z:ImageFont.truetype('/System/Library/Fonts/STHeiti Medium.ttc',z)
def tv(src,key,y,txt,lab,xr,xt=None):
    im=Image.open(f'tv/{src}.jpg').convert('RGB').crop((57,44,1185,607)).resize((2256,1126),Image.LANCZOS); g=ImageDraw.Draw(im)
    Y=int((y-44)*2); g.line([(0,Y),(2152,Y)],fill=YE,width=5)
    f=F(44); bw=g.textlength(lab,font=f); g.rectangle([2152,Y-28,2256,Y+28],fill=YE); p=F(34); g.text((2204,Y),txt,fill='#111',font=p,anchor='mm')
    X=int((xr-57)*2); g.rectangle([X-bw-28,Y-72,X,Y-8],fill='#131722'); g.text((X-14,Y-40),lab,fill=YE,font=f,anchor='rm')
    if xt:
        T=int((xt-57)*2)
        for q in range(Y,1060,16): g.line([(T,q),(T,q+8)],fill=YE,width=4)
        g.ellipse([T-17,Y-17,T+17,Y+17],fill='#131722'); g.ellipse([T-13,Y-13,T+13,Y+13],fill=YE)
    im.save(OUT+key+'.png'); print(key,'ok')
tv('1008','txf_1008',192+(49640-49607)*43/40,'49,607','11:24 買進 49,607 × 2 口',1115,622)
tv('1021','txf_1021',490,'46,650','最後結算價 46,650',480)
tv('1022','mxf_1022',267-(47000-46900)*.3763,'47,000','09:46 買進 47,000 × 1 口',1115,281)
# TAIEX daily with trade markers
D=[r for r in json.load(open('data/d_TWII.json')) if r[0]>='2026-09-21']
if D[-1][0]!='2026-12-23': print('last',D[-1])
i0={r[0]:i for i,r in enumerate(D)}
w,h,s=1720,640,2; fs=lambda x:x*s*72/200
f=plt.figure(figsize=(w*s/200,h*s/200),dpi=200,facecolor=BG); a=f.add_axes([.012,.085,.925,.88],facecolor=BG)
for i,(t,o,hi,lo,c) in enumerate(D):
    col=UP if c>=o else DN; a.plot([i,i],[lo,hi],color=col,lw=2.2,zorder=3); a.add_patch(Rectangle((i-.33,min(o,c)),.66,max(abs(c-o),30),color=col,lw=0,zorder=4))
def mk(day,txt,up,dy,col=YE):
    i=i0[day]; r=D[i]; y=r[3] if up else r[2]; m='^' if up else 'v'; yy=y-420 if up else y+420
    a.scatter([i],[yy],marker=m,s=330,color=col,zorder=8); a.text(i,yy-dy if up else yy+dy,txt,color=col,fontsize=fs(23),ha='center',va='top' if up else 'bottom',linespacing=1.25,zorder=9)
mk('2026-10-08','10/8\n大台 ×2',True,800)
mk('2026-10-22','10/22\n小台、南電、尖點',True,800)
mk('2026-11-05','11/5 買陽明\n賣南電、尖點',True,4100); a.plot([i0['2026-11-05']]*2,[36700,40100],color=YE,lw=1.6,ls=':')
mk('2026-11-26','11/26\n尖點',True,2100)
mk('2026-12-08','12/8\n大台',True,800)
mk('2026-12-15','12/15\n金像電',True,1300)
for day,t,yy in [('2026-10-15','10/14 CPI\n年增 3.7%',50900),('2026-11-04','11/4 美國\n期中選舉開票',47600),('2026-11-18','11/18 輝達財報\n11 月合約結算',44600),('2026-12-07','12/7 單日\n跌 2,077 點',45200)]:
    i=i0[day]; a.plot([i,i],[D[i][2]+150,yy-150],color=MU,lw=1.6,ls=':',zorder=2); a.text(i,yy,t,color=TX,fontsize=fs(22),ha='center',va='bottom',linespacing=1.25)
a.set_ylim(31800,53800); a.set_xlim(-1,len(D)+1.2); a.yaxis.tick_right(); a.yaxis.set_major_formatter(lambda y,_:f'{y:,.0f}'); a.grid(color=GR,lw=1); a.tick_params(colors=MU,labelsize=fs(21),length=0)
tk=[i for i,r in enumerate(D) if r[0][5:] in('10-01','10-15','11-02','11-16','12-01','12-16','12-23')]; a.set_xticks(tk,[D[i][0][5:].replace('-','/').lstrip('0') for i in tk])
[sp.set_visible(False) for sp in a.spines.values()]
f.savefig(OUT+'taiex.png',facecolor=BG); print('taiex',len(D),D[-1], 'high',max(D,key=lambda r:r[2])[:3],'low',min(D,key=lambda r:r[3]))
# 日線＋Vegas 通道（EMA144/169），11/5 出場理由的查證圖
def day(sym,name,d0,d1,mark,note):
    R=json.load(open(f'data/d_{sym}.TW.json')); C=[r[4] for r in R]
    def ema(n):
        a=2/(n+1); e=C[0]; o=[]
        for c in C: e=c*a+e*(1-a); o.append(e)
        return o
    A,Bm=ema(144),ema(169); ix=[i for i,r in enumerate(R) if d0<=r[0]<=d1]; w,h,s=850,400,2; fs=lambda x:x*s*72/200
    f=plt.figure(figsize=(w*s/200,h*s/200),dpi=200,facecolor=BG); a=f.add_axes([.02,.10,.865,.755],facecolor=BG)
    for k_,i in enumerate(ix):
        _,o,hi,lo,c=R[i]; col=UP if c>=o else DN; a.plot([k_,k_],[lo,hi],color=col,lw=2,zorder=3); a.add_patch(Rectangle((k_-.34,min(o,c)),.68,max(abs(c-o),.5),color=col,lw=0,zorder=4))
    X=range(len(ix)); a.fill_between(X,[A[i] for i in ix],[Bm[i] for i in ix],color='#FFFFFF',alpha=.35,zorder=5); a.plot(X,[A[i] for i in ix],color='#FFFFFF',lw=1.8,zorder=5); a.plot(X,[Bm[i] for i in ix],color='#FFFFFF',lw=1.8,zorder=5)
    m=[R[i][0] for i in ix].index(mark); i=ix[m]; print(sym,mark,'收',round(C[i],1),'EMA144',round(A[i],1),'EMA169',round(Bm[i],1))
    hi=max(R[j][2] for j in ix); lo=min(R[j][3] for j in ix); a.axvline(m,color=YE,lw=2,ls=(0,(2,2)),zorder=2)
    a.text(m-.8,hi,note,color=YE,fontsize=fs(22),ha='right',va='top',linespacing=1.3,zorder=9,bbox=dict(fc=BG,ec='none',alpha=.8,pad=3))
    a.set_xlim(-1,len(ix)+.5); a.set_ylim(lo-(hi-lo)*.06,hi+(hi-lo)*.05); a.yaxis.tick_right(); a.tick_params(colors=MU,labelsize=fs(20),length=0); a.grid(color=GR,lw=1); a.yaxis.set_major_locator(plt.MaxNLocator(5)); a.yaxis.set_major_formatter(lambda y,_:f'{y:,.0f}')
    ds=[R[j][0] for j in ix]; tk=[q for q in range(len(ds)) if q==0 or ds[q][5:7]!=ds[q-1][5:7]][1:]; a.set_xticks(tk,[ds[q][5:].replace('-','/').lstrip('0') for q in tk])
    [sp.set_visible(False) for sp in a.spines.values()]
    f.text(.022,.925,f'{name}　日 K　白帶：EMA144/169',color=TX,fontsize=fs(25),va='center'); f.savefig(OUT+f'ema_{sym}.png',facecolor=BG); plt.close(f)
day('8046','南電 8046','2026-08-03','2026-11-13','2026-11-05','11/5 賣出 1,030\nEMA144 = 1,042')
day('8021','尖點 8021','2026-08-03','2026-11-13','2026-11-04','11/4 收 378\nEMA169 = 403.5')
