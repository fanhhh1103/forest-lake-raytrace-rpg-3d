// 森林、小店和人物的数据包只在仓库根目录的 lake/ 放一份，开发和构建之前复制到 public/lake/。
// 已经有的不覆盖，这样用 tools/bake/ 重新算过的不会被冲掉。想回到原版，删掉 public/ 再来一次。
import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
cpSync(fileURLToPath(new URL('../../lake/', import.meta.url)), fileURLToPath(new URL('../public/lake/', import.meta.url)), { recursive: true, force: false })
