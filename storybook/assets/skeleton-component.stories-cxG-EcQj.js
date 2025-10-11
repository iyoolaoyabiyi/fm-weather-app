import{d as b,c as n,j as i,n as d,s as y,F as h,o as a}from"./iframe-DvQ13jC3.js";import"./preload-helper-BljwieOY.js";const s=b({__name:"skeleton-component",props:{variant:{}},setup(e){return(x,l)=>(a(),n(h,null,[e.variant==="container"?(a(),n("div",{key:0,class:d(`skeleton--${e.variant}`),"aria-label":"Current weather is loading"},[...l[0]||(l[0]=[y('<div class="loader"><span class="loader__dot" aria-hidden="true"></span><span class="loader__dot" aria-hidden="true"></span><span class="loader__dot" aria-hidden="true"></span></div><p class="loader__label text-preset-8">Loading…</p>',2)])],2)):i("",!0),e.variant==="card"?(a(),n("div",{key:1,class:d(`skeleton--${e.variant} animate-pulse`),role:"listitem","aria-hidden":"true"},null,2)):i("",!0),e.variant==="list"?(a(),n("div",{key:2,class:d(`skeleton--${e.variant} animate-pulse`),role:"listitem","aria-hidden":"true"},null,2)):i("",!0)],64))}});s.__docgenInfo={exportName:"default",displayName:"skeleton-component",description:"",tags:{},props:[{name:"variant",required:!1,type:{name:"union",elements:[{name:'"container"'},{name:'"card"'},{name:'"list"'}]}}],sourceFiles:["/workspace/projects/dev/hackathons/weather-app/app/src/components/atomic/skeleton-component.vue"]};const _={title:"Atomic/Skeleton",component:s,tags:["autodocs"],argTypes:{variant:{control:"select",options:["container","card","list"]}},args:{variant:"container"},decorators:[()=>({template:`
        <div
          style="
            min-height: 240px;
            display: grid;
            place-items: center;
            background: var(--bg-page);
            padding: 3rem;
          "
        >
          <story />
        </div>
      `})],parameters:{layout:"fullscreen"}},t={},r={args:{variant:"card"},render:e=>({components:{SkeletonComponent:s},setup(){return{args:e}},template:`
      <div style="display: grid; gap: 1rem; width: 320px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    `})},o={args:{variant:"list"},render:e=>({components:{SkeletonComponent:s},setup(){return{args:e}},template:`
      <div style="display: grid; gap: 0.75rem; width: 420px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    `})};var p,m,c;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(c=(m=t.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var g,v,u;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    variant: 'card'
  },
  render: args => ({
    components: {
      SkeletonComponent
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="display: grid; gap: 1rem; width: 320px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    \`
  })
}`,...(u=(v=r.parameters)==null?void 0:v.docs)==null?void 0:u.source}}};var k,C,S;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    variant: 'list'
  },
  render: args => ({
    components: {
      SkeletonComponent
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <div style="display: grid; gap: 0.75rem; width: 420px;">
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
        <SkeletonComponent v-bind="args" />
      </div>
    \`
  })
}`,...(S=(C=o.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};const N=["Container","Card","List"];export{r as Card,t as Container,o as List,N as __namedExportsOrder,_ as default};
