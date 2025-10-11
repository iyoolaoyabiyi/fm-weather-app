import{d as h,c as b,b as a,a as g,t as r,n as w,o as x}from"./iframe-5Mpjq4wi.js";import{I as _}from"./icon-component-CebFGzwL.js";import"./preload-helper-BDBacUwf.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const v={class:"list-none"},I=["aria-pressed"],D={class:"text-center text-preset-7"},F={class:"flex justify-between items-center text-preset-8"},s=h({__name:"daily-forecast-item",props:{label:{},hi:{},low:{},icon:{},selected:{type:Boolean,default:!1}},emits:["select"],setup(d,{emit:u}){const e=d,y=u,f=()=>{y("select")};return(T,k)=>(x(),b("li",v,[a("button",{type:"button",class:w(["btn px-125 py-200 bg-neutral-800 border flex flex-col gap-200 rounded-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 w-full",e.selected?"border-primary-400 text-primary-050":"border-neutral-600"]),"aria-pressed":e.selected,onClick:f},[a("p",D,r(e.label),1),g(_,{variant:"weather",type:e.icon,size:"md",class:"m-auto"},null,8,["type"]),a("div",F,[a("p",null,r(e.hi),1),a("p",null,r(e.low),1)])],10,I)]))}});s.__docgenInfo={exportName:"default",displayName:"daily-forecast-item",description:"",tags:{},props:[{name:"label",required:!0,type:{name:"string"}},{name:"hi",required:!0,type:{name:"string"}},{name:"low",required:!0,type:{name:"string"}},{name:"icon",required:!0,type:{name:"WeatherIconName"}},{name:"selected",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],events:[{name:"select"}],sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/atomic/daily-forecast-item.vue"]};const C={title:"Atomic/DailyForecastItem",component:s,tags:["autodocs"],parameters:{layout:"centered"}},t={args:{label:"Today",hi:"24°",low:"16°",icon:"sunny"}},o={render:()=>({components:{DailyForecastItem:s},template:`
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 520px;">
        <DailyForecastItem label="Today" hi="24°" low="16°" icon="sunny" />
        <DailyForecastItem label="Tue" hi="22°" low="14°" icon="partly-cloudy" />
        <DailyForecastItem label="Wed" hi="18°" low="12°" icon="rain" />
      </div>
    `}),args:{label:"Today",hi:"24°",low:"16°",icon:"sunny"}};var l,n,i;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    label: 'Today',
    hi: '24°',
    low: '16°',
    icon: 'sunny'
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var c,m,p;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => ({
    components: {
      DailyForecastItem
    },
    template: \`
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 520px;">
        <DailyForecastItem label="Today" hi="24°" low="16°" icon="sunny" />
        <DailyForecastItem label="Tue" hi="22°" low="14°" icon="partly-cloudy" />
        <DailyForecastItem label="Wed" hi="18°" low="12°" icon="rain" />
      </div>
    \`
  }),
  args: {
    label: 'Today',
    hi: '24°',
    low: '16°',
    icon: 'sunny'
  }
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const S=["Default","WeekPreview"];export{t as Default,o as WeekPreview,S as __namedExportsOrder,C as default};
