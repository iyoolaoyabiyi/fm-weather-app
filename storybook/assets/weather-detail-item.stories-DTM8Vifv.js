import{d as l,c as u,o as y,b as s,t as i}from"./iframe-DvQ13jC3.js";import"./preload-helper-BljwieOY.js";const v={class:"p-250 bg-neutral-800 border border-neutral-600 rounded-12 flex flex-col justify-between gap-300"},h={class:"text-preset-6 capitalize"},g={class:"text-preset-3"},a=l({__name:"weather-detaill-item",props:{property:{},value:{}},setup(r){return(f,x)=>(y(),u("div",v,[s("h3",h,i(r.property),1),s("p",g,i(r.value),1)]))}});a.__docgenInfo={exportName:"default",displayName:"weather-detaill-item",description:"",tags:{},props:[{name:"property",required:!0,type:{name:"string"}},{name:"value",required:!0,type:{name:"string"}}],sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/atomic/weather-detaill-item.vue"]};const w={title:"Atomic/WeatherDetailItem",component:a,tags:["autodocs"],args:{property:"Humidity",value:"68%"},parameters:{layout:"centered"}},e={},t={render:()=>({components:{WeatherDetailItem:a},setup(){return{items:[{property:"Humidity",value:"68%"},{property:"Wind speed",value:"14 km/h"},{property:"Precipitation",value:"2 mm"}]}},template:`
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 720px;">
        <WeatherDetailItem
          v-for="item in items"
          :key="item.property"
          v-bind="item"
        />
      </div>
    `})};var o,p,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(m=(p=e.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var n,d,c;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => ({
    components: {
      WeatherDetailItem
    },
    setup() {
      const items = [{
        property: 'Humidity',
        value: '68%'
      }, {
        property: 'Wind speed',
        value: '14 km/h'
      }, {
        property: 'Precipitation',
        value: '2 mm'
      }];
      return {
        items
      };
    },
    template: \`
      <div style="display: grid; gap: 1rem; grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 720px;">
        <WeatherDetailItem
          v-for="item in items"
          :key="item.property"
          v-bind="item"
        />
      </div>
    \`
  })
}`,...(c=(d=t.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const D=["Default","Grid"];export{e as Default,t as Grid,D as __namedExportsOrder,w as default};
