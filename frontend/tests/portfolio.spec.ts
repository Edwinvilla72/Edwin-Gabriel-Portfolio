import { test, expect, type Page } from '@playwright/test'

const current = (page: Page) => page.locator('.eg-dock [aria-current]')
const dock = (page: Page, name: string) => page.locator('.eg-dock').getByLabel(name, { exact: true })

test('scroll position drives the dock, profiles and tabs stay local', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
  await page.mouse.wheel(0, 1350)
  await expect(current(page)).toHaveAccessibleName('About')
  // Crossing the halfway point activates About before the remaining inertia settles.
  await expect(page.locator('html')).not.toHaveClass(/lenis-scrolling/)
  const position = await page.evaluate(() => scrollY)
  await page.getByRole('button', { name: 'Education' }).click()
  await expect(page.getByText('Go Knights!')).toBeVisible()
  expect(await page.evaluate(() => scrollY)).toBe(position)
  await page.getByText('See my education').click()
  await expect(current(page)).toHaveAccessibleName('Journey')
  await expect(page.locator('#journey').getByRole('tab', { selected: true })).toHaveText('Education')
  await page.getByRole('tab', { name: 'Education' }).press('ArrowLeft')
  await expect(page.locator('#journey').getByRole('tab', { selected: true })).toHaveText('Professional')
  await page.goBack()
  await expect(current(page)).toHaveAccessibleName('About')
  await page.mouse.wheel(0, -1400)
  await expect(current(page)).toHaveAccessibleName('Home')
})

test('project selection, details and return retain context', async ({ page }) => {
  await page.goto('/#projects')
  await expect(current(page)).toHaveAccessibleName('Projects')
  const selected = page.locator('.eg-shelf [data-selected=true]')
  await expect(selected).toHaveAccessibleName('Intelligent Browser Agents')
  for (const title of ['knw.', 'Savvy', 'OASim', 'FamFinApp', 'SHADE']) {
    await selected.press('ArrowRight')
    await expect(selected).toHaveAccessibleName(title)
  }
  await selected.press('Enter')
  await expect(page).toHaveURL(/projects\/shade$/)
  await dock(page, 'Gallery').click()
  await expect(current(page)).toHaveAccessibleName('Gallery')
  await dock(page, 'Back to projects').click()
  await expect(current(page)).toHaveAccessibleName('Projects')
  await expect(selected).toHaveAccessibleName('SHADE')
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
})

test('hover is independent of the active chapter and dragging does not open a project', async ({ page }) => {
  await page.goto('/#projects')
  await dock(page, 'Contact').hover()
  await expect(current(page)).toHaveAccessibleName('Projects')
  const cover = page.locator('.eg-shelf a').nth(2)
  await cover.hover()
  await expect(cover).toHaveAttribute('data-selected', 'true')
  await page.mouse.down()
  await page.mouse.move(150, 400, { steps: 8 })
  await page.mouse.up()
  await expect(page).toHaveURL(/#projects$/)
  expect(await page.locator('.eg-shelf').evaluate(el => el.scrollLeft)).toBeGreaterThan(100)
})

for (const [width, height] of [[390, 844], [844, 390], [768, 1024], [1280, 800]]) {
  test('vertical fallback ' + width + 'x' + height, async ({ page }) => {
    await page.setViewportSize({ width, height })
    if (width >= 960) await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#projects')
    await expect(current(page)).toHaveAccessibleName('Projects')
    await expect(page.locator('.pin-spacer')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    await dock(page, 'Contact').click()
    await expect(current(page)).toHaveAccessibleName('Contact')
    await expect(page.locator('a[href^="mailto:"]')).toBeInViewport()
  })
}

test('legacy project links and writing still resolve', async ({ page }) => {
  await page.goto('/projects?project=fitgame')
  await expect(page.getByRole('heading', { name: 'Fitopia' })).toBeVisible()
  await page.goto('/blog/personal/nintendo-goal-origin')
  await expect(page.getByText('Why Nintendo Became My Long-Term Goal').first()).toBeVisible()
})

test('inertia reverses, dock follows the screen, and wheel input interrupts a jump', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/lenis/)
  await page.mouse.wheel(0, 1200)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(140)
  const moving = await page.evaluate(() => scrollY)
  expect(moving).toBeLessThan(1200)
  await page.mouse.wheel(0, -1200)
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await dock(page, 'Contact').click()
  await expect(current(page)).toHaveAccessibleName('Home')
  // Sample on animation frames so a short-lived intermediate chapter isn't skipped.
  await page.waitForFunction(() => scrollY > innerWidth * 1.5 && scrollY < innerWidth * 3.5)
  const rendered = await page.evaluate(() => {
    const panels = Array.from(document.querySelectorAll('[data-chapter]'))
    const nearest = panels.sort((a, b) => Math.abs(a.getBoundingClientRect().left) - Math.abs(b.getBoundingClientRect().left))[0]
    return [nearest.ariaLabel, document.querySelector('.eg-dock [aria-current]')?.ariaLabel]
  })
  expect(rendered[1]).toBe(rendered[0])
  await page.mouse.wheel(0, -800)
  await expect(page.locator('html')).not.toHaveClass(/lenis-scrolling/)
  await expect(current(page)).not.toHaveAccessibleName('Contact')
  await dock(page, 'Projects').click()
  await expect.poll(() => page.locator('#projects').evaluate(el => Math.abs(el.getBoundingClientRect().left))).toBeLessThan(2)
  await expect(current(page)).toHaveAccessibleName('Projects')
})

