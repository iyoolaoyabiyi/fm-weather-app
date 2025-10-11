import{_ as r}from"./button-component-CUZdYMQT.js";import{s as A}from"./icon-component-CebFGzwL.js";import"./iframe-5Mpjq4wi.js";import"./preload-helper-BDBacUwf.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const O={title:"Atomic/Button",component:r,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","default","dropdown"]},defaultVariant:{control:"select",options:["v1","v2"]},dropdownVariant:{control:"select",options:["trigger","item"]},type:{control:"select",options:["button","submit","reset"]},leftIcon:{control:"select",options:[void 0,"caret","check"]},disabled:{control:"boolean"},loading:{control:"boolean"},active:{control:"boolean"},selected:{control:"boolean"},pressed:{control:"boolean"},expanded:{control:"boolean"},label:{control:"text"},slotIconLeft:{control:"text",name:"slot: icon-left"},slotIconRight:{control:"text",name:"slot: icon-right"},slotCaret:{control:"text",name:"slot: caret"},slotCheck:{control:"text",name:"slot: check"},slotIconLeftIsImage:{control:"boolean"},slotIconRightIsImage:{control:"boolean"},slotCaretIsImage:{control:"boolean"},slotCheckIsImage:{control:"boolean"},clickActn:{action:"legacy-click"},onClick:{action:"clicked"}},args:{variant:"primary",defaultVariant:"v1",dropdownVariant:"trigger",type:"button",label:"Button"},parameters:{layout:"centered"},render:C=>{const{label:k,slotIconLeft:w,slotIconRight:y,slotCaret:x,slotCheck:D,slotIconLeftIsImage:L,slotIconRightIsImage:R,slotCaretIsImage:B,slotCheckIsImage:S,..._}=C;return{components:{ButtonComponent:r},setup(){return{label:k,slotIconLeft:w,slotIconRight:y,slotCaret:x,slotCheck:D,slotIconLeftIsImage:L,slotIconRightIsImage:R,slotCaretIsImage:B,slotCheckIsImage:S,componentArgs:_}},template:`
        <ButtonComponent v-bind="componentArgs">
          <template v-if="slotIconLeft" #icon-left>
            <img v-if="slotIconLeftIsImage" :src="slotIconLeft" alt="" />
            <span v-else aria-hidden="true">{{ slotIconLeft }}</span>
          </template>

          <template v-if="label" #default>
            {{ label }}
          </template>

          <template v-if="slotIconRight" #icon-right>
            <img v-if="slotIconRightIsImage" :src="slotIconRight" alt="" />
            <span v-else aria-hidden="true">{{ slotIconRight }}</span>
          </template>

          <template v-if="slotCaret" #caret>
            <img v-if="slotCaretIsImage" :src="slotCaret" alt="" />
            <span v-else aria-hidden="true">{{ slotCaret }}</span>
          </template>

          <template v-if="slotCheck" #check>
            <img v-if="slotCheckIsImage" :src="slotCheck" alt="" />
            <span v-else aria-hidden="true">{{ slotCheck }}</span>
          </template>
        </ButtonComponent>
      `}}},t={args:{variant:"primary",label:"Primary Button"}},e={args:{variant:"default",defaultVariant:"v1",label:"Default Variant V1",slotIconLeft:A,slotIconLeftIsImage:!0,leftIcon:"caret"}},a={args:{variant:"default",defaultVariant:"v2",label:"Default Variant V2"}},o={args:{variant:"dropdown",dropdownVariant:"trigger",label:"Units",expanded:!1,leftIcon:"caret"}},n={args:{variant:"dropdown",dropdownVariant:"item",label:"Monday",expanded:!1,leftIcon:"check"}};var s,l,c;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    label: 'Primary Button'
  }
}`,...(c=(l=t.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var i,p,d;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    defaultVariant: 'v1',
    label: 'Default Variant V1',
    slotIconLeft: settingsIcon,
    slotIconLeftIsImage: true,
    leftIcon: 'caret'
  }
}`,...(d=(p=e.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var m,g,I;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    defaultVariant: 'v2',
    label: 'Default Variant V2'
  }
}`,...(I=(g=a.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};var f,u,v;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    variant: 'dropdown',
    dropdownVariant: 'trigger',
    label: 'Units',
    expanded: false,
    leftIcon: 'caret'
  }
}`,...(v=(u=o.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var b,h,V;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    variant: 'dropdown',
    dropdownVariant: 'item',
    label: 'Monday',
    expanded: false,
    leftIcon: 'check'
  }
}`,...(V=(h=n.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};const j=["Primary","DefaultV1","DefaultV2","DropdownTrigger","DropdownItem"];export{e as DefaultV1,a as DefaultV2,n as DropdownItem,o as DropdownTrigger,t as Primary,j as __namedExportsOrder,O as default};
