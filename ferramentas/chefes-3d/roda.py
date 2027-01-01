import sys,time; sys.path.insert(0,'/tmp/w/m3')
# roda.py quem modo pasta px amostras total i0 i1 : modo loop | gira
q,modo,pasta,px,am,N,a,b=sys.argv[1:9]; px,am,N,a,b=map(int,(px,am,N,a,b)); import os; os.makedirs(pasta,exist_ok=True)
from kit import *; M=__import__(q); f=getattr(M,'cena_'+q)
for i in range(a,b,1):
    if modo=='loop': f(i/N,0,px,am)
    else: f(i/N,38*math.sin(2*math.pi*i/N),px,am)
    foto(f'{pasta}/{q}-{modo}-{i:02d}.png')
print('ok',time.process_time())
