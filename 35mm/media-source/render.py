from pathlib import Path
import sys, subprocess, time, os
root=Path(__file__).resolve().parent
sys.path.insert(0,str(root/'renderlib'))
import moderngl as gl
import numpy as np
from PIL import Image
out=root.parent/'web'
render='movie' in sys.argv
H=int(os.environ.get('RENDER_H', '1080' if render else '450'))
W=H*16//9
FPS=48
ctx=gl.create_standalone_context(require=430)
print(ctx.info['GL_RENDERER'],W,H,flush=True)
vert="""#version 430
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?2:0,gl_VertexID==2?2:0);
 uv=p;
 gl_Position=vec4(p*2.-1.,0,1);
}
"""
def shader(file):
    prog=ctx.program(vertex_shader=vert,fragment_shader=(root/file).read_text())
    return prog,ctx.vertex_array(prog,[])
def target(w,h,fmt='f2',n=4):
    tex=ctx.texture((w,h),n,dtype=fmt)
    tex.repeat_x=tex.repeat_y=False
    return tex,ctx.framebuffer([tex])
scene,sceneVA=shader('event.glsl')
blur,blurVA=shader('bloom.glsl')
grade,gradeVA=shader('grade.glsl')
rng=np.random.default_rng(35)
noise=ctx.texture((1024,1024),4,rng.integers(0,256,size=(1024,1024,4),dtype='u1').tobytes())
noise.build_mipmaps()
noise.use(0)
word=ctx.texture((3320,1120),1,np.load(root/'word.npy').tobytes(),dtype='f4')
word.repeat_x=word.repeat_y=False
word.use(1)
scene['grain']=0
scene['atlas']=1
scene['res']=(W,H)
scene['samples']=int(os.environ.get('SAMPLES', '3' if render else '1'))
frame,fb=target(W,H)
chain=[target(W>>p,H>>p) for p in range(1,7)]
final,result=target(W,H,'f1',3)
for n in range(7):
    grade['layer'+str(n)]=2+n
blur['src']=2
def draw(t):
    scene['clockTime']=t
    fb.use()
    sceneVA.render(vertices=3)
    last=frame
    for tex,buf in chain:
        last.use(2)
        buf.use()
        blurVA.render(vertices=3)
        last=tex
    frame.use(2)
    for i,(tx,buf) in enumerate(chain):tx.use(3+i)
    grade['t']=t
    result.use()
    gradeVA.render(vertices=3)
    return result.read(components=3,alignment=1)
if render:
    dest=out/'35mm.mp4'
    cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-vcodec','rawvideo','-s',f'{W}x{H}','-pix_fmt','rgb24','-r',str(FPS),'-i','-','-i',str(root/'film35.wav'),'-vf','vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','h264_nvenc','-preset','p6','-tune','hq','-rc','vbr','-cq','19','-b:v','0','-spatial-aq','1','-profile:v','high','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','320k','-movflags','+faststart',str(dest)]
    if H==1080:
        cmd[-1:-1]=['-maxrate','16M','-bufsize','22M']
    if H==2160:
        dest=out/'35mm-4K.mp4'
        cmd[-1]=str(dest)
        cmd[cmd.index('-cq')+1]='17'
        cmd[cmd.index('-b:v')+1]='58M'
        cmd[-1:-1]=['-maxrate','85M','-bufsize','90M']
    enc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    start=time.time()
    for i in range(12*FPS):
        enc.stdin.write(draw(i/FPS))
        if i%48==0:print(i, time.time()-start,flush=True)
    enc.stdin.close()
    if enc.wait()!=0:raise SystemExit(1)
    print('finished',dest)
else:
    for val in sys.argv[1:]:
        pixels=draw(float(val))
        Image.frombytes('RGB',(W,H),pixels).transpose(Image.Transpose.FLIP_TOP_BOTTOM).save(root/('shot'+val+'.jpg'),quality=95)
# Modified by Horizonte contributors, 2026-12-17. See NOTICES.md.
