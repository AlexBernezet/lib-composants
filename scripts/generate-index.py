# Régénère src/index.ts à partir des dossiers src/components/Ck* : python3 scripts/generate-index.py .
import os, sys
root = sys.argv[1]
comps = sorted(d for d in os.listdir(f'{root}/src/components') if d.startswith('Ck'))
out = ["import type { App, Plugin } from 'vue'", "import './styles/index.css'", ""]
out += [f"import {c} from './components/{c}/{c}.vue'" for c in comps] + [""]
out += [f"export * from './components/{c}'" for c in comps]
out += ["export * from './types'", "export { formatPrice } from './utils/format'", "export { ORDER_STATUS } from './utils/order-status'", "", "const components = {"]
out += [f"  {c}," for c in comps] + ["}", "",
"/** Plugin Vue : enregistre tous les composants globalement (app.use(CookiesUI)). */",
"export const CookiesUI: Plugin = {", "  install(app: App) {", "    for (const [name, component] of Object.entries(components)) {", "      app.component(name, component)", "    }", "  },", "}", "", "export default CookiesUI", "",
"declare module 'vue' {", "  export interface GlobalComponents {"]
out += [f"    {c}: typeof {c}" for c in comps] + ["  }", "}", ""]
open(f'{root}/src/index.ts','w').write("\n".join(out))
print(len(comps))
