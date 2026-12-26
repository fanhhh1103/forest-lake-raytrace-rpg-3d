# 肥鱼日料店 · 森林湖

打开网页就能玩的湖边小镇。大肥鱼在栈道上开了家日料店，你帮她甩竿钓鱼、回店卖钱、攒钱点亮十二盏灯笼。阳光、灯光和湖面倒影都是在你的显卡上实时追踪光线算出来的，白天、黄昏、月夜随时切换。

**在线试玩：https://fanhhh1103.github.io/forest-lake-raytrace-rpg-3d/**

要用支持 WebGPU 的浏览器，电脑显卡越好越流畅。第一次打开要下载大约 52 MB。

> A lakeside fishing game in the browser, path traced in real time with WebGPU. Built on [iso-rpg-engine](https://github.com/SamG-Coder/iso-rpg-engine) by SamG-Coder (MIT). Our code, character models and music are MIT; the sounds are CC0; the fonts are OFL. See [NOTICE.md](NOTICE.md) for details.

## 怎么玩

| 操作 | 按键 |
| --- | --- |
| 走动 | W A S D、方向键，或点一下栈道 |
| 甩竿、收线 | 空格。浮漂一沉就按住，让指针留在绿色区 |
| 回店卖鱼、升级 | F 或回车 |
| 换视角 | V |
| 转镜头、拉近拉远 | Q / E 或右键拖动、滚轮 |
| 镜头回正 | R |
| 晴日、黄昏、月夜 | 1、2、3 |
| 鱼种图鉴 | B |
| 自动演示 | P |
| 静音 | M |
| 隐藏界面 | H |

一共五种鱼，最难钓的是一只举着 403 牌子的小龙虾。

## 在自己电脑上跑

先装好 [Node.js](https://nodejs.org/)（20.19 以上，或 22.12 以上）和 Git。

```sh
git clone https://github.com/fanhhh1103/forest-lake-raytrace-rpg-3d.git
cd forest-lake-raytrace-rpg-3d/source
npm ci
npm run dev
```

然后打开 http://127.0.0.1:5185/ ，改了代码保存就能看到。

要生成能放到网上的成品：

```sh
npm run build
npm run preview
```

成品在 `source/dist/`，打开 http://127.0.0.1:4185/ 就能看。不改代码的话，构建出来的文件和线上试玩用的一模一样，可以自己比一下：

```sh
for d in assets lake; do diff -r dist/$d ../$d; done; diff dist/index.html ../index.html && echo 比完了，上面没有别的输出就是一样
```

### 想改森林、小店或招牌

树、草、地面和小店是提前造好的，存在 `lake/` 里，光照不在里面。改了 `source/tools/bake/`、`source/game/scene/` 或 `source/game/props/` 里跟它们有关的代码，才需要重新造。先装好 `cwebp`：Mac 用 `brew install webp`，Ubuntu 用 `sudo apt install webp`。

在 `source/` 里依次运行：

```sh
(cd tools/bake && npm install)
npm run bake
```

第一步会下载大约 96 MB 的 TreeGen。第二步要几分钟，新文件写在 `source/public/lake/`，再运行 `npm run dev` 就能看到。什么都不改的话，造出来的文件和 `lake/` 里的一模一样。想回到原版，删掉 `source/public/` 就行。

招牌上的字已经画好存在 `source/tools/bake/glyphs.json` 里。想换一种字体，要另外装 Python 3 和 Pillow（`python3 -m pip install pillow`），下载 [思源黑体 Bold](https://github.com/adobe-fonts/source-han-sans/raw/2.005R/OTF/SimplifiedChinese/SourceHanSansSC-Bold.otf) 或别的字体，先重新画字，再运行 `npm run bake`：

```sh
python3 tools/bake/glyphs.py 你的字体文件.otf
```

## 文件夹里都是什么

| 位置 | 内容 |
| --- | --- |
| `source/` | 源代码，要改就改这里 |
| `source/game/client/lake.js` | 从这里看起：下载、准备显卡、开始游戏 |
| `source/game/client/play.js`、`fishing.js` | 走路、钓鱼、卖鱼 |
| `source/game/client/views.js`、`moods.js` | 四种视角，晴日、黄昏、月夜 |
| `source/game/props/` | 鱼、鱼竿、寿司、招牌的模型，都是代码捏的 |
| `source/game/scene/` | 湖、森林、栈道和小店的布置 |
| `source/engine/` | 光线追踪引擎 |
| `source/tools/bake/` | 造森林和小店的程序 |
| `index.html`、`assets/`、`lake/` | 构建好的成品，线上试玩直接用的就是这些 |

`lake/` 只在根目录放一份，构建时会自动复制到 `source/public/`。

## 用了哪些别人的东西

| 东西 | 用在哪 | 许可 |
| --- | --- | --- |
| [iso-rpg-engine](https://github.com/SamG-Coder/iso-rpg-engine)，作者 SamG-Coder | 光线追踪引擎、湖和森林的布置。这个项目就是在它上面改出来的 | MIT，全文见 [licenses/LICENSE-iso-rpg-engine.txt](licenses/LICENSE-iso-rpg-engine.txt) |
| [TreeGen](https://github.com/SamG-Coder/ProcThreeTree)，作者 SamG-Coder 等人 | 长出所有的树、草、石头和地面 | MIT |
| [Three.js](https://github.com/mrdoob/three.js) | 数学计算和做模型 | MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt) |
| [思源黑体](https://github.com/adobe-fonts/source-han-sans)，© Adobe | 招牌、暖帘和木牌上的字 | OFL 1.1，全文见 [licenses/LICENSE-source-han-sans.txt](licenses/LICENSE-source-han-sans.txt) |
| [Cinzel](https://github.com/NDISCOVER/Cinzel)、[Source Sans 3](https://github.com/adobe-fonts/source-sans) | 网页字体 | OFL 1.1，全文在 `source/game/assets/ui/` |
| 14 段 [Freesound](https://freesound.org/) 实录 | 甩竿、水花、脚步、鸟叫虫鸣 | CC0 1.0，逐条列在 [NOTICE.md](NOTICE.md) |
| [Vite](https://github.com/vitejs/vite)、[meshoptimizer](https://github.com/zeux/meshoptimizer) | 构建工具、精简树的模型 | MIT |

我们自己加的是：自由转动的镜头、会动的五个角色、钓鱼和卖鱼的玩法、日料店和栈道、鱼和鱼竿、昼夜切换、提前造好森林，打开网页时不用再等它一棵棵长出来。

五个角色模型用 Tripo AI 生成后再绑骨，配乐用 Google Flow Music 生成。

## 许可

代码、角色模型和配乐都是 [MIT](LICENSE)，可以随便用、改了再发、拿去商用，留着版权声明就行。来自 iso-rpg-engine 的部分版权属于 SamG-Coder，转发时要把原作者的版权声明也留着。

声音是 CC0 1.0。字体是 OFL 1.1，画招牌用的字形数据 `glyphs.json` 也跟着字体按 OFL 1.1 走；用它做成的招牌是 MIT。

每个文件的来历和许可见 [NOTICE.md](NOTICE.md)。

© 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）
