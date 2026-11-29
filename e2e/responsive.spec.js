import { test, expect } from '@playwright/test'

const viewports = [
  { name: 'mobile',   width: 375,  height: 667 },
  { name: 'tablette', width: 768,  height: 1024 },
  { name: 'desktop',  width: 1440, height: 900 },
]

for (const vp of viewports) {
  test('accueil sans défilement horizontal – ' + vp.name, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height })
    await page.goto('/')
    // Vrai si la page est plus large que la fenêtre (défilement horizontal)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflow).toBe(false)
    await page.screenshot({ path: 'captures/accueil-' + vp.name + '.png', fullPage: true })
  })
}