import{r as m,h as d,m as f}from"./iframe-5Mpjq4wi.js";import{_ as r}from"./search-input-Cdhv3WN0.js";import"./preload-helper-BDBacUwf.js";import"./icon-component-CebFGzwL.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";import"./dropdown-component-D6d3l4Lq.js";import"./button-component-CUZdYMQT.js";import"./location.service-D2bCNaVB.js";const M={title:"Composite/SearchInput",component:r,tags:["autodocs"],parameters:{layout:"centered"}},v=()=>({components:{SearchInput:r},template:`
    <div class="w-full max-w-[360px]">
      <SearchInput />
    </div>
  `}),e={render:v},t={render:()=>({components:{SearchInput:r},setup(){const a=m(null);return d(()=>{f(()=>{var o;const n=(o=a.value)==null?void 0:o.querySelector("input");n instanceof HTMLInputElement&&(n.value="San",n.dispatchEvent(new Event("input",{bubbles:!0})))})}),{container:a}},template:`
      <div ref="container" class="w-full max-w-[360px]">
        <SearchInput />
      </div>
    `})};var s,u,c;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: renderDefault
}`,...(c=(u=e.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var p,i,l;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => ({
    components: {
      SearchInput
    },
    setup() {
      const container = ref<HTMLElement | null>(null);
      onMounted(() => {
        void nextTick(() => {
          const input = container.value?.querySelector('input');
          if (input instanceof HTMLInputElement) {
            input.value = 'San';
            input.dispatchEvent(new Event('input', {
              bubbles: true
            }));
          }
        });
      });
      return {
        container
      };
    },
    template: \`
      <div ref="container" class="w-full max-w-[360px]">
        <SearchInput />
      </div>
    \`
  })
}`,...(l=(i=t.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};const T=["Default","PrefilledSuggestions"];export{e as Default,t as PrefilledSuggestions,T as __namedExportsOrder,M as default};
