import { type Page, type Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly addCandidateBtn: Locator;
  readonly viewPositionsBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addCandidateBtn = page.getByRole('button', { name: 'Añadir Nuevo Candidato' });
    this.viewPositionsBtn = page.getByRole('button', { name: 'Ir a Posiciones' });
  }

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddCandidate() {
    await this.addCandidateBtn.click();
    await this.page.waitForURL('/add-candidate');
  }

  async clickViewPositions() {
    await this.viewPositionsBtn.click();
    await this.page.waitForURL('/positions');
  }
}
