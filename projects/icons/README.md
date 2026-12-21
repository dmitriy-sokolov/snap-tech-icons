# @snap-tech/icons

[Changelog](./CHANGELOG.md)

Единый реестр SVG-иконок и компонент `StIcon` для Angular-приложений snap-tech.

Peer dependencies: `@angular/core`, `@angular/platform-browser`.

## Зачем нужен пакет

- **Один источник иконок** — имена и разметка не дублируются по экранам и библиотекам.
- **Безопасный рендер** — SVG проходит через `DomSanitizer`, размеры и выравнивание согласованы с контролами kit.
- **Расширяемость** — приложение может добавить свои иконки при bootstrap, не форкая kit.

Пакет подключают в **bootstrap** (`provideStIcons`) и в экранах, которым нужны свои иконки (`st-icon`). Контролы `@snap-tech/ui` рисуют собственные глифы (очистить, шеврон, подсказки) и от этого пакета не зависят.

## Быстрый старт

1. Зарегистрируйте реестр при старте приложения:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideStIcons } from '@snap-tech/icons';

export const appConfig: ApplicationConfig = {
  providers: [
    provideStIcons(),
    // provideStIcons({ myGlyph: { svg: '<svg>...</svg>' } }),
  ],
};
```

2. Используйте в шаблоне (имя — из типа `StIconName`):

```html
<st-icon name="xmark" size="m" />
```

Размеры: `s` (16px), `m` (20px), `l` (24px).

## Публичный API

| Экспорт | Назначение |
| --- | --- |
| `StIcon` | Компонент `st-icon` |
| `provideStIcons` | Провайдер реестра в `ApplicationConfig` |
| `ST_ICON_REGISTRY`, `ST_DEFAULT_ICONS` | Токен и встроенный набор (для расширения) |
| `StIconSize` | Тип размера `s` \| `m` \| `l` |
