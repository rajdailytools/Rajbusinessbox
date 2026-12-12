import React, { useMemo } from 'react';
import { AdsterraBannerConfig } from './adsterraConfig';

interface AdsterraBannerFrameProps {
  config: AdsterraBannerConfig;
  className?: string;
}

/**
 * Renders an Adsterra iframe banner inside a dedicated isolated srcDoc iframe.
 * This guarantees each unit has its own window.atOptions scope so concurrent
 * banners can never overwrite each other's configuration, preserves exact
 * synchronous script execution order, and keeps data-cfasync="false" intact.
 */
export const AdsterraBannerFrame: React.FC<AdsterraBannerFrameProps> = ({
  config,
  className = '',
}) => {
  const srcDoc = useMemo(
    () =>
      `<!doctype html><html lang="en"><head><meta charset="utf-8" /><style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:transparent;display:flex;align-items:center;justify-content:center;}</style></head><body><script>atOptions = {'key' : '${config.key}','format' : 'iframe','height' : ${config.height},'width' : ${config.width},'params' : {}};</script><script data-cfasync="false" src="${config.scriptSrc}"></script></body></html>`,
    [config.key, config.height, config.width, config.scriptSrc]
  );

  return (
    <aside
      aria-label={config.label}
      data-adsterra-unit={config.id}
      className={`no-print flex flex-col items-center justify-center max-w-full overflow-hidden ${className}`}
    >
      <span className="text-[10px] font-medium tracking-wide text-[#68758A] dark:text-slate-400 mb-1 select-none">
        Advertisement
      </span>
      <div
        className="max-w-full overflow-hidden rounded-lg bg-white/60 dark:bg-[#1B2940]/60 border border-[#E3EAF4] dark:border-slate-800 flex items-center justify-center"
        style={{ width: `${config.width}px`, minHeight: `${config.height}px` }}
      >
        <iframe
          title={config.label}
          srcDoc={srcDoc}
          width={config.width}
          height={config.height}
          scrolling="no"
          frameBorder={0}
          loading="lazy"
          className="block border-0 max-w-full"
          style={{ width: `${config.width}px`, height: `${config.height}px` }}
        />
      </div>
    </aside>
  );
};