test('keyboard focus reveals the correct chapter, and the Mii links to About', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Edwin Gabriel home' }).focus()
  await page.keyboard.press('Tab')
  const profile = page.getByRole('button', { name: 'Who I am' })
  await expect(profile).toBeFocused()
  await expect(profile).toBeInViewport()
  await expect(page.locator('#about .eg-options')).toHaveCSS('opacity', '1')
  await dock(page, 'Projects').click()
  await expect(page.locator('#projects')).toBeInViewport({ ratio: 0.99 })
  await page.getByLabel('About Edwin Gabriel', { exact: true }).click()
  await expect(page.locator('#about')).toBeInViewport({ ratio: 0.99 })
  await page.goBack()
  await expect(current(page)).toHaveAccessibleName('Projects')
  await page.goForward()
  await expect(current(page)).toHaveAccessibleName('About')
})

test('return from a detail restores distant artwork without leaking animation contexts', async ({ page }) => {
  await page.goto('/#projects')
  const selected = page.locator('.eg-shelf [data-selected=true]')
  for (let i = 0; i < 7; i++) await selected.press('ArrowRight')
  await expect(selected).toBeInViewport({ ratio: 0.98 })
  const name = await selected.getAttribute('aria-label')
  await selected.press('Enter')
  await expect(page.locator('.eg-project')).toBeVisible()
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
  await page.goBack()
  await expect(selected).toHaveAttribute('aria-label', name!)
  await expect(selected).toBeInViewport({ ratio: 0.98 })
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
  await dock(page, 'Contact').click()
  await page.locator('#contact').getByText('Blog').click()
  await expect(page).toHaveURL(/\/blog$/)
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await page.goBack()
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
})

test('reduced motion removes inertia and the animated selection ring', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#projects')
  await expect(current(page)).toHaveAccessibleName('Projects')
  await expect(page.locator('html')).not.toHaveClass(/lenis/)
  const cover = page.locator('.eg-shelf [data-selected=true]')
  expect(await cover.evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('none')
  await expect(page.locator('.eg-summary')).toHaveCSS('opacity', '1')
})

test('personal tabs and photo stack work with pointer and keyboard', async ({ page }) => {
  await page.goto('/#personal')
  const panel = page.getByRole('tabpanel', { name: 'Photos' })
  await expect(panel).not.toContainText('Nintendo')
  const active = page.locator('.stack-card[data-top] img')
  await page.getByRole('button', { name: /Show photo 3/ }).click()
  await expect(active).toHaveAttribute('src', /raven/)
  await page.locator('.stack').press('ArrowLeft')
  await expect(active).toHaveAttribute('src', /sunglasses/)
  await page.getByRole('tab', { name: 'Music' }).click()
  await expect(page.getByText('Songs I’ve written')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('link', { name: 'My Nintendo story' })).toBeVisible()
  await page.getByRole('tab', { name: 'Photos' }).click()
  await page.locator('.stack-card[data-top]').click()
  await expect(active).toHaveAttribute('src', /raven/)
})

test('project roles, links and KNW color', async ({ page }) => {
  await page.goto('/projects/knw')
  await expect(page.locator('.eg-back svg')).toHaveCSS('color', 'rgb(40, 102, 236)')
  for (const [slug, url] of [['savvy', 'https://savvy.knw.net/'], ['oasim', 'https://oasim.org/demo']]) {
    await page.goto('/projects/' + slug)
    await expect(page.locator('#overview')).toContainText('Lead Software Engineer')
    await expect(page.locator('#overview a').first()).toHaveAttribute('href', url)
  }
})

