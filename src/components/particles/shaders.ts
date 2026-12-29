/**
 * Moves each particle from shape `a` to shape `b`, rotates it, and colours it.
 * Uniforms: t time, m morph progress, asp aspect ratio, px point size,
 * sc scale, al opacity, off position, rot rotation,
 * ha/hp strength and centre of the amber highlight (0 = off).
 */
export const VERTEX_SHADER =
  "attribute vec3 a,b;attribute vec4 s;uniform float t,m,asp,px,sc,al,ha;uniform vec2 rot,off;uniform vec3 hp;varying vec4 c;void main(){float k=clamp(m*1.7-s.x*.7,0.,1.);k=k*k*(3.-2.*k);vec3 p=mix(a,b,k);float sky=step(1.5,s.y);float e=sin(k*3.14159)*(1.-sky);p+=e*(vec3(s.y,s.z,s.w)-.5)*1.5;p+=.007*sin(t*1.4+s.yzw*50.);float w=pow(max(0.,sin(p.x*1.6+p.y*.9-t*1.5)),18.)*(1.-sky)*(1.-ha);vec3 q=p-hp;float hot=ha*(1.-sky)*exp(-dot(q,q)*9.);w=max(w,hot);float h=clamp(.5+p.y*.34+p.x*.16,0.,1.);float cy=cos(rot.x),sy=sin(rot.x),cx=cos(rot.y),sx=sin(rot.y);p=vec3(p.x*cy+p.z*sy,p.y,p.z*cy-p.x*sy);p=vec3(p.x,p.y*cx-p.z*sx,p.z*cx+p.y*sx);float z=4.4-p.z;float f=2.5/max(z,.6);gl_Position=vec4(p.x*f*sc/asp+off.x,p.y*f*sc+off.y,0.,1.);vec3 col=mix(vec3(.24,.27,1.),vec3(.34,.80,1.),h);col=mix(col,vec3(1.,.74,.28),clamp(w*1.1,0.,1.));float dep=clamp(1.25-(z-3.)*.33,.22,1.);c=vec4(col,(.72+.28*w)*dep*(1.-e*.35)*mix(al*(1.-ha*.35*(1.-hot)),.45,sky));gl_PointSize=px*f*(1.+s.z*.9+w*.8)*mix(1.,.9,sky);}";

/** Draws each point as a round dot: a soft glow when g is 1, a crisp core when 0. */
export const FRAGMENT_SHADER =
  "precision mediump float;varying vec4 c;uniform float g;void main(){float d=length(gl_PointCoord-.5)*2.;float a=g>.5?pow(max(0.,1.-d),2.5)*.10:smoothstep(1.,.25,d);gl_FragColor=vec4(c.rgb,c.a*a);}";
