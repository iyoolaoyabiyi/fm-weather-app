import{_ as e}from"./dropdown-component-BvXaief4.js";import{_ as s}from"./button-component-Db0R6aNp.js";import"./iframe-DvQ13jC3.js";import"./preload-helper-BljwieOY.js";import"./icon-component-DQDtsJfY.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const y={title:"Composite/DropdownComponent",component:e,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["days","search"]}}},o={args:{variant:"days"},render:r=>({components:{DropdownComponent:e,ButtonComponent:s},setup(){return{args:r,buttonLabels:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]}},template:`
      <DropdownComponent v-bind="args">
        <ButtonComponent
          v-for="label in buttonLabels"
          :key="label"
          variant="dropdown"
          dropdown-variant="item"
        >
          {{ label }}
        </ButtonComponent>
      </DropdownComponent>
    `})};var n,t,a;o.parameters={...o.parameters,docs:{...(n=o.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    variant: 'days'
  },
  render: args => ({
    components: {
      DropdownComponent,
      ButtonComponent
    },
    setup() {
      const buttonLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      return {
        args,
        buttonLabels
      };
    },
    template: \`
      <DropdownComponent v-bind="args">
        <ButtonComponent
          v-for="label in buttonLabels"
          :key="label"
          variant="dropdown"
          dropdown-variant="item"
        >
          {{ label }}
        </ButtonComponent>
      </DropdownComponent>
    \`
  })
}`,...(a=(t=o.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};const b=["Container"];export{o as Container,b as __namedExportsOrder,y as default};
