#version 430
in vec2 uv;
uniform sampler2D layer0,layer1,layer2,layer3,layer4,layer5,layer6;
uniform float t;
out vec3 frag;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec2 p=uv-.5;
 vec2 off=p*dot(p,p)*.003;
 float g=fract(52.982*fract(dot(gl_FragCoord.xy+floor(t*48.)*5.55,vec2(.06711,.005837))));
 vec3 col=vec3(texture(layer0,uv+off).r,texture(layer0,uv).g,texture(layer0,uv-off).b);
 vec3 halation=.10*texture(layer1,uv).rgb+.095*texture(layer2,uv).rgb+.11*texture(layer3,uv).rgb+.12*texture(layer4,uv).rgb+.13*texture(layer5,uv).rgb+.13*texture(layer6,uv).rgb;
 col=col*.93+halation*mix(1.,.43,smoothstep(6.9,7.65,t));
 col*=1.-.85*dot(p,p);
 col=pow(aces(max(vec3(0),col)),vec3(.47));
 col=mix(col,vec3(dot(col,vec3(.24,.68,.08))),.052);
 col+=(g-.5)*.009;
 col*=smoothstep(0.,.46,t)*(1.-smoothstep(10.92,11.99,t));
 frag=col;
}
// Modified by 35mm contributors, 2026-12-17. See NOTICES.md.
