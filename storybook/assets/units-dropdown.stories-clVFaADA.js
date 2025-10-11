import{u as C,s as Q,c as A,a as V}from"./app-FiL7HA_V.js";import{d as R,f,c as y,b as I,t as k,F as X,l as Y,o as d,k as Z,w,e as U,r as S,h as z,i as ee,a as i,j as te,u as _,m as ne}from"./iframe-DvQ13jC3.js";import{_ as D}from"./button-component-Db0R6aNp.js";import{D as M}from"./divider-component-DSrimXd7.js";import{I as oe}from"./icon-component-DQDtsJfY.js";import"./preload-helper-BljwieOY.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const se={class:"flex flex-col gap-100"},re={class:"capitalize text-preset-8 text-neutral-300"},ae={class:"flex flex-col gap-[4px]"},x=R({__name:"unit-dropdown-card",props:{unit:{},options:{},selected:{}},emits:["select"],setup(o,{emit:n}){const r=o,t=n,l={temperature:"Temperature",wind:"Wind speed",precipitation:"Precipitation"},u=f(()=>l[r.unit]),h=p=>{t("select",p)};return(p,E)=>(d(),y("div",se,[I("h3",re,k(u.value),1),I("div",ae,[(d(!0),y(X,null,Y(o.options,a=>(d(),Z(D,{key:a.value,variant:"dropdown","dropdown-variant":"item",selected:o.selected===a.value,"left-icon":o.selected===a.value?"check":void 0,onClick:L=>h(a.value)},{default:w(()=>[U(k(a.label),1)]),_:2},1032,["selected","left-icon","onClick"]))),128))])]))}});x.__docgenInfo={exportName:"default",displayName:"unit-dropdown-card",description:"",tags:{},props:[{name:"unit",required:!0,type:{name:"UnitSection"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"UnitOption"}]}},{name:"selected",required:!0,type:{name:"string"}}],events:[{name:"select",type:{names:["string"]}}],sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/composite/unit-dropdown-card.vue"]};const ie={key:0,class:"absolute w-[200px] z-3 top-18 py-050 px-100 flex flex-col gap-[4px] bg-neutral-800 border border-neutral-600 rounded-12"},b=R({__name:"units-dropdown",setup(o){const n=S(!1),r=S(null),t=C(),{unit:l,systemUnit:u}=Q(t),h={metric:{temp:"C",wind:"km/h",precip:"mm"},imperial:{temp:"F",wind:"mph",precip:"in"}},p={metric:"Metric",imperial:"Imperial",custom:"Custom"},E=f(()=>p[u.value]),a=f(()=>u.value==="metric"?"imperial":"metric"),L=f(()=>`Switch to ${p[a.value]}`),H=()=>{n.value=!n.value},N=()=>{n.value=!1},O=s=>{if(!n.value)return;const e=s.target;e instanceof Node&&r.value&&!r.value.contains(e)&&N()},F=s=>{s.key!=="Escape"||!n.value||(s.preventDefault(),N())};z(()=>{document.addEventListener("pointerdown",O),document.addEventListener("keydown",F)}),ee(()=>{document.removeEventListener("pointerdown",O),document.removeEventListener("keydown",F)});const K=s=>{const e=h[s];t.setUnits("temp",e.temp),t.setUnits("wind",e.wind),t.setUnits("precip",e.precip)},W=[{label:"Celsius (°C)",value:"C"},{label:"Fahrenheit (°F)",value:"F"}],G=[{label:"km/h",value:"km/h"},{label:"mph",value:"mph"}],J=[{label:"Millimeters (mm)",value:"mm"},{label:"Inches (in)",value:"in"}],g=(s,e)=>{s==="temperature"?t.setUnits("temp",e):s==="wind"?t.setUnits("wind",e):t.setUnits("precip",e)};return(s,e)=>(d(),y("div",{ref_key:"dropdownRef",ref:r,class:"relative flex flex-col items-end"},[i(D,{leftIcon:"caret",expanded:n.value,onClick:H},{"icon-left":w(()=>[i(oe,{variant:"display",type:"units",alt:"Unit icon"})]),default:w(()=>[U(" Units ("+k(E.value)+") ",1)]),_:1},8,["expanded"]),n.value?(d(),y("div",ie,[i(D,{variant:"dropdown","dropdown-variant":"item",onClick:e[0]||(e[0]=c=>K(a.value))},{default:w(()=>[U(k(L.value),1)]),_:1}),i(x,{unit:"temperature",options:W,selected:_(l).temp,onSelect:e[1]||(e[1]=c=>g("temperature",c))},null,8,["selected"]),i(M),i(x,{unit:"wind",options:G,selected:_(l).wind,onSelect:e[2]||(e[2]=c=>g("wind",c))},null,8,["selected"]),i(M),i(x,{unit:"precipitation",options:J,selected:_(l).precip,onSelect:e[3]||(e[3]=c=>g("precipitation",c))},null,8,["selected"])])):te("",!0)],512))}});b.__docgenInfo={exportName:"default",displayName:"units-dropdown",description:"",tags:{},sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/composite/units-dropdown.vue"]};const we={title:"Composite/UnitsDropdown",component:b,tags:["autodocs"],parameters:{layout:"centered"}},ce=()=>({components:{UnitsDropdown:b},setup(){const o=A();return V(o),C(),{}},template:`
    <div class="flex justify-end w-full max-w-[320px]">
      <UnitsDropdown />
    </div>
  `}),m={render:ce},v={render:()=>({components:{UnitsDropdown:b},setup(){const o=S(null),n=A();return V(n),C(),z(()=>{ne(()=>{var t;const r=(t=o.value)==null?void 0:t.querySelector("button");r==null||r.dispatchEvent(new MouseEvent("click",{bubbles:!0}))})}),{container:o}},template:`
      <div ref="container" class="flex justify-end w-full max-w-[320px]">
        <UnitsDropdown />
      </div>
    `})};var T,j,B;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: renderDefault
}`,...(B=(j=m.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};var P,$,q;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => ({
    components: {
      UnitsDropdown
    },
    setup() {
      const container = ref<HTMLElement | null>(null);
      const pinia = createPinia();
      setActivePinia(pinia);
      useAppStore();
      onMounted(() => {
        void nextTick(() => {
          const button = container.value?.querySelector('button');
          button?.dispatchEvent(new MouseEvent('click', {
            bubbles: true
          }));
        });
      });
      return {
        container
      };
    },
    template: \`
      <div ref="container" class="flex justify-end w-full max-w-[320px]">
        <UnitsDropdown />
      </div>
    \`
  })
}`,...(q=($=v.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};const xe=["Default","Open"];export{m as Default,v as Open,xe as __namedExportsOrder,we as default};
