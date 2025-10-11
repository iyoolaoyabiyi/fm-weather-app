import{I as d}from"./icon-component-CebFGzwL.js";import"./iframe-5Mpjq4wi.js";import"./preload-helper-BDBacUwf.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const m=["checkmark","dropdown","error","loading","retry","search","units"],v=["drizzle","fog","overcast","partly-cloudy","rain","snow","storm","sunny"],z={title:"Atomic/Icon",component:d,tags:["autodocs"],parameters:{layout:"centered"},argTypes:{size:{control:"select",options:["sm","md","lg"]},decorative:{control:"boolean"},alt:{control:"text",description:"Optional explicit alt text. Ignored when decorative is true."}}},e={argTypes:{variant:{control:!1},type:{control:"select",options:m}},args:{variant:"display",type:"search",size:"md",decorative:!1}},t={argTypes:{variant:{control:!1},type:{control:"select",options:v}},args:{variant:"weather",type:"sunny",size:"md",decorative:!1}},r={parameters:{controls:{include:["size"]},layout:"padded"},args:{size:"md"},render:g=>({components:{IconComponent:d},setup(){return{args:g,displayTypes:m,weatherTypes:v}},template:`
      <div style="display: grid; gap: 1.5rem;">
        <section>
          <h3 style="margin-bottom: 0.5rem;">Display icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in displayTypes"
              :key="type"
              variant="display"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
        <section>
          <h3 style="margin-bottom: 0.5rem;">Weather icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in weatherTypes"
              :key="type"
              variant="weather"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
      </div>
    `})};var a,s,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  argTypes: {
    variant: {
      control: false
    },
    type: {
      control: 'select',
      options: displayTypes
    }
  },
  args: {
    variant: 'display',
    type: 'search',
    size: 'md',
    decorative: false
  }
}`,...(o=(s=e.parameters)==null?void 0:s.docs)==null?void 0:o.source}}};var n,i,p;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  argTypes: {
    variant: {
      control: false
    },
    type: {
      control: 'select',
      options: weatherTypes
    }
  },
  args: {
    variant: 'weather',
    type: 'sunny',
    size: 'md',
    decorative: false
  }
}`,...(p=(i=t.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var c,l,y;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ['size']
    },
    layout: 'padded'
  },
  args: {
    size: 'md'
  },
  render: args => ({
    components: {
      IconComponent
    },
    setup() {
      return {
        args,
        displayTypes,
        weatherTypes
      };
    },
    template: \`
      <div style="display: grid; gap: 1.5rem;">
        <section>
          <h3 style="margin-bottom: 0.5rem;">Display icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in displayTypes"
              :key="type"
              variant="display"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
        <section>
          <h3 style="margin-bottom: 0.5rem;">Weather icons</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
            <IconComponent
              v-for="type in weatherTypes"
              :key="type"
              variant="weather"
              :type="type"
              :size="args.size"
              decorative
            />
          </div>
        </section>
      </div>
    \`
  })
}`,...(y=(l=r.parameters)==null?void 0:l.docs)==null?void 0:y.source}}};const T=["DisplayIcon","WeatherIcon","Gallery"];export{e as DisplayIcon,r as Gallery,t as WeatherIcon,T as __namedExportsOrder,z as default};
