import { type EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';

import { ST_DEFAULT_ICONS, ST_ICON_REGISTRY, type StIconRegistry } from './icon-registry';

export const provideStIcons = (extra: StIconRegistry = {}): EnvironmentProviders => makeEnvironmentProviders([
  {
    provide: ST_ICON_REGISTRY,
    useValue: { ...ST_DEFAULT_ICONS, ...extra },
  },
]);
