import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';

import { ST_DEFAULT_ICONS, ST_ICON_REGISTRY, type StIconName } from '../../icon-registry';
import type { StIconSize } from './st-icon.types';

const ST_ICON_SIZE_CLASS: Record<StIconSize, string> = {
  s: 'size-4',
  m: 'size-5',
  l: 'size-6',
};

@Component({
  selector: 'st-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'inline-flex shrink-0 items-center justify-center',
    '[class]': 'sizeClass()',
  },
  templateUrl: './st-icon.component.html',
})
export class StIcon {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly registry = inject(ST_ICON_REGISTRY, { optional: true }) ?? ST_DEFAULT_ICONS;

  public readonly name = input.required<StIconName>();
  /** @default 's' — 16px; `m` 20px; `l` 24px (trailing actions on M-sized controls) */
  public readonly size = input<StIconSize>('s');

  protected readonly sizeClass = computed(() => ST_ICON_SIZE_CLASS[this.size()]);

  protected readonly svg = computed((): SafeHtml => {
    const definition = this.registry[this.name()];
    const raw = definition?.svg ?? '';
    return raw ? this.sanitizer.bypassSecurityTrustHtml(raw) : '';
  });
}
