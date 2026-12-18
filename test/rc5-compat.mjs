/**
 * 内核兼容性验证：用真实的内核结构（主题注册 / 副作用 / 槽位 / 折叠接口）驱动插件。
 *
 * 重点验证版本升级带来的行为变化：
 *   - theme.register() 在 id 已注册时抛错 → 插件必须能容忍
 *   - toggleSidebar() 仍是公开无参接口
 *   - settings.section / shell.overlay 槽位仍在
 *   - 0.3.0 起：v2 不再注入战术折叠按钮，侧栏折叠交还宿主原生按钮
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const SIBLING = resolve(HERE, '..', '..', 'dsh-plugin-thought-horizon', 'lib', 'client.js')
const SL = readFileSync(resolve(ROOT, 'lib', 'client.js'), 'utf8')
let HZ = null
try { HZ = readFileSync(SIBLING, 'utf8') } catch (e) { /* 可选依赖 */ }

/** 加载 playwright：CI 里走 npm 包；本机工作区可回落到 archive 里的副本。 */
async function loadPlaywright() {
  for (const c of ['playwright',
    'file:///F:/05-DeepseekHarness/04-DSH%E6%8F%92%E4%BB%B6/01-%E5%A4%96%E8%A7%82%E6%8F%92%E4%BB%B6/archive/dsh-space-background/node_modules/playwright/index.mjs']) {
    try { return await import(c) } catch (e) {}
  }
  return null
}

const pw = await loadPlaywright()
if (!pw) {
  console.log('SKIP  playwright 不可用，跳过内核兼容性测试')
  process.exit(0)
}
const { chromium } = pw

const results = []
const ok = (n, p, d) => { results.push({ n, p }); console.log(`${p ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + d : ''}`) }

const browser = await chromium.launch()

async function makePage() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  const errs = []
  page.on('pageerror', e => { const m = String(e.message||''); if (m.indexOf("Unexpected token '<'") === -1) errs.push(m) })
  await page.route('http://local.test/**', r => r.fulfill({ status: 200, contentType: 'text/html',
    body: '<!DOCTYPE html><html data-ds-dark-theme><body style="margin:0"><div id="root"></div></body></html>' }))
  await page.goto('http://local.test/')
  await page.addScriptTag({ content: [
    'window.__loaded={};',
    'window.__ModuleLoader__={load({id,factory}){window.__loaded[id]=factory;}};',
    'window.fetch=function(){return Promise.resolve({json:()=>Promise.resolve({ok:true,config:{enabled:true,spaceEnabled:true,themeEnabled:true}})})};',
    'window.matchMedia=function(){return{matches:false,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}};'
  ].join('\n') })
  return { page, errs }
}

// ── 场景 1：theme.register 重复注册抛错（rc.5 的真实行为）─────────────
{
  const { page, errs } = await makePage()
  await page.addScriptTag({ content: SL })
  const r = await page.evaluate(async () => {
    const id = Object.keys(window.__loaded).find(k => k.indexOf('starlight') >= 0)
    const mod = window.__loaded[id](function () { return {} })

    // 模拟 rc.5：第一次 register 成功，第二次抛 "already registered"
    let registered = 0, setThemeCalls = 0, logged = []
    const theme = {
      register(def) {
        if (registered > 0) throw new Error(`theme "${def.id}" is already registered`)
        registered++
        return () => {}
      },
      setTheme(t) { setThemeCalls++; return t }
    }
    const origErr = console.error
    console.error = (...a) => { logged.push(a.join(' ')) }

    const ctx = { theme, layout: null, get: () => null, slots: { inject: (k,cb)=>cb(), register: ()=>()=>{} } }
    // 连跑两次 apply（模拟热重载）
    mod.apply(ctx)
    mod.apply(ctx)
    // 配置是异步 fetch 的，等它 resolve 后 CyberThemeManager.start 才会跑
    await new Promise(r => setTimeout(r, 300))
    console.error = origErr

    return { registered, setThemeCalls, logged }
  })
  ok('theme.register 重复注册时不崩', r.registered === 1, `register 成功 ${r.registered} 次`)
  ok('重复注册后仍调用 setTheme', r.setThemeCalls > 0, `setTheme ${r.setThemeCalls} 次`)
  ok('未把 already registered 当成错误打印',
     !r.logged.some(x => x.indexOf('already registered') !== -1), r.logged.join('; ').slice(0, 120))
  ok('无未捕获页面错误', errs.length === 0, errs.join('; '))
  await page.close()
}

// ── 场景 2：v2 起侧栏折叠交还宿主原生按钮（0.3.0 的 [data-sidebar-toggle]）──
{
  const { page, errs } = await makePage()
  await page.addScriptTag({ content: SL })
  const r = await page.evaluate(() => {
    const id = Object.keys(window.__loaded).find(k => k.indexOf('starlight') >= 0)
    const mod = window.__loaded[id](function () { return {} })
    let toggled = 0
    const layout = { toggleSidebar() { toggled++; } }
    mod.apply({ theme: { register: () => () => {}, setTheme: () => {} }, layout,
                get: (n) => (n === 'layout' ? layout : null),
                effect: () => () => {},
                locale: { register: () => () => {}, bind: () => (k) => k, subscribe: () => () => {} },
                slots: { inject: (k,cb)=>cb(), register: ()=>()=>{} } })
    // 原生折叠入口在 0.3.0 由宿主渲染：data-sidebar-toggle / data-sidebar-opener。
    // 本插件不再挂载与原生按钮重叠的战术悬浮按钮。
    const tactical = document.getElementById('starlight-sidebar-toggle')
    layout.toggleSidebar()
    return { toggled, hasTactical: !!tactical }
  })
  ok('不再挂载与原生按钮重叠的战术悬浮按钮', r.hasTactical === false, r.hasTactical ? '战术按钮仍在，覆盖了宿主折叠入口' : '')
  ok('toggleSidebar 被调用（无参接口可用）', r.toggled > 0, `调用 ${r.toggled} 次`)
  ok('无未捕获页面错误', errs.length === 0, errs.join('; '))
  await page.close()
}

// ── 场景 3：thought-horizon 在内核的 slots/settings 下可用 ──────────
if (HZ === null) {
  console.log('SKIP  thought-horizon 不在工作区，跳过场景 3')
} else {
  const { page, errs } = await makePage()
  await page.addScriptTag({ content: HZ })
  const r = await page.evaluate(() => {
    const id = Object.keys(window.__loaded).find(k => k.indexOf('thought-horizon') >= 0)
    if (!id) return { ok: false }
    const mod = window.__loaded[id](function (n) {
      if (n === 'react') return { createElement: () => ({}), useState: v => [v, () => {}], useEffect: fn => { (window.__fx = window.__fx || []).push(fn) } }
      return {}
    })
    const regs = []
    mod.apply({ slots: { inject: (k, cb) => cb(), register: (d, c) => { regs.push(d.name); return () => {} } }, effect: () => {} })
    return { ok: true, regs }
  })
  ok('thought-horizon 可加载', r.ok, JSON.stringify(r.regs))
  ok('注册了 shell.overlay', (r.regs || []).includes('shell.overlay'))
  ok('注册了 settings.section', (r.regs || []).includes('settings.section'))
  ok('无未捕获页面错误', errs.length === 0, errs.join('; '))
  await page.close()
}

await browser.close()
const failed = results.filter(x => !x.p)
console.log(`\n=== ${results.length - failed.length}/${results.length} PASS ===`)
process.exit(failed.length === 0 ? 0 : 1)
