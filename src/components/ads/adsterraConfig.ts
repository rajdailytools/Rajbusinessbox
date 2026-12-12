export interface AdsterraBannerConfig {
  id: string;
  label: string;
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
}

export const ADSTERRA_BANNERS: Record<
  'banner160x300' | 'banner160x600' | 'banner300x250' | 'banner320x50' | 'banner468x60' | 'banner728x90',
  AdsterraBannerConfig
> = {
  banner160x300: {
    id: 'adsterra-160x300',
    label: '160x300 Desktop Sidebar Advertisement',
    key: '6dc29ea0d274464118d3f0be14b9ac15',
    width: 160,
    height: 300,
    scriptSrc: 'https://bauval.org/22/6dc29ea0d274464118d3f0be14b9ac15',
  },
  banner160x600: {
    id: 'adsterra-160x600',
    label: '160x600 Desktop Sidebar Advertisement',
    key: 'ee9780b0aca5209dc297c9c7f280940d',
    width: 160,
    height: 600,
    scriptSrc: 'https://bauval.org/22/ee9780b0aca5209dc297c9c7f280940d',
  },
  banner300x250: {
    id: 'adsterra-300x250',
    label: '300x250 Content Advertisement',
    key: '92dc8f22fc6455c3546c712032408daf',
    width: 300,
    height: 250,
    scriptSrc: 'https://bauval.org/22/92dc8f22fc6455c3546c712032408daf',
  },
  banner320x50: {
    id: 'adsterra-320x50',
    label: '320x50 Mobile Banner Advertisement',
    key: '3f2435bd16c1e265c510e3c79e073f43',
    width: 320,
    height: 50,
    scriptSrc: 'https://bauval.org/22/3f2435bd16c1e265c510e3c79e073f43',
  },
  banner468x60: {
    id: 'adsterra-468x60',
    label: '468x60 Horizontal Banner Advertisement',
    key: '3e9cb4b57bea9ade65d10601d72092ef',
    width: 468,
    height: 60,
    scriptSrc: 'https://bauval.org/22/3e9cb4b57bea9ade65d10601d72092ef',
  },
  banner728x90: {
    id: 'adsterra-728x90',
    label: '728x90 Leaderboard Advertisement',
    key: '33bfd34f64fd25eb4a481144c2baf653',
    width: 728,
    height: 90,
    scriptSrc: 'https://bauval.org/22/33bfd34f64fd25eb4a481144c2baf653',
  },
};

export const ADSTERRA_NATIVE = {
  containerId: 'container-1e46df5070201aeabdffe5c113fdf822',
  scriptSrc: 'https://bauval.org/21/1e46df5070201aeabdffe5c113fdf822',
} as const;

export const ADSTERRA_SMARTLINK = {
  url: 'https://araplhn.org/4/e943cd84ec179366634282941c31a7c6',
} as const;

export const ADSTERRA_SOCIAL_BAR = {
  scriptSrc: 'https://bauval.org/14/e87ddb65c12037389b02c4daa7bf40ee',
} as const;
