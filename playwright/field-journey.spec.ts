import { expect, test } from '@playwright/test';

test('the field title connects dispatches to Explore and the Ladakh regional continuation', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('dzonga:shoreline-intro', 'seen');
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args: Parameters<typeof start>) => {
      const transition = start(...args);
      void transition.ready.then(() => {
        if (!transition.types.has('field-forward')) return;
        const names = document.getAnimations().map(animation => (animation.effect as KeyframeEffect | null)?.pseudoElement);
        const snapshot = names.find(name => name?.includes('view-transition-new(field-'));
        if (snapshot) document.documentElement.dataset.fieldCut = snapshot;
      }, () => {});
      return transition;
    };
  });
  await page.goto('/');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-motion', 'on');
  await page.locator('#explore .section-top a').click();
  await expect(page).toHaveURL('/explore');
  await expect(root).toHaveAttribute('data-field-cut', /field-title/);
  await page.getByRole('link', { name: 'Read the Ladakh chapter' }).click();
  await expect(page).toHaveURL('/destinations/ladakh');
  const onward = page.locator('nav.dest-continue a[href="/states/ladakh"]');
  await onward.scrollIntoViewIfNeeded();
  const y = await page.evaluate(() => scrollY);
  await onward.press('Enter');
  await expect(page).toHaveURL('/states/ladakh');
  await expect(root).toHaveAttribute('data-field-cut', /field-context/);
  await page.goBack();
  await expect(page).toHaveURL('/destinations/ladakh');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
  await page.goForward();
  await expect(page).toHaveURL('/states/ladakh');
});

for (const mobile of [false, true]) {
  test.describe(mobile ? 'mobile preview' : 'desktop preview', () => {
    test.use({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
    });

    test('plays the approved photo cut and caption in both directions', async ({ page }) => {
      await page.addInitScript(() => {
        const animate = Element.prototype.animate;
        Element.prototype.animate = function (this: Element, keyframes, options) {
          if (this.matches('[data-incoming-plate]')) {
            document.documentElement.dataset.previewCut = JSON.stringify({ keyframes, options });
          }
          return animate.call(this, keyframes, options);
        };
      });
      await page.goto('/explore');
      const root = page.locator('html');
      await expect(root).toHaveAttribute('data-motion', 'on');
      const frame = page.locator('.discovery-frame');
      const originalBounds = await frame.boundingBox();
      const rack = page.locator('.discovery-index');

      for (const [id, title, direction] of [
        ['alleppey', 'Alleppey', 1],
        ['cherrapunji', 'Cherrapunji', 1],
        ['ladakh', 'Ladakh', -1],
      ] as const) {
        const control = rack.getByRole('button', { name: title });
        await root.evaluate(element => element.removeAttribute('data-preview-cut'));
        if (mobile) {
          await control.tap();
        } else {
          await control.press('Enter');
          await expect(control).toBeFocused();
        }
        await expect(frame).toHaveAttribute('data-discovery-current', id);
        await expect(root).toHaveAttribute('data-preview-cut', JSON.stringify({
          keyframes: [
            {
              clipPath: direction > 0 ? 'inset(0 0 0 94%)' : 'inset(0 94% 0 0)',
              transform: `translateX(${direction * 9}%) rotateY(${direction * -13}deg) scale(.98)`,
              opacity: 1,
            },
            { clipPath: 'inset(0)', transform: 'none', opacity: 1 },
          ],
          options: { duration: 460, easing: 'cubic-bezier(.2,.72,.26,1)', fill: 'forwards' },
        }));
        const caption = page.getByRole('region', { name: 'Destination previews' }).getByRole('heading', { name: title });
        await expect(caption).toHaveCSS('animation-name', 'discovery-ink');
        await expect(caption).toHaveCSS('animation-duration', '0.34s');
        await expect(caption).toHaveCSS('animation-timing-function', 'cubic-bezier(0.2, 0.72, 0.26, 1)');
        await expect(control).toHaveAttribute('aria-pressed', 'true');
        await expect(frame.locator('.discovery-plate')).toHaveCount(1);
        await expect(frame.locator('.discovery-cut')).toHaveCount(0);
        const bounds = await frame.boundingBox();
        expect(bounds?.width).toBe(originalBounds?.width);
        expect(bounds?.height).toBe(originalBounds?.height);
        await expect(page.getByRole('link', { name: `Read the ${title} chapter` })).toHaveAttribute('href', `/destinations/${id}`);
      }
    });
  });
}

test('reduced motion changes the Explore photograph without animating the cut', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (this: Element, keyframes, options) {
      if (this.matches('.discovery-frame *')) document.documentElement.dataset.cutAnimated = 'true';
      return animate.call(this, keyframes, options);
    };
  });
  await page.goto('/explore');
  await page.locator('[data-preview="alleppey"]').click();
  await expect(page.locator('[data-discovery-current="alleppey"] img')).toHaveJSProperty('complete', true);
  await expect(page.locator('html')).not.toHaveAttribute('data-cut-animated');
  await expect(page.locator('.discovery-caption h2')).toHaveCSS('animation-name', 'none');
});
