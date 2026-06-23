import { type Page, type Locator } from '@playwright/test';

export class PositionDetailsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly stageColumns: Locator;
  readonly candidateCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('h2');
    this.stageColumns = page.locator('.card-header');
    this.candidateCards = page.locator('.card.mb-2');
  }

  async waitForBoard() {
    await this.page.waitForLoadState('networkidle');
  }

  async dragCandidateToStage(candidateName: string, targetStageIndex: number) {
    const sourceCard = this.page.locator('.card.mb-2').filter({ hasText: candidateName }).first();
    const targetColumn = this.page.locator('.row').locator('.col-md-3').nth(targetStageIndex);

    const sourceBox = await sourceCard.boundingBox();
    const targetBox = await targetColumn.boundingBox();

    if (!sourceBox || !targetBox) {
      throw new Error(`Could not find bounding box for candidate or target stage`);
    }

    const sourceX = sourceBox.x + sourceBox.width / 2;
    const sourceY = sourceBox.y + sourceBox.height / 2;
    const targetX = targetBox.x + targetBox.width / 2;
    const targetY = targetBox.y + targetBox.height / 2;

    await this.page.mouse.move(sourceX, sourceY);
    await this.page.mouse.down();
    await this.page.mouse.move(targetX, targetY, { steps: 20 });
    await this.page.mouse.up();
  }

  async getCandidateInStage(stageIndex: number, candidateName: string): Promise<boolean> {
    const column = this.page.locator('.row').locator('.col-md-3').nth(stageIndex);
    const card = column.locator('.card.mb-2').filter({ hasText: candidateName });
    return card.count() > 0;
  }
}
