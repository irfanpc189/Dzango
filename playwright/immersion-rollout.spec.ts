import { expect, test } from '@playwright/test';

test('editorial interludes use their intended masks and settle when motion is reduced', async ({ page }) => {
  for (const [route, frame, animation] of [
    ['/destinations/ladakh', '.dest-interlude-media', 'develop-field-plate'],
    ['/destinations/alleppey', '.dest-interlude-media', 'open-waterline'],
    ['/destinations/cherrapunji', '.dest-interlude-media', 'open-canopy'],
    ['/states/meghalaya', '.regional-interlude-hero .dest-interlude-media', 'open-folio'],
  ] as const) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
    const plate = page.locator(frame).first();
    await expect(plate).toHaveCSS('animation-name', animation);
    await plate.locator('img').evaluate(async image => {
      (image as HTMLImageElement).loading = 'eager';
      await (image as HTMLImageElement).decode();
      await document.fonts.ready;
    });
    const edge = await plate.evaluate(element => Math.round(scrollY + element.getBoundingClientRect().top - innerHeight * 0.82));
    const readMask = (top: number) => plate.evaluate(async (element, top) => {
      if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true, force: true });
      else scrollTo({ top, behavior: 'instant' });
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      return { top: scrollY, mask: getComputedStyle(element).clipPath };
    }, top);
    const entry = await readMask(edge);
    const pastEntry = await readMask(edge + 540);
    expect(pastEntry.top).toBeGreaterThan(entry.top);
    expect(pastEntry.mask).not.toBe(entry.mask);
    expect(await readMask(edge)).toEqual(entry);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(plate).toHaveCSS('clip-path', 'none');
  }
});

test('the Atlas lens animates the decoded record photograph and releases its animation', async ({ page }) => {
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, keyframes, options) {
      if (this.matches('[data-atlas-plate]')) {
        document.documentElement.dataset.atlasCut = JSON.stringify({ keyframes, options });
      }
      return animate.call(this, keyframes, options);
    };
  });
  await page.goto('/living-atlas');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await page.getByRole('navigation', { name: 'Arrival map' }).getByRole('link', { name: 'Alleppey' }).click();
  const places = page.locator('#record-alleppey-places');
  await expect(places).toBeVisible();
  await places.getByRole('link', { name: 'Nature' }).click();
  const nature = page.locator('#record-alleppey-nature');
  await expect(nature.getByRole('link', { name: 'Nature' })).toBeFocused();
  await expect(page.locator('html')).toHaveAttribute('data-atlas-cut', /100% 40%, 0 69%/);
  await expect(page.locator('.living-atlas')).not.toHaveAttribute('data-atlas-transition');
  await expect(nature.locator('[data-atlas-plate]')).toHaveCSS('clip-path', 'none');
});
