"""35mm original stereo ident. No samples or outside recordings."""
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io.wavfile import write
rate = 48000
t = np.arange(rate*12)/rate
out = np.zeros((2,t.size))
rng = np.random.default_rng(3512)
tau = np.pi*2
def add(x,pan=0):
    out[:] += x*np.sqrt(np.array([1.-pan,1.+pan]).reshape(2,-1)*.5)
def air(lo,hi):
    a=sosfilt(butter(3,[lo,hi],fs=rate,btype='band',output='sos'),rng.normal(size=t.size))
    return a/np.std(a)
def hit(at):
    x=np.maximum(0,t-at)
    add((np.sin(tau*(35*x+2.2*(1-np.exp(-45*x))))+.33*np.sin(tau*70*x))*(1-np.exp(-430*x))*np.exp(-2.3*x)*.67)
    add(air(70,440)*np.exp(-11*x)*(1-np.exp(-320*x))*.23)
def glass(at,f,v,pan):
    x=np.maximum(0,t-at)
    for r,a,d in [(1,1,.64),(2.002,.22,1.3),(3.01,.09,1.7),(4.27,.048,2.2)]:
        add(np.sin(tau*(f*r*x+.02*np.sin(x*9)))*v*a*(1-np.exp(-74*x))*np.exp(-d*x),pan)
# A projector accelerating, a gate closing, two low bowed notes.
tick=air(1450,6200)
for time in np.arange(.16,2.82,.055):
    x=np.maximum(0,t-time)
    add(tick*np.exp(-x*280)*(1.-np.exp(-x*1400))*(.026+.032*(.5+.5*np.cos(time*tau*4.54))),np.sin(time*3)*.65)
for center,d,v in [(1.06,.64,.035),(2.86,.42,.09),(4.03,.65,.026),(6.35,.68,.095),(8.0,.46,.023)]:
    env=np.exp(-((t-center)/d)**2)
    add((air(85,610)+.29*air(1700,4300))*v*env,np.tanh((t-center)*3)*.71)
for at in [2.89,6.42]:hit(at)
for start,freq,vol in [(.08,55,.122),(.78,82.407,.069),(2.89,73.416,.134),(4.0,110,.05),(6.42,36.708,.21),(6.42,73.416,.13),(6.58,110,.085),(6.79,164.81,.048)]:
    x=np.maximum(0,t-start)
    env=(1-np.exp(-x*4.8))*np.exp(-x*.67)
    for k in range(1,7):
        add(vol*env*np.sin(tau*freq*k*x+.18*np.sin(t*3+k))/k**1.42,(-1)**k*.25)
for args in [(1.13,440,.04,-.46),(2.89,293.665,.155,.2),(3.36,440,.083,-.38),(5.04,329.63,.083,.51),(6.42,146.83,.21,0),(6.49,293.665,.14,-.3),(6.58,440,.125,.37),(6.76,554.37,.094,-.4),(7.93,659.255,.052,.52),(8.11,880,.027,-.43)]:glass(*args)
for i in range(2):
    impulse=air(160,4700)*np.exp(-t*2.25)*(t>.033)
    out[i]+=fftconvolve(out[i],impulse/np.linalg.norm(impulse))[:t.size]*.52
out*=np.minimum(t*6,1)*np.minimum((12-t)/1.43,1)**2
mix=np.tanh(out*1.44)
write(Path(__file__).with_name('film35.wav'),rate,(mix.T*27000).astype('int16'))
# Modified by 35mm contributors, 2026-12-17. See NOTICES.md.
