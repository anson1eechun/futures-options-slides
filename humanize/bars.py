# builds 5-minute bars for every chart day -> data/bars.json
import json,csv,datetime as d,re
tz=d.timezone(d.timedelta(hours=8)); out={}
def yahoo(s,day):
    r=json.load(open(f'data/y5_{s}.json'))['chart']['result'][0]; q=r['indicators']['quote'][0]; o=[]
    for i,t in enumerate(r['timestamp']):
        x=d.datetime.fromtimestamp(t,tz)
        if x.strftime('%Y-%m-%d')==day and q['close'][i] is not None: o.append([x.strftime('%H:%M')]+[round(q[k][i],2) for k in('open','high','low','close')]+[(q['volume'][i] or 0)/1000])
    return o
def taifex(f,prod,con,day):
    b={}
    for r in csv.reader(open(f,encoding='big5',errors='ignore')):
        if len(r)<6 or r[0].strip()!=day or r[1].strip()!=prod or r[2].strip()!=con: continue
        t=r[3].strip(); hh,mm=int(t[:2]),int(t[2:4]); m=hh*60+mm
        if not(525<=m<=825): continue
        m=min(m,820); k=m//5*5; p=float(r[4]); v=float(r[5])/2
        x=b.setdefault(k,[p,p,p,p,0]); x[1]=max(x[1],p); x[2]=min(x[2],p); x[3]=p; x[4]+=v
    return [[f'{k//60:02d}:{k%60:02d}']+b[k] for k in sorted(b)]
def cnyes(day):
    j=json.load(open('data/cnyes_TWF_TXF_FUTURES.json'))['data']; o=[]
    for i,t in enumerate(j['t']):
        x=d.datetime.fromtimestamp(t,tz)
        if x.strftime('%Y-%m-%d')==day and '08:45'<=x.strftime('%H:%M')<='13:40': o.append([x.strftime('%H:%M'),j['o'][i],j['h'][i],j['l'][i],j['c'][i],j['v'][i]])
    return sorted(o)
for k,s,day in [('8046_1022','8046.TW','2026-10-22'),('8021_1022','8021.TW','2026-10-22'),('8046_1105','8046.TW','2026-11-05'),('8021_1105','8021.TW','2026-11-05'),('2609_1105','2609.TW','2026-11-05'),('8021_1126','8021.TW','2026-11-26'),('2368_1215','2368.TW','2026-12-15')]: out[k]=yahoo(s,day)
out['mxf_1118']=taifex('ticks/Daily_2026_11_18.csv','MTX','202611','20261118')
out['txf_1208']=taifex('ticks/Daily_2026_12_08.csv','TX','202612','20261208')
out['txf_1216']=cnyes('2026-12-16')
json.dump(out,open('data/bars.json','w'))
for k,v in out.items(): print(k,len(v),v[0][0],v[-1][0],'O',v[0][1],'H',max(x[2] for x in v),'L',min(x[3] for x in v),'C',v[-1][4],'V',round(sum(x[5] for x in v)))
