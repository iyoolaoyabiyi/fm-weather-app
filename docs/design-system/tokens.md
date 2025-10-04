```json
{
  "color": {
    "neutral": {
      "0": "#ffffff",
      "200": "#d4d3d9",
      "300": "#acacb7",
      "600": "#3c3b5e",
      "700": "#302f4a",
      "800": "#262540",
      "900": "#02012c"
    },
    "orange": {
      "500": "#ff820a"
    },
    "blue": {
      "500": "#4658d9",
      "700": "#2b189c"
    },
    "transparent": "transparent"
  },
  "type": {
    "font": {
      "sans": "'DM Sans', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, 'Apple Color Emoji', 'Segoe UI Emoji'",
      "display": "'Bricolage Grotesque', var(--font-sans)"
    },
    "size": {
      "96": "96px",
      "52": "52px",
      "32": "32px",
      "28": "28px",
      "20": "20px",
      "18": "18px",
      "16": "16px",
      "14": "14px"
    },
    "leading": {
      "100": 1,
      "120": 1.2
    },
    "tracking": {
      "2px": "-2px",
      "0": "0"
    },
    "weight": {
      "300": 300,
      "400": 400,
      "500": 500,
      "600": 600,
      "700": 700,
    }
  },
  "spacing": {
    "0": "0px",
    "025": "2px",
    "050": "4px",
    "075": "6px",
    "100": "8px",
    "125": "10px",
    "150": "12px",
    "200": "16px",
    "250": "20px",
    "300": "24px",
    "400": "32px",
    "500": "40px",
    "600": "48px",
    "800": "64px",
    "1000": "80px",
    "1200": "96px",
    "1400": "112px",
    "1600": "128px",
    "1800": "140px"
  },
  "radii": {
    "0": "0px",
    "4": "4px",
    "6": "6px",
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "full": "999px"
  },
  "breakpoints": {
	  {
		  "xxs": "320px",
		  "xs": "375px",
		  "sm": "640px",
		  "md": "768px",
		  "lg": "1024px",
		  "xl": "1280px",
		  "2xl": "1440px",
		  "3xl": "1680px"
		}
  }
  "modes": {
    "light": {
      "bg": {
        "page": "{color.neutral.900}",
        "card": "{color.neutral.800}",
        "dropdown": "{color.neutral.700}",
      },
      "text": {
        "default": "{color.neutral.0}",
        "input": "{color.neutral.200}"
      },
	    "btn": {
		    "primary": {
			    "default": "{color.blue.500}",
			    "hover": "{color.blue.700}",
			    "active": "{color.blue.500}",
			    "outline": "{color.blue.500}"
				},
		    "secondary": {
			    "default": "color.neutral.800",
			    "hover": 'color.neutral.700',
			    "focus": "color.neutral.700"
		    },
		    "dropdown": {
			    "default": "color.transparent",
			    "hover": "color.neutral.700",
			    "focus": "color.neutral.700",
			    "active": "color.neutral.700",
		    }
	    },
	    "input": {
		    "default": "{color.neutral.800}",
		    "hover": "{color.neutral.700}",
		    "focus": "{color.neutral.800}"
	    },
      "border": {
        "subtle": "{color.neutral.600}",
        "focus": "{color.neutral.900}"
      },
      "divider": "color.neutral.600"
      "outline": { "focus": "{color.neutral.0}" }
    },
    "dark": {}
  },
  "text": {
    "presets": {
      "1": { "fontFamily": "{type.font.sans}", "fontStyle": "italic", "fontWeight": "{type.weight.600}", "fontSize": "{type.size.96}", "lineHeight": "{type.leading.100}", "letterSpacing": "{type.tracking.m2}" },
      "2": { "fontFamily": "{type.font.display}", "fontWeight": "{type.weight.700}", "fontSize": "{type.size.52}", "lineHeight": "{type.leading.120}", "letterSpacing": "{type.tracking.0}" },
      "3": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.300}", "fontSize": "{type.size.32}", "lineHeight": "{type.leading.100}" },
      "4": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.700}", "fontSize": "{type.size.28}", "lineHeight": "{type.leading.120}" },
      "5": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.500}", "fontSize": "{type.size.20}", "lineHeight": "{type.leading.120}" },
      "6": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.500}", "fontSize": "{type.size.18}", "lineHeight": "{type.leading.120}" },
      "7": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.500}", "fontSize": "{type.size.16}", "lineHeight": "{type.leading.120}" },
      "8": { "fontFamily": "{type.font.sans}", "fontWeight": "{type.weight.500}", "fontSize": "{type.size.14}", "lineHeight": "{type.leading.120}" }
    }
  },
}
```
