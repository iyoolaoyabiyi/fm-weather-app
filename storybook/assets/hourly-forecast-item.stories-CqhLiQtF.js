import{d as p,c as d,b as e,a as b,t as l,o as y}from"./iframe-DvQ13jC3.js";import{I as f}from"./icon-component-DQDtsJfY.js";import"./preload-helper-BljwieOY.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const x={class:"list-none"},g={class:"flex justify-between items-center pl-150 pr-200 py-125 bg-neutral-700 rounded-8 text-preset-5 border border-neutral-600 gap-100"},I={class:"flex items-center gap-100"},o=p({__name:"hourly-forecast-item",props:{timeLabel:{},temperatureLabel:{},icon:{}},setup(a){return(F,L)=>(y(),d("li",x,[e("div",g,[e("div",I,[b(f,{variant:"weather",type:a.icon,size:"sm"},null,8,["type"]),e("p",null,l(a.timeLabel),1)]),e("p",null,l(a.temperatureLabel),1)])]))}});o.__docgenInfo={exportName:"default",displayName:"hourly-forecast-item",description:"",tags:{},props:[{name:"timeLabel",required:!0,type:{name:"string"}},{name:"temperatureLabel",required:!0,type:{name:"string"}},{name:"icon",required:!0,type:{name:"WeatherIconName"}}],sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/atomic/hourly-forecast-item.vue"]};const h={title:"Atomic/HourlyForecastItem",component:o,tags:["autodocs"],parameters:{layout:"centered"}},t={args:{timeLabel:"3 PM",temperatureLabel:"68°",icon:"partly-cloudy"}},r={render:()=>({components:{HourlyForecastItem:o},template:`
      <div class="w-[250px] flex flex-col gap-4 overflow-x-auto p-4 max-w-xl bg-surface rounded-xl">
        <HourlyForecastItem time-label="3 PM" temperature-label="68°" icon="sunny" />
        <HourlyForecastItem time-label="4 PM" temperature-label="66°" icon="partly-cloudy" />
        <HourlyForecastItem time-label="5 PM" temperature-label="64°" icon="rain" />
        <HourlyForecastItem time-label="6 PM" temperature-label="62°" icon="overcast" />
        <HourlyForecastItem time-label="7 PM" temperature-label="59°" icon="rain" />
      </div>
    `}),args:{timeLabel:"3 PM",temperatureLabel:"68°",icon:"sunny"}};var s,c,n;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    timeLabel: '3 PM',
    temperatureLabel: '68°',
    icon: 'partly-cloudy'
  }
}`,...(n=(c=t.parameters)==null?void 0:c.docs)==null?void 0:n.source}}};var m,i,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => ({
    components: {
      HourlyForecastItem
    },
    template: \`
      <div class="w-[250px] flex flex-col gap-4 overflow-x-auto p-4 max-w-xl bg-surface rounded-xl">
        <HourlyForecastItem time-label="3 PM" temperature-label="68°" icon="sunny" />
        <HourlyForecastItem time-label="4 PM" temperature-label="66°" icon="partly-cloudy" />
        <HourlyForecastItem time-label="5 PM" temperature-label="64°" icon="rain" />
        <HourlyForecastItem time-label="6 PM" temperature-label="62°" icon="overcast" />
        <HourlyForecastItem time-label="7 PM" temperature-label="59°" icon="rain" />
      </div>
    \`
  }),
  args: {
    timeLabel: '3 PM',
    temperatureLabel: '68°',
    icon: 'sunny'
  }
}`,...(u=(i=r.parameters)==null?void 0:i.docs)==null?void 0:u.source}}};const w=["Default","ScrollRow"];export{t as Default,r as ScrollRow,w as __namedExportsOrder,h as default};
