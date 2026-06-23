import { type Page, type Locator } from '@playwright/test';

export class PositionsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly positionCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByRole('heading', { name: 'Posiciones' });
    this.positionCards = page.locator('.card').filter({ has: page.locator('.card-title') });
  }

  async goto() {
    await this.page.goto('/positions');
    await this.page.waitForLoadState('networkidle');
  }

  async clickViewProcess(index: number) {
    const btn = this.positionCards.nth(index).getByRole('button', { name: 'Ver proceso' });
    await btn.click();
  }

  getPositionTitle(index: number): Locator {
    return this.positionCards.nth(index).locator('.card-title');
  }
}
