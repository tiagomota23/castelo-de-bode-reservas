# Sistema de design — Reservas Castelo de Bode

Todos os valores visuais vivem num só sítio: as variáveis CSS no topo de `app.css` (`:root`, com as versões escuras em `prefers-color-scheme: dark` e `[data-theme="dark"]`).
**Regra:** páginas, CSS e JS usam `var(--…)` e classes, nunca cores, fontes ou sombras escritas à mão, nem `style="…"` / `.style.color = …`.
Para uma cor nova, cria primeiro um token aqui e no `:root`.

Exceções (não aceitam `var()`): `<meta name="theme-color">` em `index.html` e as cores em `manifest.webmanifest`. Devem ser iguais a `--accent` / `--bg` do tema claro.

## Tokens

| Token | Claro | Escuro | Significado |
|---|---|---|---|
| `--bg` | `#F1EEE4` | `#10201C` | Fundo da página, barra de topo |
| `--surface` | `#FFFFFF` | `#16241E` | Cartões, painéis, diálogos, botões redondos |
| `--surface-2` | `#FBF9F3` | `#1D3128` | Superfície secundária: linhas da lista, campos, botão secundário |
| `--text` | `#20261F` | `#EDE9DD` | Texto principal |
| `--text-muted` | `#5B6259` | `#A9B2A6` | Texto secundário, rótulos, datas |
| `--border` | `#DAD4C4` | `#2C4038` | Contornos e separadores |
| `--accent` | `#1F5F74` | `#5FB4CE` | Ação principal, hoje, seleção |
| `--accent-ink` | `#FFFFFF` | `#0B1613` | Texto sobre `--accent` |
| `--am` `--tc` `--ft` | grupo | versão clara | Cores dos grupos que seguem o tema (contorno das caixas "Quem", histórico) |
| `--user-am` `--user-tc` `--user-ft` | `#1F5F74` `#A15C3B` `#4C7A52` | iguais | Cores dos grupos em etiquetas, chips e legenda — iguais nos dois temas |
| `--user-other` | `#999999` | igual | Grupo desconhecido (só contorno) |
| `--gold` | `#B8862B` | `#E0B15A` | Estrela de "exclusivo" |
| `--danger` | `#B3402A` | `#E07858` | Eliminar, erros |
| `--danger-ink` | `#FFFFFF` | igual | Texto sobre `--danger` (botão Eliminar armado) |
| `--highlight` | `#CFE9F7` | `#204353` | Dias realçados, intervalo no mini-calendário |
| `--cell-bg` / `--outside-bg` | `--surface` / `--bg` | `#243C33` / `#16241E` | Dias do mês / dias fora do mês |
| `--shadow-card` `--shadow-fab` `--shadow-sheet` | sombras | iguais | Cartão de entrada, botão +, painéis de baixo |
| `--backdrop` | `rgba(10,16,14,.5)` | igual | Fundo atrás dos diálogos |
| `--radius` / `--radius-sm` | `14px` / `9px` | | Cantos de cartões e diálogos / botões e campos |
| `--font-ui` | sistema (San Francisco, Segoe, Roboto) | | Todo o texto da interface |
| `--font-display` | Georgia, serif | | Títulos: marca, mês, títulos de painéis e diálogos |

Cores de grupo: a classe `.u-am`, `.u-tc`, `.u-ft` ou `.u-other` define `--user-color`, que `.dot`, `.day-tag` e `.chip` usam (fundo = 10 % ou 13 % da cor).
Em JS, `userMeta(u).cls` dá a classe e `userChipHtml(u)` o chip.

## Escala tipográfica

| Tamanho | Uso | Fonte |
|---|---|---|
| 26px | Marca no ecrã de entrada | display |
| 28px | "+" do botão flutuante | ui |
| 19–20px | Mês na barra de topo; títulos de diálogo | display |
| 18px | Título dos painéis (dia, Gestão) | display |
| 15–16px | Botões, valores de data, campos de texto (16px evita zoom no iOS) | ui |
| 13–14px | Texto corrente, legenda, linhas da lista, números dos dias | ui |
| 11–12px | Rótulos, chips, datas na lista, dias da semana | ui |
| 8.5–10px | Etiquetas dentro dos dias, estrela pequena, mini-calendário | ui |

Pesos: 400 normal, 600 para botões/chips/destaques, 700 para etiquetas e emblemas. Números com `font-variant-numeric: tabular-nums`.

## Componentes

- **Calendário** (`.weekday-row`, `.calendar-grid`, `.day-cell`, `.day-tag`, `.mini-star`): `--cell-bg`, `--outside-bg`, `--border`, `--accent` (hoje, contorno 2px), `--highlight`, `--text-muted`, `--user-*`, `--gold`.
- **Barra de topo** (`.topbar`, `.month-label`, `.today-btn`, `.icon-btn`): `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--font-display`, `--radius-sm`.
- **Legenda** (`.legend`, `.dot`, `.star`): `--text-muted`, `--user-*`, `--gold`.
- **Lista de reservas** (`.booking-list`, `.booking-row`, `.chip`, `.excl-badge`): `--surface-2`, `--border`, `--radius-sm`, `--text`, `--text-muted`, `--user-*`, `--gold`.
- **Formulário de reserva** (`.modal`, `.field`, `.date-box`, `.mini-cal`, `.mc-day`, `.chk`, `.form-error`, `.form-note`): `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--accent`, `--accent-ink`, `--highlight`, `--am`/`--tc`/`--ft`, `--danger`, `--radius-sm`.
- **Botões** (`.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-danger-armed`, `.fab`, `.icon-btn`, `.today-btn`): `--accent`/`--accent-ink`; `--surface-2`/`--text`/`--border`; `--danger`/`--danger-ink`; `--shadow-fab`; `--radius-sm`.
- **Diálogos e painéis** (`.modal-backdrop`, `.modal`, `.month-picker-*`, `.day-panel`, `.admin-tabs`, `.history-row`, `.history-badge-*`): `--backdrop`, `--surface`, `--surface-2`, `--border`, `--shadow-sheet`, `--radius`, `--font-display`, `--accent`, `--ft`/`--am`/`--danger` (histórico).
- **Entrada** (`.login-card`, `.wordmark`, `.login-sub`): `--surface`, `--border`, `--radius`, `--shadow-card`, `--font-display`, `--text-muted`.

## PWA

`manifest.webmanifest` + `sw.js` (registado em `app.js`). O service worker guarda os ficheiros da app (rede primeiro, cache só sem rede) e nunca interceta pedidos a outros domínios (Supabase, Google, CDN). Ao mudar a lista de ficheiros, sobe `VERSION` em `sw.js`.
