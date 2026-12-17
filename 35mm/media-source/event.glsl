#version 430
// 35mm contributors, 2026. Perforated film wound around curved guides, then a
// macro tracking shot across the bevel of the extruded vector wordmark.
in vec2 uv;
out vec4 frag;
uniform sampler2D grain,atlas;
uniform float clockTime;
uniform vec2 res;
uniform int samples;
const vec3 flame=vec3(1,.32,.073), honey=vec3(1,.56,.22), white=vec3(1,.91,.8);
const float PI=3.14159265;
float sat(float x){return clamp(x,0.,1.);}
float pulse(float x,float s){return exp(-abs(x)*s);}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float rect(vec2 p,vec2 b){
    vec2 a=abs(p)-b;
    return length(max(a,0.))+min(max(a.x,a.y),0.);
}
vec3 light(vec2 p){
    return honey*(.022/(.0018+dot(p,p)*47.)+.93*exp(-abs(p.y)*235.-abs(p.x)*3.))
          +flame*.18*exp(-6.*length(p));
}
vec3 dust(vec2 p,float t){
    vec3 c=vec3(0);
    for(int i=0;i<4;i++){
        float z=.45+.45*i;
        vec2 a=p*(8.+8.*z)+t*vec2(-.15*float(i+1),-.36);
        vec3 hash=textureLod(grain,(floor(a)+.5)/1024.,0.).rgb;
        vec2 q=fract(a)-.1-.8*hash.xy;
        q.y+=.053*sin(t*1.2+hash.x*32.);
        c+=honey*pow(hash.z,9.)*exp(-length(q)*mix(21.,74.,hash.y))*(.4+.4*sin(t*2.+hash.y*73.));
    }
    return c;
}
// Project onto successively slanted cylindrical pieces of celluloid.
vec3 rolls(vec2 p,float t) {
    vec3 rd=normalize(vec3(p,-1.28)), col=.013*flame;
    for(int j=0;j<5;j++){
        float i=float(j);
        vec3 d=rd, o=vec3(0,0,2.4);
        float phi= -.92+.43*t+.52*i;
        o.xy=rot(phi)*o.xy; d.xy=rot(phi)*d.xy;
        o.xz=rot(.62+.11*t)*o.xz; d.xz=rot(.62+.11*t)*d.xz;
        o.yz=rot(-.242+.135*i)*o.yz; d.yz=rot(-.242+.135*i)*d.yz;
        float r=1.03-.086*i;
        o.y+=.94*sin(1.51*t+.58*i+.1)-.18;
        float k=dot(d.xz,d.xz), b=dot(o.xz,d.xz);
        float det=b*b-k*(dot(o.xz,o.xz)-r*r);
        if(det<0.)continue;
        vec3 h=o+d*((-b-sqrt(det))/k);
        float u=atan(h.x,h.z), v=h.y;
        float sp=.082/r;
        float run=u/sp+12.*t+2.6*t*t+i*.47;
        float y=abs(v);
        float width=.244;
        float edge=width-y;
        float perforation=rect(vec2((fract(run)-.5)*.082,y-.199),vec2(.018,.012))-.005;
        float aa=.0019+.0018*abs(i-3.);
        float hole=1.-smoothstep(-aa,aa,perforation);
        float mask=smoothstep(-aa,aa,edge)*(1.-hole);
        float border=pulse(edge,250.)+.7*pulse(perforation,360.);
        float cell=abs(fract(run*.25)-.5);
        float film=smoothstep(.147,.153,y)+smoothstep(.472,.488,cell);
        float scratches=textureLod(grain, vec2(v*1.1,run*.001),1.).x;
        float ray=u+.48*sin(.55*t+i*.7)+v*.38;
        float shine=.33*pulse(ray,4.)+.65*pulse(ray+.28,12.)+pulse(ray-.26,44.);
        vec3 strip=vec3(.008,.005,.004)+honey*(.06+.43*shine)*(.16+.7*film)
              +(.22+shine)*border*vec3(1.4,.58,.22)+white*(shine*shine*.26+shine*scratches*.16);
        strip+=flame*.024*(1.+sin(run*.23))*(1.-film);
        col=mix(col,strip,mask*.97)+flame*border*shine*.5*smoothstep(-.01,.0,edge);
    }
    return col;
}
float distanceToType(vec3 p){
    vec2 size=vec2(166./56.,1.);
    vec2 v=p.xy/size+.5;
    float sdf=textureLod(atlas,clamp(v,.0,1.),0.).r+length(max(abs(p.xy)-size*.5,0.));
    vec2 q=vec2(sdf,abs(p.z)-.048)+.010;
    return min(max(q.x,q.y),0.)+length(max(q,0.))-.010;
}
vec3 bevel(vec3 p){
    vec2 h=vec2(.0016,0.);
    return normalize(vec3(distanceToType(p+h.xyy)-distanceToType(p-h.xyy),
        distanceToType(p+h.yxy)-distanceToType(p-h.yxy),
        distanceToType(p+h.yyx)-distanceToType(p-h.yyx)));
}
vec3 castType(vec3 ro,vec3 rd,vec3 bg,float t){
    if(rd.z>=-.04)return bg;
    float d=max(.0,(.059-ro.z)/rd.z);
    vec3 h;
    float hit=1.;
    for(int i=0;i<68;i++){
        h=ro+rd*d;
        if(h.z<-.063)return bg;
        hit=distanceToType(h);
        if(hit<.00024)break;
        d+=hit*.85;
    }
    if(hit>.0004)return bg;
    vec3 n=bevel(h), refl=reflect(rd,n);
    float face=sat(n.z);
    float copper=1.-smoothstep(.01,.07,h.x);
    vec3 metal=mix(vec3(.85,.845,.836),vec3(1,.365,.094),copper);
    float brush=textureLod(grain,h.xy*vec2(.018,1.5),1.4).x;
    float fr=pow(1.-sat(dot(-rd,n)),2.);
    float sweep=h.x+.38*h.y+2.4-1.02*(t-5.85)+refl.x*.37;
    float seam=refl.y+.19*refl.x+.5*sin(h.x*1.43+t*1.7)+.28*h.y;
    float soft=.023+1.12*smoothstep(5.75,8.,t)*(.72+.36*h.y-.13*h.x);
    float edge=.9*abs(n.y)+.41*abs(n.x);
    float band=1.35*pulse(sweep,4.)+.86*pulse(sweep+.23,34.)+.27*pulse(sweep+.42,25.);
    float studio=.065+.89*pulse(seam+.16,16.)+1.7*pulse(seam-.7,32.);
    vec3 color=metal*(soft*(.06+.91*face)+studio*(.23+.9*edge)+.16*fr+band);
    color+=white*(.12+.95*edge)*pulse(seam+.25,23.);
    color+=mix(white,honey,copper)*band*.38+metal*pow(1.-face,2.)*.11;
    return color*(.92+.14*brush);
}
vec3 shot(vec2 p,float t){
    vec3 bg=vec3(.0015,.0012,.00115);
    float t1=smoothstep(2.5,3.22,t);
    float hot=1.22*pulse(t-2.89,9.)+.8*pulse(t-6.42,12.);
    vec2 sun=p-vec2(.54-.22*t,.085*cos(t));
    if(t<3.22){
        vec2 film=p*(.67+.41*t);
        bg+=rolls(film,t)*(1.-t1)*smoothstep(.1,1.,t);
        bg+=light(sun)*(.17+.2*sin(.92*t))*(1.-t1);
    }
    if(t>2.5){
        float arrive=smoothstep(3.15,7.65,t);
        float turn=1.-arrive;
        vec3 aim=vec3((-1.25+.39*(t-2.65))*turn,.146*turn*sin(t*2.),0.);
        vec3 offset=vec3(0.,0.,mix(.54,5.25,arrive)+.11*(t-7.5)*arrive);
        vec3 rd=normalize(vec3(p,-1.23));
        mat2 swivel=rot(-1.02*turn+.035*sin(t*.5)), lean=rot(.57*turn);
        rd.xy=rot(-.52*turn)*rd.xy;
        offset.yz=lean*offset.yz;rd.yz=lean*rd.yz;
        offset.xz=swivel*offset.xz;rd.xz=swivel*rd.xz;
        vec3 ro=aim+offset;
        float shimmer=textureLod(grain,p*vec2(.008,.53)+vec2(.0,t*.014),1.).r;
        vec3 set=vec3(.0011,.0011,.0012);
        set+=flame*.014*exp(-7.*length(p-vec2(-.21,-.02)));
        if(p.y<-.103 && t>5.4){
            vec3 rr=rd;rr.y*=-1.;
            rr.xy+=vec2(.004,.016)*(shimmer-.5);
            vec3 mirror=ro;mirror.y=-1.055-ro.y;
            set+=castType(mirror,rr,vec3(0),t)*.091*pulse(p.y+.121,15.)*smoothstep(5.4,7.3,t);
        }
        bg=mix(bg,castType(ro,rd,set,t),t1);
        vec2 lamp=p-vec2(-.54+.182*(t-5.),.113);
        bg+=light(lamp)*.11*smoothstep(5.,6.5,t)*(1.-smoothstep(7.8,9.45,t));
    }
    bg+=flame*hot*(.54*exp(-3.*length(p))+.05)+light(sun)*hot;
    bg+=dust(p,t)*(.36-.28*smoothstep(6.,9.7,t));
    return bg;
}
void main(){
    vec3 c=vec3(0);
    for(int i=0;i<samples;i++){
        float f=(float(i)+.5)/float(samples);
        vec2 jitter=vec2(f-.5,fract(f*.618*float(samples))-.5);
        vec2 p=((uv-.5)*res+jitter)/res.y;
        c+=shot(p,clockTime+(f-.5)*.012);
    }
    frag=vec4(c/float(samples),1.);
}
