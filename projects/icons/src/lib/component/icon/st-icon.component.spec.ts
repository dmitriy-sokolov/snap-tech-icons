import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ST_DEFAULT_ICONS } from '../../icon-registry';
import { provideStIcons } from '../../provide-st-icons';
import { StIcon } from './st-icon.component';

@Component({
  imports: [StIcon],
  template: `<st-icon name="xmark" />`,
})
class HostComponent {}

describe('StIcon', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideStIcons()],
    });
  });

  it('renders a registered icon', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('svg')).toBeTruthy();
  });

  it('includes the table glyphs', () => {
    for (const name of ['magnifying-glass', 'ellipsis', 'arrow-up', 'arrow-down', 'arrows-up-down', 'grip', 'eye', 'eye-off', 'pin']) {
      expect(ST_DEFAULT_ICONS[name]?.svg).toContain('<svg');
    }
  });
});
