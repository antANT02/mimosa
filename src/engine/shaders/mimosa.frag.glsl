#version 300 es
      precision highp float;
      precision highp sampler3D;
      in vec2 v_uv; out vec4 fragColor;
      uniform sampler2D u_img; uniform sampler3D u_lut; uniform int u_hasLut;
      uniform float u_int, u_t, u_cmp, u_spl;
      uniform float u_exp, u_con, u_hi, u_sh, u_tmp, u_tnt, u_sat, u_vib, u_mat;
      uniform vec3 u_lift, u_gamma, u_gain;
      uniform float u_gr, u_grS, u_hal, u_blm, u_vig, u_ca;

      float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float lum(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }

      vec3 grade(vec3 orig, vec2 uv){
        vec3 col = orig;
        if(u_ca>0.001){ vec2 d=(uv-0.5)*u_ca*0.011; col.r=texture(u_img,clamp(uv+d,0.0,1.0)).r; col.b=texture(u_img,clamp(uv-d,0.0,1.0)).b; }
        col *= pow(2.0, u_exp);
        col.r += u_tmp*0.085; col.b -= u_tmp*0.085;
        col.g -= u_tnt*0.055; col.r += u_tnt*0.035; col.b += u_tnt*0.035;
        float y = lum(col);
        col += (1.0 - smoothstep(0.0,0.55,y)) * u_sh * 0.22;
        col += smoothstep(0.45,1.0,y) * u_hi * 0.22;
        col = col + u_lift * (1.0 - clamp(col,0.0,1.0));
        col = pow(max(col, vec3(0.0)), max(vec3(0.25), 1.0 - u_gamma * 0.85));
        col = col * (1.0 + u_gain * 0.58);
        col = (col - 0.5) * u_con + 0.5;
        col = col * (1.0 - u_mat) + u_mat;
        float l2 = lum(col);
        float sm = max(col.r,max(col.g,col.b)) - min(col.r,min(col.g,col.b));
        col = mix(vec3(l2), col, max(0.0, u_sat + u_vib * (1.0 - clamp(sm,0.0,1.0))));
        if(u_hasLut==1){ col = texture(u_lut, clamp(col,0.0,1.0)).rgb; }
        if(u_blm>0.005 || u_hal>0.005){
          vec2 px = vec2(0.004,0.007);
          vec3 g = (texture(u_img,clamp(uv+vec2(px.x,0.0),0.0,1.0)).rgb + texture(u_img,clamp(uv-vec2(px.x,0.0),0.0,1.0)).rgb + texture(u_img,clamp(uv+vec2(0.0,px.y),0.0,1.0)).rgb + texture(u_img,clamp(uv-vec2(0.0,px.y),0.0,1.0)).rgb)*0.25;
          float glL = smoothstep(0.54,1.0,lum(g));
          col += g * glL * u_blm * 0.42;
          col += vec3(1.0,0.22,0.05) * glL * u_hal * 0.34;
        }
        if(u_gr>0.005){ col += (hash(floor(uv*max(1.0,u_grS*220.0))+fract(u_t*7.13))-0.5)*u_gr*0.14; }
        if(u_vig>0.005){ float d=distance(uv,vec2(0.5)); col*=mix(1.0, smoothstep(0.88-u_vig*0.4,0.22,d), u_vig*0.86); }
        return clamp(col,0.0,1.0);
      }
      void main(){
        vec3 orig = texture(u_img, v_uv).rgb;
        if(u_cmp>0.5 && v_uv.x<u_spl){ fragColor = vec4(orig,1.0); return; }
        fragColor = vec4(mix(orig, grade(orig,v_uv), u_int), 1.0);
      }
