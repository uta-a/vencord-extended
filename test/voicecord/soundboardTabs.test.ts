import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { canonicalizeMatch } from '../../src/utils/patches.js'

it('Stable の通常表示だけを通知の JSX や末尾の props ごとタブで包む', () => {
  // Discord の renderer を起動せず、プラグインに書かれた実際の match を検査する。
  const source = readFileSync(new URL('../../src/plugins/voiceCord.discordDesktop/index.tsx', import.meta.url), 'utf8')
  const pattern = source.match(/find: "CUSTOM_CALL_SOUNDS_PICKER_UPSELL&&",[\s\S]*?match: \/(.+)\//)![1]
  const match = canonicalizeMatch(new RegExp(pattern, 'g'))
  const quick = '(0,D.jsx)(X.A,{openFullPicker:g,onClose:n,analyticsSource:"rtc panel"})'
  const notice = 'E===M.CUSTOM_CALL_SOUNDS_PICKER_UPSELL&&(0,D.jsx)(N.m,{onClose:n,markAsDismissed:A})'
  for (const [component, extra] of [['g$', ''], ['gJ', ',canShowNitroSoundsCarousel:!0']]) {
    const full = `(0,D.jsx)(${component},{location:"rtc_panel",guildId:u,channel:t,onClose:n,gridNotice:${notice},analyticsSource:"rtc panel"${extra}})`
    const popout = `(0,D.jsx)("div",{children:p?${quick}:${full}})`
    expect(popout.match(match)).toEqual([full])
    expect(full.replace('rtc_panel', 'chat')).not.toMatch(match)
  }
})