test('menu artwork and project screenshots load from the production build', async ({ page }) => {
  await page.goto('/#projects')
  const covers = page.locator('.eg-shelf .eg-cover img')
  await expect(covers).toHaveCount(11)
  await covers.evaluateAll(images => Promise.all(images.map(async node => {
    const image = node as HTMLImageElement
    await image.decode()
    if (image.naturalHeight !== image.naturalWidth) throw Error(image.src)
  })))
  const galleries = {
    'intelligent-browser-agents': 5, knw: 2, savvy: 3, 'finance-tracker': 2,
    shade: 1, oltrefoundry: 1, fitgame: 3, 'updated-personal-portfolio': 2
  }
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [slug, count] of Object.entries(galleries)) {
    await page.goto('/projects/' + slug + '#gallery')
    const images = page.locator('#gallery img')
    await expect(images).toHaveCount(count)
    await images.evaluateAll(nodes => Promise.all(nodes.map(async node => {
      const image = node as HTMLImageElement
      image.loading = 'eager'
      await image.decode()
      if (!image.alt || image.naturalWidth !== Number(image.getAttribute('width')) ||
        image.naturalHeight !== Number(image.getAttribute('height'))) throw Error(image.src)
    })))
    expect(await page.evaluate(() => document.documentElement.scrollWidth), slug).toBeLessThanOrEqual(390)
  }
})

test('music plays one snippet at a time and stops when leaving the tab', async ({ page }) => {
  await page.goto('/#personal')
  await page.getByRole('tab', { name: 'Music' }).click()
  const list = page.getByRole('list', { name: 'Music snippets' })
  const players = list.locator('audio')
  const buttons = list.getByRole('button')
  await expect(buttons.first().locator('svg')).toBeVisible()
  await buttons.first().click()
  await expect.poll(() => players.first().evaluate((el: HTMLAudioElement) => el.currentTime)).toBeGreaterThan(0)
  await list.getByRole('slider').first().press('ArrowRight')
  if (await players.count() > 1) {
    await buttons.nth(1).click()
    await expect(players.first()).toHaveJSProperty('paused', true)
    await expect(players.nth(1)).toHaveJSProperty('paused', false)
  }
  await page.getByRole('tab', { name: 'Photos' }).click()
  await expect.poll(() => page.locator('.song audio').evaluateAll(nodes => nodes.every(n => (n as HTMLAudioElement).paused))).toBe(true)
})

test('the pinned chapters reach the viewport edge after resizing', async ({ page }) => {
  await page.goto('/')
  for (const width of [1280, 1441, 1024]) {
    await page.setViewportSize({ width, height: 800 })
    await expect.poll(() => page.locator('.eg-view').evaluate(el => Math.round(el.getBoundingClientRect().right))).toBe(width)
    expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(width)
  }
})

test('favorites switch categories, display artwork and wrap in both directions', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#personal')
  await page.getByRole('tab', { name: 'Favorites' }).click()
  const tabs = page.getByRole('tablist', { name: 'Favorite categories' })
  for (const category of ['Games', 'Movies', 'Songs', 'Foods']) {
    await tabs.getByRole('tab', { name: category }).click()
    const panel = page.getByRole('tabpanel', { name: category, exact: true })
    await expect(panel).toBeVisible()
    const art = page.locator('.favorite-art img')
    const picks = panel.getByRole('button')
    for (const pick of await picks.all()) {
      await pick.click()
      await expect(pick).toHaveAttribute('aria-pressed', 'true')
      await art.evaluate((el: HTMLImageElement) => el.decode())
      expect(await pick.innerText()).toContain(await art.getAttribute('alt'))
    }
    await page.getByLabel('Next favorite').click()
    await expect(picks.first()).toHaveAttribute('aria-pressed', 'true')
    await page.getByLabel('Previous favorite').click()
    await expect(picks.last()).toHaveAttribute('aria-pressed', 'true')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }
})

test('horizontal travel slows near each chapter center without snapping', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.eg-wide')).toHaveCount(1)
  const samples = await page.evaluate(async () => {
    const panels = [...document.querySelectorAll<HTMLElement>('[data-chapter]')]
    const measurements: number[][] = []
    for (const panel of panels.slice(1, -1)) {
      const positions: number[] = []
      for (const offset of [-0.1, 0, 0.1, 0.5]) {
        window.scrollTo(0, panel.offsetLeft + innerWidth * offset)
        await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
        positions.push(panel.getBoundingClientRect().left / innerWidth)
      }
      measurements.push(positions)
    }
    return measurements
  })
  for (const [before, center, after, halfway] of samples) {
    expect(before).toBeGreaterThan(0)
    expect(before).toBeLessThan(0.035)
    expect(center).toBeCloseTo(0, 3)
    expect(after).toBeCloseTo(-before, 3)
    expect(halfway).toBeCloseTo(-0.5, 3)
  }
})
