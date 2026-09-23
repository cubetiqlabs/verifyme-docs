import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // The console's wordmark, so the docs read as the same product.
      title: (
        <span className="flex items-center gap-2">
          <span className="font-semibold tracking-tight">
            Verify<span className="text-fd-primary">me</span>
          </span>
          <span className="rounded-md border px-1.5 py-px text-[11px] font-medium text-fd-muted-foreground">
            Docs
          </span>
        </span>
      ),
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'Console', url: 'https://verifyme.cubis.tech', external: true },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
