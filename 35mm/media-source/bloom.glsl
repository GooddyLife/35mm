#version 430
in vec2 uv;
uniform sampler2D src;
out vec4 frag;
void main(){
 vec2 p=1./vec2(textureSize(src,0));
 vec3 b=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    b+=texture(src,uv+vec2(i,j)*p*1.5).rgb*((i==0?2.:1.)*(j==0?2.:1.)/16.);
 }
 frag=vec4(b,1);
}
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
