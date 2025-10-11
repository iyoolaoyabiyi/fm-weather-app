import{d as ye,s as P,c as Q,a as X}from"./app-DsUB3WFl.js";import{d as me,r as y,f as w,g as we,h as Z,i as he,c as E,a as De,j as K,w as I,k as B,o as h,e as xe,t as O,F as Me,l as ke,u as H,b as T,m as ee}from"./iframe-ByKTMRWz.js";import{u as $,d as M}from"./weather-CirJ7jsq.js";import{_ as V}from"./button-component-oLe--Ned.js";import{_ as _e}from"./dropdown-component-DJQC4iLZ.js";import"./preload-helper-DPumFXZK.js";import"./location.service-D2bCNaVB.js";import"./_commonjsHelpers-CqkleIqs.js";import"./icon-component-BSMaMP5P.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const L=ye("hourly",{state:()=>({selectedDay:null}),actions:{selectDay(i){this.selectedDay=i},clearSelection(){this.selectedDay=null}}}),be={key:0,class:"absolute z-3 top-12 w-[220px] py-050 px-100"},Ce={class:"flex w-full justify-between items-center"},Se={class:"text-preset-9 text-neutral-300"},Y="hourly-forecast-trigger",F="hourly-forecast-listbox",b=me({__name:"hourly-forecast-dropdown",setup(i){const f=`${F}-option`,u=y(null),p=y(null),n=y([]),r=y(!1),D=y(-1),te=$(),x=L(),{daily:oe}=P(te),{selectedDay:d}=P(x),s=w(()=>{const e=oe.value;if(!e.length){const t=M();return Array.from({length:7},(o,a)=>{const c=t.add(a,"day"),ve=a===0?"Today":a===1?"Tomorrow":c.format("dddd");return{value:c.format("YYYY-MM-DD"),label:ve,description:c.format("MMM D")}})}return e.map(t=>{const o=M(t.date);if(!o.isValid())return{value:t.date,label:t.date,description:t.date};let a=o.format("dddd");return o.isSame(M(),"day")?a="Today":o.isSame(M().add(1,"day"),"day")&&(a="Tomorrow"),{value:t.date,label:a,description:o.format("MMM D")}})}),l=w(()=>s.value.findIndex(e=>e.value===d.value)),ae=w(()=>l.value>=0?s.value[l.value]:void 0),ne=w(()=>{var e,t,o,a;return(a=(o=(e=ae.value)==null?void 0:e.label)!=null?o:(t=s.value[0])==null?void 0:t.label)!=null?a:"Select day"}),re=w(()=>{const e=D.value>=0?D.value:l.value;return e>=0?`${f}-${e}`:void 0}),se=e=>"focus"in e,le=e=>!!e&&typeof e=="object"&&"$el"in e,C=e=>{if(!e)return null;if(e instanceof HTMLElement)return e;if(e instanceof Element)return se(e)?e:null;if(le(e)){const t=e.$el;return t instanceof HTMLElement?t:null}return null},S=()=>{const e=C(p.value);e==null||e.focus()},m=e=>{if(e<0||e>=n.value.length)return;const t=n.value[e];t==null||t.focus(),D.value=e},ce=e=>{const t=n.value.length;if(!t)return;const o=(e+1)%t;m(o)},ie=e=>{const t=n.value.length;if(!t)return;const o=(e-1+t)%t;m(o)},g=async e=>{r.value=!0,await ee();const t=s.value.length;if(!t)return;const o=l.value>=0?l.value:0,c=Math.min(Math.max(e!==void 0?e:o,0),t-1);m(c)},v=()=>{r.value&&(r.value=!1,D.value=-1,n.value=[])},j=()=>{if(r.value){v();return}g()},N=e=>{d.value!==e&&x.selectDay(e),v(),S()},ue=async e=>{if(e.key==="ArrowDown"){e.preventDefault();const t=l.value>=0?l.value:0;await g(t)}else if(e.key==="ArrowUp"){e.preventDefault();const t=l.value>=0?l.value:s.value.length-1;await g(t)}else(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),j())},de=(e,t)=>{if(e.key==="ArrowDown")e.preventDefault(),ce(t);else if(e.key==="ArrowUp")e.preventDefault(),ie(t);else if(e.key==="Home")e.preventDefault(),m(0);else if(e.key==="End")e.preventDefault(),m(n.value.length-1);else if(e.key==="Enter"||e.key===" "){e.preventDefault();const o=s.value[t];o&&N(o.value)}else e.key==="Escape"&&(e.preventDefault(),v(),S())},R=e=>{if(!r.value)return;const t=e.target;if(!(t instanceof Node))return;const o=u.value,a=C(p.value);o!=null&&o.contains(t)||a!=null&&a.contains(t)||v()},A=e=>{e.key!=="Escape"||!r.value||(e.preventDefault(),v(),S())},fe=(e,t)=>{if(!e){n.value.splice(t,1);return}const o=C(e);o&&(n.value[t]=o)},pe=e=>t=>{fe(t,e)};return we(s,e=>{if(!e.length){x.clearSelection(),v();return}if(!d.value||!e.some(t=>t.value===d.value)){const t=e[0];t&&x.selectDay(t.value)}},{immediate:!0}),Z(()=>{document.addEventListener("pointerdown",R),document.addEventListener("keydown",A)}),he(()=>{document.removeEventListener("pointerdown",R),document.removeEventListener("keydown",A)}),(e,t)=>(h(),E("div",{ref_key:"dropdownRef",ref:u,class:"relative flex flex-col items-end"},[De(V,{ref_key:"triggerRef",ref:p,id:Y,variant:"default","default-variant":"v2","left-icon":"caret",expanded:r.value,"aria-haspopup":"listbox","aria-controls":r.value&&s.value.length?F:void 0,onClick:j,onKeydown:ue},{default:I(()=>[xe(O(ne.value),1)]),_:1},8,["expanded","aria-controls"]),r.value?(h(),E("div",be,[s.value.length?(h(),B(_e,{key:0,id:F,variant:"days",role:"listbox","aria-labelledby":Y,"aria-activedescendant":re.value},{default:I(()=>[(h(!0),E(Me,null,ke(s.value,(o,a)=>(h(),B(V,{key:o.value,ref_for:!0,ref:pe(a),variant:"dropdown","dropdown-variant":"item",selected:H(d)===o.value,"left-icon":H(d)===o.value?"check":void 0,role:"option",id:`${f}-${a}`,"aria-selected":H(d)===o.value,onClick:c=>N(o.value),onKeydown:c=>de(c,a)},{default:I(()=>[T("span",Ce,[T("span",null,O(o.label),1),T("span",Se,O(o.description),1)])]),_:2},1032,["selected","left-icon","id","aria-selected","onClick","onKeydown"]))),128))]),_:1},8,["aria-activedescendant"])):K("",!0)])):K("",!0)],512))}});b.__docgenInfo={exportName:"default",displayName:"hourly-forecast-dropdown",description:"",tags:{},sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/composite/hourly-forecast-dropdown.vue"]};const Re={title:"Composite/HourlyForecastDropdown",component:b,tags:["autodocs"],parameters:{layout:"centered"}},ge=()=>({components:{HourlyForecastDropdown:b},setup(){const i=Q();X(i);const f=$();f.daily=[{date:"2024-03-01",tMinC:10,tMaxC:18,icon:"clear"},{date:"2024-03-02",tMinC:9,tMaxC:17,icon:"partly"},{date:"2024-03-03",tMinC:8,tMaxC:16,icon:"rain"},{date:"2024-03-04",tMinC:7,tMaxC:15,icon:"cloudy"}];const u=L();return u.selectedDay||u.selectDay("2024-03-01"),{}},template:`
    <div class="flex justify-end w-full max-w-[320px]">
      <HourlyForecastDropdown />
    </div>
  `}),k={render:ge},_={render:()=>({components:{HourlyForecastDropdown:b},setup(){const i=y(null),f=Q();X(f);const u=$();u.daily=[{date:"2024-03-01",tMinC:10,tMaxC:18,icon:"clear"},{date:"2024-03-02",tMinC:9,tMaxC:17,icon:"partly"},{date:"2024-03-03",tMinC:8,tMaxC:16,icon:"rain"}];const p=L();return p.selectedDay||p.selectDay("2024-03-01"),Z(()=>{ee(()=>{var r;const n=(r=i.value)==null?void 0:r.querySelector("button");n==null||n.dispatchEvent(new MouseEvent("click",{bubbles:!0}))})}),{container:i}},template:`
      <div ref="container" class="flex justify-end w-full max-w-[320px]">
        <HourlyForecastDropdown />
      </div>
    `})};var U,q,W;k.parameters={...k.parameters,docs:{...(U=k.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: renderDefault
}`,...(W=(q=k.parameters)==null?void 0:q.docs)==null?void 0:W.source}}};var z,G,J;_.parameters={..._.parameters,docs:{...(z=_.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => ({
    components: {
      HourlyForecastDropdown
    },
    setup() {
      const container = ref<HTMLElement | null>(null);
      const pinia = createPinia();
      setActivePinia(pinia);
      const weatherStore = useWeatherStore();
      weatherStore.daily = [{
        date: '2024-03-01',
        tMinC: 10,
        tMaxC: 18,
        icon: 'clear'
      }, {
        date: '2024-03-02',
        tMinC: 9,
        tMaxC: 17,
        icon: 'partly'
      }, {
        date: '2024-03-03',
        tMinC: 8,
        tMaxC: 16,
        icon: 'rain'
      }];
      const hourlyStore = useHourlyStore();
      if (!hourlyStore.selectedDay) {
        hourlyStore.selectDay('2024-03-01');
      }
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
        <HourlyForecastDropdown />
      </div>
    \`
  })
}`,...(J=(G=_.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};const Ae=["Default","Open"];export{k as Default,_ as Open,Ae as __namedExportsOrder,Re as default};
