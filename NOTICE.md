# 每个文件的许可和来历

代码、模型和配乐按 [LICENSE](LICENSE) 里的 MIT 提供，声音是 CC0 1.0，字体和画招牌用的字形数据是 OFL 1.1。

> The code, models and music are provided under the MIT License in LICENSE. Large parts of the code come from iso-rpg-engine, © 2026 SamG-Coder, also MIT. The sounds are CC0 1.0. The fonts, and the letter drawings in glyphs.json made from Source Han Sans, are OFL 1.1.

## 代码：MIT

- `source/` 是在 [SamG-Coder/iso-rpg-engine](https://github.com/SamG-Coder/iso-rpg-engine) 的 `d13012d` 版上改出来的。原来的部分 © 2026 SamG-Coder，MIT，全文见 [licenses/LICENSE-iso-rpg-engine.txt](licenses/LICENSE-iso-rpg-engine.txt)。改动和新增的部分 © 2026 Evan，MIT。
- 根目录的 `index.html` 和 `assets/` 里的 `.js`、`.css` 是 `source/` 构建出来的。里面打包了 Three.js，那部分是 three.js authors 的 MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt)。

原项目里我们没有用到的人物、城市、文档图片没有放进来，要看完整的引擎请去原项目。

## 模型、贴图和配乐：MIT

| 文件 | 是什么 | 来历 |
| --- | --- | --- |
| `source/game/assets/crew/*.glb`、`*.jpg`，`lake/crew-*.pack`，`assets/` 里的同名 `.jpg` | 五个角色：大肥鱼、小克、白龙、Grok娘、哈基米 | Tripo AI 生成，再绑骨、做动作。`.pack` 是从 `.glb` 压缩来的 |
| `source/game/assets/audio/music.mp3`，`assets/music-*.mp3` | 配乐 Lakeside Lanterns | Google Flow Music（Lyria 4）生成 |
| `source/game/assets/ui/fish-*.webp`，`assets/fish-*.webp` | 图鉴里的五种鱼 | 给代码捏的鱼模型拍的照 |
| `lake/town.pack`、`lake/signs.pack` | 日料店、栈道、招牌 | 代码捏的，上面的字用思源黑体做成 |
| `lake/` 里其余的 `.pack` | 树、草、石头、地面和整片湖岸 | 用 [TreeGen](https://github.com/SamG-Coder/ProcThreeTree)（MIT，© 2026 SamG-Coder and contributors）按 iso-rpg-engine 里的配方长出来的，没有用照片贴图 |
| `source/game/assets/ui/grain.webp`，`assets/grain-*.webp`，`source/game/assets/city/goldacre.json` | 界面纹理、地图数据 | 来自 iso-rpg-engine，MIT，© 2026 SamG-Coder |

我们自己做的部分 © 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）。可以用到自己的作品里、改了再发、拿去商用，留着版权声明就行。

## 字体：OFL 1.1

| 文件 | 字体 | 许可全文 |
| --- | --- | --- |
| `source/game/assets/ui/cinzel.woff2`，`assets/cinzel-*.woff2` | Cinzel，© 2020 The Cinzel Project Authors | [cinzel-OFL.txt](source/game/assets/ui/cinzel-OFL.txt) |
| `source/game/assets/ui/source.woff2`，`assets/source-*.woff2` | Source Sans 3，© Adobe，保留字体名 Source | [source-OFL.txt](source/game/assets/ui/source-OFL.txt) |

这两个字体文件都是从 iso-rpg-engine 原样拿来的。

「肥鱼日料店」「寿司屋」「403 理性垂钓」和小龙虾举的「403」用的是 [思源黑体](https://github.com/adobe-fonts/source-han-sans) Bold 2.005，© 2014-2025 Adobe，保留字体名 Source，许可全文见 [LICENSE-source-han-sans.txt](licenses/LICENSE-source-han-sans.txt)。

- `source/tools/bake/glyphs.json` 是从这个字体画出来的 15 个字，算字体的一部分换了格式，所以仍然是 OFL 1.1，不是 MIT。转发时要带着上面的版权声明和许可全文，也不能单独拿去卖。
- 用这些字做成的立体招牌（`lake/` 里的 `signs.pack`、`town.pack`、`bricks.pack`）和图鉴照片 `fish-4.webp` 是用字体做出来的作品。OFL 写明这类作品不必跟着字体走，所以和其他模型一样是 MIT。

## 声音：CC0 1.0

`source/game/assets/audio/` 里除了配乐，都是从下面这些实录里剪出来的，做了裁切、对齐、淡入淡出和音量调整。原录音都是 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，剪好的文件也同样按 CC0 1.0 提供。CC0 不要求署名，这里列出来是为了致谢，也方便你找到原声。

| 用在哪 | 原录音 | 作者 |
| --- | --- | --- |
| 甩竿 | [Woosh (stick swung in the air)](https://freesound.org/people/Dalesome/sounds/352719/) | Dalesome |
| 放线 | [reel.wav](https://freesound.org/people/j1987/sounds/95564/) | j1987 |
| 收线 | [Spinning reel.wav](https://freesound.org/people/tosha73/sounds/509902/) | tosha73 |
| 浮漂入水 | [water drop](https://freesound.org/people/florianreichelt/sounds/683102/) | florianreichelt |
| 水滴 | [Water Splash 01](https://freesound.org/people/aglinder/sounds/264483/) | aglinder |
| 咬钩、挣扎 | [Small_Splashes.wav](https://freesound.org/people/N-RAZM/sounds/390391/) | N-RAZM |
| 大鱼出水 | [Splash](https://freesound.org/people/swordofkings128/sounds/398032/) | swordofkings128 |
| 栈道脚步 | [Footsteps_Wood.wav](https://freesound.org/people/Galbenshire/sounds/464519/) | Galbenshire |
| 风铃 | [Furin japanese wind chime.wav](https://freesound.org/people/ayustat2001/sounds/501168/) | ayustat2001 |
| 一把硬币 | [Coin Bag Jangling Shake.wav](https://freesound.org/people/ralph.whitehead/sounds/565700/) | ralph.whitehead |
| 一枚硬币 | [coins 05.wav](https://freesound.org/people/Anthousai/sounds/336571/) | Anthousai |
| 白天鸟叫 | [ForestDay_BW.66.wav](https://freesound.org/people/sonidosreales245/sounds/517042/) | sonidosreales245 |
| 湖水轻浪 | [Gentle waves on a lake](https://freesound.org/people/TheFlyFishingFilmmaker/sounds/614299/) | TheFlyFishingFilmmaker |
| 夜晚虫鸣 | [Lake at night 1.aif](https://freesound.org/people/i_luv_soundz/sounds/412942/) | i_luv_soundz |
