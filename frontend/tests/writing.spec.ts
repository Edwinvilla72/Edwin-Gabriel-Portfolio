import { test, expect } from '@playwright/test'

test('write, preview and publish with a temporary account', async ({page})=>{
  await page.goto('/studio')
  await page.getByLabel('Password').fill(process.env.STUDIO_TEST_PASSWORD!)
  await page.getByRole('button',{name:'Sign in'}).click()
  await page.getByText('New article').click()
  await page.getByLabel('Article title').fill('Browser check')
  await page.getByLabel('Excerpt').fill('An editor test')
  await page.getByLabel('Article body').fill('A private paragraph.')
  await page.getByText('Save draft').click()
  await expect(page.getByRole('status')).toContainText('Draft saved')
  await page.getByText('Preview',{exact:true}).click()
  await expect(page.locator('article')).toContainText('A private paragraph.')
  await page.getByText('Publish',{exact:true}).click()
  await expect(page.getByRole('status')).toContainText('Published.')
  await page.getByText('Log out').click()
  await expect(page.getByLabel('Password')).toBeVisible()
  await page.goto('/blog/personal/browser-check')
  await expect(page.locator('article')).toContainText('A private paragraph.')
})
test('private experiment is absent from the public build',async({page})=>{
  for (const path of ['/lab/','/3d','/prototype']) {
    await page.goto(path)
    await expect(page.getByRole('heading',{name:'Page not found.'})).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
  }
})
test('small screen reading and album',async({page})=>{
  await page.setViewportSize({width:360,height:780})
  await page.emulateMedia({reducedMotion:'reduce'})
  for (const path of ['/blog','/blog/professional/internship-to-full-time','/internship-portfolio','/classic','/contact','/studio','/#about']) {
    await page.goto(path)
    await expect(page.locator('h1').first()).toBeVisible()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),path).toBe(0)
  }
  const photo=page.getByLabel('Personal photo album').locator('[data-top] img')
  for (const name of ['sunglasses','raven','walk','electronics','exam','knight']) {
    await page.getByRole('button',{name:'Next photo',exact:true}).click()
    await expect(photo).toHaveAttribute('src',new RegExp(name))
    await expect.poll(()=>photo.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0)
  }
  await page.goto('/projects/savvy')
  const mobile=page.getByAltText(/Savvy mobile/)
  await mobile.scrollIntoViewIfNeeded()
  await expect.poll(()=>mobile.evaluate(img=>img.clientHeight/img.clientWidth)).toBeGreaterThan(1.8)
})
