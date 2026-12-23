import{a as N}from"./chunk-ZRY45MKN.js";import"./chunk-XPVNUKTS.js";import"./chunk-NWZ6C47M.js";import"./chunk-Z6D47EXR.js";import"./chunk-ZLAYEM7F.js";import"./chunk-6UW75IXT.js";function U(a){let{id:e,columns:r,rows:l,size:t,pad:o,frames:n,loop:s,interpolate:c,atlas:d}=a,i=Math.max(1e-6,Number(a.duration)).toFixed(8),u=`// SPDX-License-Identifier: Apache-2.0
Shader "Eteru-ThreeJS-VFX/Flipbook ${e}"
{
    Properties
    {
        [MainTexture] [NoScaleOffset] _Atlas ("Atlas", 2D) = "black" {}
        _AgeSeconds ("Age in seconds", Float) = 0.0
        _DurationSeconds ("Duration in seconds", Float) = ${i}
        [ToggleUI] _Loop ("Loop", Float) = ${s?"1":"0"}
        [ToggleUI] _Interpolate ("Interpolate frames", Float) = ${c?"1":"0"}
        [HDR] _Tint ("Tint", Color) = (1,1,1,1)
    }
    SubShader
    {
        Tags { "Queue"="Transparent" "RenderType"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Name "EteruVfxUnlit"
            Tags { "LightMode"="SRPDefaultUnlit" }
            Blend SrcAlpha OneMinusSrcAlpha, One OneMinusSrcAlpha
            ZWrite Off
            Cull Off

            HLSLPROGRAM
            #pragma target 3.5
            #pragma vertex DrawQuad
            #pragma fragment Playback
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            TEXTURE2D(_Atlas);
            SAMPLER(sampler_Atlas);
            CBUFFER_START(UnityPerMaterial)
                float4 _Tint;
                float _AgeSeconds;
                float _DurationSeconds;
                float _Loop;
                float _Interpolate;
            CBUFFER_END

            struct Surface {
                float4 clipPos : SV_POSITION;
                float2 uv : TEXCOORD0;
            };

            Surface DrawQuad(float3 local : POSITION, float2 coords : TEXCOORD0)
            {
                Surface output;
                output.clipPos = TransformObjectToHClip(local);
                output.uv = coords;
                return output;
            }

            float4 ReadTile(uint tile, float2 coords)
            {
                uint row = tile / ${r}u;
                uint column = tile % ${r}u;
                float2 origin = float2(column, ${l-1}u - row) * ${t}.0;
                float2 pixel = origin + ${o}.5 + saturate(coords) * ${t-2*o-1}.0;
                float2 uv = pixel / float2(${t*r}.0, ${t*l}.0);
                return SAMPLE_TEXTURE2D_LOD(_Atlas, sampler_Atlas, uv, 0.0);
            }

            float4 Playback(Surface input) : SV_Target
            {
                float t = max(0.0, _AgeSeconds) / max(0.000001, _DurationSeconds);
                bool repeatTake = _Loop > 0.5;
                float cursor = repeatTake ? frac(t) * ${n}.0 : saturate(t) * ${n-1}.0;
                uint i = min((uint)floor(cursor), ${n-1}u);
                float4 a = ReadTile(i, input.uv);
                if (_Interpolate < 0.5) return a * _Tint;
                uint j = repeatTake ? (i + 1u) % ${n}u : min(i + 1u, ${n-1}u);
                float4 b = ReadTile(j, input.uv);
                float w = frac(cursor);
                float opacity = lerp(a.a, b.a, w);
                float3 energy = lerp(a.rgb * a.a, b.rgb * b.a, w);
                return float4(energy / max(0.000001, opacity), opacity) * _Tint;
            }
            ENDHLSL
        }
    }
}
`,f=`// SPDX-License-Identifier: Apache-2.0
using UnityEngine;

[DisallowMultipleComponent]
public sealed class EteruVfxPlayer : MonoBehaviour
{
    [SerializeField] Renderer target;
    [SerializeField] bool playing = true;
    [SerializeField, Min(0f)] float speed = 1f;

    static readonly int Age = Shader.PropertyToID("_AgeSeconds");
    static readonly int Duration = Shader.PropertyToID("_DurationSeconds");
    static readonly int Loop = Shader.PropertyToID("_Loop");
    MaterialPropertyBlock block;
    float age;

    void Awake()
    {
        if (!target) target = GetComponent<Renderer>();
        block = new MaterialPropertyBlock();
    }

    public void Seek(float seconds)
    {
        if (!target || !target.sharedMaterial) return;
        var mat = target.sharedMaterial;
        float span = Mathf.Max(0.000001f, mat.GetFloat(Duration));
        age = Mathf.Max(0f, seconds);
        age = mat.GetFloat(Loop) > 0.5f ? Mathf.Repeat(age, span) : Mathf.Min(age, span);
        target.GetPropertyBlock(block);
        block.SetFloat(Age, age);
        target.SetPropertyBlock(block);
    }

    public void Restart()
    {
        Seek(0f);
        playing = true;
    }

    void OnEnable() => Seek(0f);

    void Update()
    {
        if (playing) Seek(age + Time.deltaTime * speed);
    }
}
`,p=`# Eteru-ThreeJS-VFX #${e} · Unity URP

1. Copy effect.shader, EteruVfxPlayer.cs and the root-level ${d} into Assets.
   Only one copy of EteruVfxPlayer.cs is needed across all exports.
2. Use a Default 2D texture with sRGB enabled and alpha from input. Keep the
   original ${r*t} × ${l*t} resolution, NPOT scaling off, Wrap Mode Clamp,
   Filter Mode Bilinear, no mipmaps and no compression. Use Linear color space.
3. Create a material with Eteru-ThreeJS-VFX/Flipbook ${e} and put the PNG in Atlas.
4. Assign the material to a Quad with standard UV0. Attach EteruVfxPlayer and
   enter Play Mode. Position the plane in front of the camera.

The player writes per-renderer age with a MaterialPropertyBlock. Clear Playing
to drive Seek(seconds) manually. Restart() begins a new take. Alternatively,
animate _AgeSeconds with a custom script and leave the player component off.

The transparent unlit pass uses straight alpha and blends adjacent frames in
premultiplied space. The ${n} tiles run for ${i} s. Loop wraps at the
seam. A one-shot holds the last tile. The shader handles the top-first order
of the PNG internally, so leave both the file and mesh UVs unflipped.
`;return[{name:"Unity/effect.shader",data:u},{name:"Unity/EteruVfxPlayer.cs",data:f},{name:"Unity/README.md",data:p}]}function D(a){let{id:e,columns:r,rows:l,size:t,pad:o,frames:n,loop:s,interpolate:c,atlas:d}=a,i=Math.max(1e-6,Number(a.duration)).toFixed(8),u=`// SPDX-License-Identifier: Apache-2.0
// Eteru-ThreeJS-VFX #${e} · UE5 Custom expression, CMOT Float 4
// Inputs: Sheet (Texture Object), Coords (float2), AgeSeconds (float).
const float frameCount = ${n}.0;
const float durationSeconds = ${i};
const float columns = ${r}.0;
const float2 sheetSize = float2(${r*t}.0, ${l*t}.0);
const bool repeatTake = ${!!s};
const bool blendFrames = ${!!c};
float elapsed = max(AgeSeconds, 0.0) / durationSeconds;
float cursor = repeatTake ? frac(elapsed) * frameCount : saturate(elapsed) * (frameCount - 1.0);
float i = min(floor(cursor), frameCount - 1.0);
float j = repeatTake ? fmod(i + 1.0, frameCount) : min(i + 1.0, frameCount - 1.0);
float2 cellA = float2(fmod(i, columns), floor(i / columns));
float2 cellB = float2(fmod(j, columns), floor(j / columns));
// The first row is at V = 0. Both sides of the tile end at texel centers.
float2 localPixels = ${o}.5 + saturate(Coords) * ${t-2*o-1}.0;
float2 uvA = (cellA * ${t}.0 + localPixels) / sheetSize;
float4 a = Texture2DSampleLevel(Sheet, SheetSampler, uvA, 0.0);
if (!blendFrames) return a;
float2 uvB = (cellB * ${t}.0 + localPixels) / sheetSize;
float4 b = Texture2DSampleLevel(Sheet, SheetSampler, uvB, 0.0);
float w = frac(cursor);
float opacity = lerp(a.a, b.a, w);
float3 energy = lerp(a.rgb * a.a, b.rgb * b.a, w);
return float4(energy / max(0.000001, opacity), opacity);
`,f=`# Eteru-ThreeJS-VFX #${e} · Unreal Engine 5

Import the root-level ${d} into your project as a color texture with sRGB
and alpha enabled. Use NoMipmaps, Bilinear filtering, Clamp on X and Y, and
preserve the ${r*t} × ${l*t} resolution. Choose a compression setting
that preserves all four channels. The material displays a baked view on a quad.

## Material graph

1. Create a Surface material. Choose Translucent blending, Unlit shading and
   Two Sided. Add a Custom expression and choose CMOT Float 4 for Output Type.
2. Add the three case-sensitive inputs below. Paste the contents of effect.hlsl
   into Code, including the final return statement.
3. Route the RGB channels through a Component Mask to Emissive Color. Route
   the A channel through a second Component Mask to Opacity. Leave RGB straight.
4. Assign a material instance to a plane with non-tiled UV0 and face it toward
   your camera. The first frame occupies the top-left tile of the PNG.

| Input | Connection |
| --- | --- |
| Sheet | Texture Object Parameter using the PNG. The name creates SheetSampler. |
| Coords | TextureCoordinate, index 0, U and V tiling both set to 1 |
| AgeSeconds | Scalar Parameter called AgeSeconds, starting at zero |

## Playback

Create a dynamic material instance, retain its reference and set the AgeSeconds
scalar to the seconds since this effect spawned. Reset to zero on replay. A
Sequencer scalar track can provide the same timing. A looping preview can use
the Time node directly. For a one-shot, use the per-instance clock so spawning
late in the scene does not skip the sequence.

One take contains ${n} frames over ${i} s. The repeatTake and
blendFrames constants reflect the exported settings. Looping interpolates over
the last-to-first seam. A one-shot stops on the last tile. Frame interpolation
preserves the alpha-weighted energy of translucent highlights.
`;return[{name:"Unreal/effect.hlsl",data:u},{name:"Unreal/README.md",data:f}]}function O(a){let{id:e,columns:r,rows:l,size:t,pad:o,frames:n,loop:s,interpolate:c,atlas:d}=a,i=Math.max(1e-6,Number(a.duration)).toFixed(8),u=`// SPDX-License-Identifier: Apache-2.0
// Eteru-ThreeJS-VFX #${e} · Godot 4.x
shader_type spatial;
render_mode unshaded, cull_disabled, blend_mix, depth_draw_never, shadows_disabled;

uniform sampler2D atlas : source_color, filter_linear, repeat_disable;
uniform float age_seconds = 0.0;
uniform float duration_seconds = ${i};
uniform bool looping = ${!!s};
uniform bool interpolate_frames = ${!!c};

const int FRAME_COUNT = ${n};
const int COLUMNS = ${r};

vec4 sample_tile(int index, vec2 coords) {
    vec2 cell = vec2(float(index % COLUMNS), float(index / COLUMNS));
    vec2 local = clamp(coords, vec2(0.0), vec2(1.0));
    vec2 px = cell * ${t}.0 + vec2(${o}.5) + local * ${t-2*o-1}.0;
    return textureLod(atlas, px / vec2(${r*t}.0, ${l*t}.0), 0.0);
}

void fragment() {
    float elapsed = max(age_seconds, 0.0) / max(0.000001, duration_seconds);
    int last = FRAME_COUNT - 1;
    float cursor = looping ? fract(elapsed) * float(FRAME_COUNT) : min(elapsed, 1.0) * float(last);
    int i = min(int(floor(cursor)), last);
    vec4 result = sample_tile(i, UV);
    if (interpolate_frames) {
        int j = looping ? (i + 1) % FRAME_COUNT : min(i + 1, last);
        vec4 next = sample_tile(j, UV);
        float w = fract(cursor);
        float opacity = mix(result.a, next.a, w);
        vec3 energy = mix(result.rgb * result.a, next.rgb * next.a, w);
        result = vec4(energy / max(0.000001, opacity), opacity);
    }
    ALBEDO = result.rgb;
    ALPHA = result.a;
}
`,f=`# SPDX-License-Identifier: Apache-2.0
# Attach this to a MeshInstance3D with a QuadMesh and a ShaderMaterial.
extends MeshInstance3D

@export var speed := 1.0
@export var playing := true
var age := 0.0
var effect: ShaderMaterial

func _ready() -> void:
    var source := get_active_material(0) as ShaderMaterial
    if source == null:
        push_error("Assign the Eteru-ThreeJS-VFX ShaderMaterial to this QuadMesh first.")
        set_process(false)
        return
    effect = source.duplicate() as ShaderMaterial
    material_override = effect
    seek(age)

func seek(seconds: float) -> void:
    age = maxf(0.0, seconds)
    if effect != null:
        var span := maxf(0.000001, float(effect.get_shader_parameter("duration_seconds")))
        if effect.get_shader_parameter("looping"):
            age = fposmod(age, span)
        else:
            age = minf(age, span)
        effect.set_shader_parameter("age_seconds", age)

func restart() -> void:
    seek(0.0)
    playing = true

func _process(delta: float) -> void:
    if playing:
        seek(age + delta * speed)
`,p=`# Eteru-ThreeJS-VFX #${e} · Godot 4.x

1. Place effect.gdshader, play.gd and the root-level ${d} in your Godot project.
2. Use a MeshInstance3D with a QuadMesh. Set Material Override to a new ShaderMaterial.
3. Assign effect.gdshader to the material and ${d} to its Atlas parameter.
4. Attach play.gd to the MeshInstance3D. Put a Camera3D in front of the quad and run the scene.

The script duplicates the material so each instance owns its clock. Set playing
to false for pause, call seek(seconds) for a timeline, and restart() for replay.
You can also animate the age_seconds uniform directly without the script.
A take lasts ${i} s. Looping wraps the last tile into the first. A one-shot
holds the last tile. Interpolate Frames blends temporal samples in premultiplied
space and restores straight color before the blend_mix stage.

The plane shows a baked view of the effect. Use the original texture resolution
(${r*t} × ${l*t} px), lossless import, sRGB color, straight alpha and no mipmaps.
Keep the ${o} px per-edge gutter. All ${n} frames are read left-to-right, top-to-bottom.
You can turn off shadow casting on the MeshInstance3D for a floating light effect.
`;return[{name:"Godot/effect.gdshader",data:u},{name:"Godot/play.gd",data:f},{name:"Godot/README.md",data:p}]}function I(a,e=!1){let{id:r,columns:l,rows:t,frames:o,atlas:n}=a,s=e?"0.18":"0.20",c=e?"WGSL":"WESL",d=e?"effect.wgsl":"effect.wesl",i=e?"#import bevy_pbr::forward_io::VertexOutput":"import bevy_pbr::render::forward_io::VertexOutput;",u=e?"#{MATERIAL_BIND_GROUP}":"constants::MATERIAL_BIND_GROUP",f=Number(Math.max(1e-6,a.duration).toPrecision(7)),p=Number.isInteger(f)?f+".0":String(f),m=a.contact,y=B(a,{version:s,imports:i,group:u,pin:m}),g=V(a,{version:s,file:d,duration:p}),x=G({id:r,columns:l,rows:t,frames:o,atlas:n,version:s,language:c,file:d,duration:p});return[{name:"Bevy/"+d,data:y},{name:"Bevy/main.rs",data:g},{name:"Bevy/README.md",data:x}]}function B({id:a,columns:e,rows:r,size:l,pad:t,frames:o},{version:n,imports:s,group:c,pin:d}){let i=d?`var cursor = select(edge, cycle, looping);
    // The impact tile was sampled at the exact contact, in source seconds.
    let impact = ${d.cursor.toFixed(7)};
    let tile = ${d.index}.0;
    if cursor > tile - 1.0 && cursor < tile + 1.0 {
        if cursor <= impact {
            cursor = tile - (impact - cursor) / (impact - tile + 1.0);
        } else {
            cursor = tile + (cursor - impact) / (tile + 1.0 - impact);
        }
    }`:"let cursor = select(edge, cycle, looping);";return`// SPDX-License-Identifier: Apache-2.0
// Eteru-ThreeJS-VFX #${a}, Bevy ${n} forward material
${s}

// age seconds, seconds per take, repeat, interpolate
@group(${c}) @binding(0) var<uniform> playback: vec4<f32>;
@group(${c}) @binding(1) var sheet: texture_2d<f32>;
@group(${c}) @binding(2) var linear_clamp: sampler;

const FRAME_COUNT: u32 = ${o}u;
const COLUMNS: u32 = ${e}u;

fn sample_tile(i: u32, coords: vec2<f32>) -> vec4<f32> {
    let tile = vec2<f32>(vec2<u32>(i % COLUMNS, i / COLUMNS));
    // At 1:1 scale rasterized UVs already target the texel centers.
    // Clamp only the half-texel edges so resizing cannot bleed across tiles.
    let side = ${l-2*t}.0;
    let local = clamp(coords * side, vec2<f32>(0.5), vec2<f32>(side - 0.5));
    let px = tile * ${l}.0 + vec2<f32>(${t}.0) + local;
    let uv = px / vec2<f32>(${e*l}.0, ${r*l}.0);
    return textureSampleLevel(sheet, linear_clamp, uv, 0.0);
}

@fragment
fn fragment(mesh: VertexOutput) -> @location(0) vec4<f32> {
    let elapsed = max(playback.x, 0.0) / max(playback.y, 0.000001);
    let looping = playback.z > 0.5;
    let last = FRAME_COUNT - 1u;
    let edge = min(1.0, elapsed) * f32(last);
    let cycle = fract(elapsed) * f32(FRAME_COUNT);
    ${i}
    let i = min(u32(floor(cursor)), last);
    let a = sample_tile(i, mesh.uv);
    if playback.w < 0.5 { return a; }
    let j = select(min(i + 1u, last), (i + 1u) % FRAME_COUNT, looping);
    let b = sample_tile(j, mesh.uv);
    let w = fract(cursor);
    let opacity = mix(a.a, b.a, w);
    let energy = mix(a.rgb * a.a, b.rgb * b.a, w);
    // AlphaMode::Blend expects straight color after temporal interpolation.
    return vec4<f32>(energy / max(0.000001, opacity), opacity);
}
`}function V({id:a,loop:e,interpolate:r,atlas:l},{version:t,file:o,duration:n}){return`// SPDX-License-Identifier: Apache-2.0
// Eteru-ThreeJS-VFX #${a} · copy this example to src/main.rs in a Bevy ${t} app.
use bevy::{
    prelude::*,
    reflect::TypePath,
    render::{RenderPlugin, render_resource::AsBindGroup},
    shader::ShaderRef,
};

#[derive(Asset, AsBindGroup, TypePath, Debug, Clone)]
struct Flipbook {
    #[uniform(0)]
    playback: Vec4,
    #[texture(1)]
    #[sampler(2)]
    atlas: Handle<Image>,
}

impl Material for Flipbook {
    fn fragment_shader() -> ShaderRef {
        "${o}".into()
    }
    fn alpha_mode(&self) -> AlphaMode {
        AlphaMode::Blend
    }
}

fn main() {
    App::new()
        // Compile the preview pipeline before playing short one-shots.
        .add_plugins(DefaultPlugins.set(RenderPlugin {
            synchronous_pipeline_compilation: true,
            ..default()
        }))
        .add_plugins(MaterialPlugin::<Flipbook>::default())
        .add_systems(Startup, setup)
        .add_systems(Update, play)
        .run();
}

fn setup(
    mut commands: Commands,
    assets: Res<AssetServer>,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<Flipbook>>,
) {
    let effect = materials.add(Flipbook {
        playback: Vec4::new(0.0, ${n}, ${e?"1.0":"0.0"}, ${r?"1.0":"0.0"}),
        atlas: assets.load(${JSON.stringify(l)}),
    });
    commands.spawn((
        Mesh3d(meshes.add(Rectangle::new(2.0, 2.0))),
        MeshMaterial3d(effect),
        Transform::default(),
    ));
    commands.spawn((Camera3d::default(), Transform::from_xyz(0.0, 0.0, 3.0)));
}

fn play(
    time: Res<Time>,
    images: Res<Assets<Image>>,
    keys: Res<ButtonInput<KeyCode>>,
    mut materials: ResMut<Assets<Flipbook>>,
) {
    for (_, effect) in materials.iter_mut() {
        if images.get(&effect.atlas).is_none() {
            continue;
        }
        let p = &mut effect.playback;
        let age = p.x + time.delta_secs();
        p.x = if keys.just_pressed(KeyCode::Space) {
            0.0
        } else if p.z > 0.5 {
            age.rem_euclid(p.y)
        } else {
            age.min(p.y)
        };
    }
}
`}function G({id:a,columns:e,rows:r,frames:l,atlas:t,version:o,language:n,file:s,duration:c}){return`# Eteru-ThreeJS-VFX #${a} · Bevy ${o}

The example uses a textured plane with the forward Material pipeline and ${n}.
Its camera and the lighting of the effect were baked during export.

1. Run \`cargo new eteru_vfx_demo\`, then \`cd eteru_vfx_demo\`.
2. Run \`cargo add bevy@${o}\` with default features.
3. Copy \`Bevy/main.rs\` from the ZIP to \`src/main.rs\`. Create an \`assets\` directory.
4. Copy \`Bevy/${s}\` to \`assets/${s}\` and the root-level \`${t}\` to \`assets/${t}\`.
5. Run \`cargo run\` and press Space to restart. The timer waits for the PNG to load.

The standalone preview compiles pipelines synchronously to keep the first
frames visible. In a game you can warm up the material during loading instead.

## Timing

The texture holds ${l} frames in ${e} columns and ${r} rows. Tiles begin
at the top left. One take lasts ${c} s. For independent timing, allocate a
separate material for each playback clock. To drive it from a game timeline, omit
the play system and set playback.x to the current age in seconds.

- x is elapsed time, y is the take duration.
- z enables wrapping when greater than 0.5.
- w enables premultiplied temporal interpolation at 0.5 or greater.

Use a mesh with UV0 covering the unit square. Keep the sRGB image and straight
alpha at import. Use linear filtering and leave the padding in place. The shader
reads mip level zero to avoid color bleeding between tiles. For a sprite that
faces a moving camera, rotate the plane to match that camera in your game.
`}var L=(a,e,r)=>((a>>3)+1)*1089+((e>>3)+1)*33+(r>>3)+1;function X(a){for(let e=1;e<33;e++)for(let r=1;r<33;r++){let l=1089*e+33*r,t=0;for(let o=l+1;o<l+33;o++)t+=a[o],a[o]=t+a[o-33]+a[o-1089]-a[o-1089-33]}}function M(a,e,r){let l=e[0]*1089+e[1]*33,t=e[0]*1089+r[1]*33,o=r[0]*1089+e[1]*33,n=r[0]*1089+r[1]*33,s=e[2],c=r[2];return a[n+c]-a[n+s]-a[o+c]+a[o+s]-a[t+c]+a[t+s]+a[l+c]-a[l+s]}var z=(a,e,r)=>2*a*a+3*e*e+r*r;function R([a,e,r,l],t,o){let n=M(a,t,o),s=M(e,t,o),c=M(r,t,o),d=M(l,t,o),i=0,u=0,f=0;for(let p=0;p<3;p++){let m=o[p];for(let y=t[p]+1;y<m;y++){o[p]=y;let g=M(a,t,o);if(!g||g===n)continue;let x=M(e,t,o),h=M(r,t,o),v=M(l,t,o),S=z(x*n-s*g,h*n-c*g,v*n-d*g)/(g*(n-g)*n);S>i&&(i=S,u=p,f=y)}o[p]=m}return{lo:t,hi:o,gain:i,axis:u,cut:f,r:Math.round(s/n),g:Math.round(c/n),b:Math.round(d/n)}}function j(a,e,r,l){let{fields:t}=a,[o,n,s,c]=t;for(let i of t)i.fill(0);for(let i=0;i<e.length;i+=4){if(l&&e[i+3]<128)continue;let u=e[i],f=e[i+1],p=e[i+2],m=L(u,f,p);o[m]++,n[m]+=u,s[m]+=f,c[m]+=p}for(let i of t)X(i);let d=[R(t,[0,0,0],[32,32,32])];for(;d.length<256-l;){let i=0;for(let h=1;h<d.length;h++)d[h].gain>d[i].gain&&(i=h);let{lo:u,hi:f,axis:p,cut:m,gain:y}=d[i];if(y===0)break;let g=f.slice(),x=u.slice();g[p]=x[p]=m,d[i]=R(t,u,g),d.push(R(t,x,f))}for(let i=0;i<d.length;i++){let u=d[i],f=(l+i)*3;r[f]=u.r,r[f+1]=u.g,r[f+2]=u.b}return d.length+l}function J(a,e,r,l){let t=a.costs??=new Float32Array(24576);for(let o=0;o<32;o++){let n=o*8+3.5;for(let s=r;s<l;s++){let c=o*256+s,d=s*3;t[c]=2*(n-e[d])**2,t[c+8192]=3*(n-e[d+1])**2,t[c+16384]=(n-e[d+2])**2}}return t}function Q(a,e,r,l,t,o){let n=(l>>3)*256,s=(t>>3)*256+8192,c=(o>>3)*256+16384,d=1/0,i=e;for(let u=e;u<r;u++){let f=a[n+u]+a[s+u]+a[c+u];f<d&&(i=u,d=f)}return i}function q(a,e,r,l,t){let{indices:o,cache:n,errors:s,width:c,height:d}=a,i=J(a,r,l,t);n.fill(-1),s.fill(0);let u=(c+2)*3;for(let f=0;f<d;f++){let p=f&1?-1:1,m=p*3,y=f&1?c-1:0,g=(f&1)*u,x=u-g;s.fill(0,x,x+u);let h=0,v=0,S=0;for(let _=y;_>=0&&_<c;_+=p){let $=f*c+_,A=$*4,T=(_+1)*3;if(l&&e[A+3]<128){o[$]=0,h=v=S=0;continue}let k=Math.max(0,Math.min(255,Math.round(e[A]+s[g+T]+h))),E=Math.max(0,Math.min(255,Math.round(e[A+1]+s[g+T+1]+v))),P=Math.max(0,Math.min(255,Math.round(e[A+2]+s[g+T+2]+S))),C=L(k,E,P),w=n[C];w<0&&(n[C]=w=Q(i,l,t,k,E,P)),o[$]=w;let F=3*w;h=Math.min(24,Math.max(-24,k-r[F]))*.053,v=Math.min(24,Math.max(-24,E-r[F+1]))*.053,S=Math.min(24,Math.max(-24,P-r[F+2]))*.053;let b=x+T;s[b-m]+=3*h,s[b-m+1]+=3*v,s[b-m+2]+=3*S,s[b]+=5*h,s[b+1]+=5*v,s[b+2]+=5*S,s[b+m]+=h,s[b+m+1]+=v,s[b+m+2]+=S,h*=7,v*=7,S*=7}}}function H(a,e,r,l){let t=new Map,o=l;for(let n=0;n<e.length;n+=4){if(l&&e[n+3]<128){a.indices[n>>2]=0;continue}let s=e[n]<<16|e[n+1]<<8|e[n+2],c=t.get(s);if(c===void 0){if(o===256)return o=j(a,e,r,l),q(a,e,r,l,o),o;c=o++,t.set(s,c),r[3*c]=e[n],r[3*c+1]=e[n+1],r[3*c+2]=e[n+2]}a.indices[n>>2]=c}return o}function K(a,e,r){let l=1<<r,t=l+1,o=new Uint8Array(2*a.length+32);o[0]=r;let n=1,s=2,c=0,d=0,i=t+1,u=r+1;function f(y){o[s++]=y,s-n===256&&(o[n]=255,n=s++)}function p(y){for(d|=y<<c,c+=u;c>=8;)f(d&255),d>>>=8,c-=8}e.fill(0),p(l);let m=a[0];for(let y=1;y<a.length;y++){let g=a[y],x=m<<8|g,h=Math.imul(x,2654435761)>>>19;for(;e[h]&&e[h]>>>12!==x;)h=h+1&8191;if(e[h]){m=e[h]&4095;continue}p(m),i===1<<u&&u<12&&u++,i<4096?e[h]=x<<12|i++:(p(l),e.fill(0),i=t+1,u=r+1),m=g}return p(m),i===1<<u&&u<12&&u++,p(t),c&&f(d),o[n]=s-n-1,o[n]&&(o[s++]=0),o.slice(0,s)}function W(a,e,{loop:r=!0,transparent:l=!1}={}){if(![a,e].every(p=>Number.isInteger(p)&&p>=1&&p<=65535))throw new RangeError("GIF dimensions must be integers between 1 and 65535");let t=a*e,o=l?1:0,n=[71,73,70,56,57,97,a,a>>8,e,e>>8,240,0,0,0,0,0,255,255,255],s=new TextEncoder().encode("Eteru-ThreeJS-VFX by SunneV");n.push(33,254,s.length,...s,0),r&&n.push(33,255,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);let c=[Uint8Array.from(n)],d,i;function u(p,m){if(i)throw new Error("GIF already finished");if(!ArrayBuffer.isView(p)||p.BYTES_PER_ELEMENT!==1||p.length!==4*t)throw new RangeError("Expected width × height × 4 bytes of RGBA data");if(!Number.isFinite(m))throw new RangeError("GIF delay must be finite");let y=Math.max(1,Math.min(65535,Math.round(m)));d??={width:a,height:e,indices:new Uint8Array(t),dict:new Uint32Array(8192),cache:new Int16Array(35937),errors:new Float32Array(6*(a+2)),fields:Array.from({length:4},()=>new Float64Array(35937))};let g=new Uint8Array(3*256),x=H(d,p,g,o),h=Math.max(1,Math.ceil(Math.log2(x))),v=Uint8Array.from([33,249,4,l?9:4,y,y>>8,0,0,44,0,0,0,0,a,a>>8,e,e>>8,128|h-1]);c.push(v,g.subarray(0,3<<h),K(d.indices,d.dict,Math.max(2,h)))}function f(){if(i)return i;if(!d)throw new Error("GIF needs at least one frame");return c.push(Uint8Array.of(59)),i=new Blob(c,{type:"image/gif"}),d=null,c.length=0,i}return{add:u,finish:f}}var le={unity:U,unreal:D,bevy:I,godot:O};export{N as atelierBevyFiles,W as createGif,le as ports};
