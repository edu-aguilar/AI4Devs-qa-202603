import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { PositionsPage } from '../pages/PositionsPage';
import { PositionDetailsPage } from '../pages/PositionDetailsPage';

test.describe('Positions and Kanban Board', () => {
  test('should display position list with at least one position', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const positions = new PositionsPage(page);

    await dashboard.goto();
    await dashboard.clickViewPositions();

    await expect(positions.pageTitle).toBeVisible();
    await expect(positions.positionCards.first()).toBeVisible({ timeout: 10000 });
  });

  test('should display kanban board with stages when entering a position', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const positions = new PositionsPage(page);
    const positionDetails = new PositionDetailsPage(page);

    await dashboard.goto();
    await dashboard.clickViewPositions();

    await expect(positions.positionCards.first()).toBeVisible({ timeout: 10000 });

    const firstTitle = await positions.getPositionTitle(0).textContent();
    await positions.clickViewProcess(0);

    await expect(positionDetails.pageTitle).toBeVisible({ timeout: 10000 });
    expect(await positionDetails.stageColumns.count()).toBeGreaterThanOrEqual(2);
  });

  test('should move a candidate between stages via drag and drop', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const positions = new PositionsPage(page);
    const positionDetails = new PositionDetailsPage(page);

    await dashboard.goto();
    await dashboard.clickViewPositions();

    await expect(positions.positionCards.first()).toBeVisible({ timeout: 10000 });
    await positions.clickViewProcess(0);

    await positionDetails.waitForBoard();

    const initialStageCount = await positionDetails.stageColumns.count();
    expect(initialStageCount).toBeGreaterThanOrEqual(2);

    const stageTitles = await positionDetails.stageColumns.allTextContents();

    const candidateCards = await positionDetails.candidateCards.all();
    if (candidateCards.length === 0) {
      test.skip(candidateCards.length === 0, 'No candidates to drag — skipping');
      return;
    }

    const candidateName = await candidateCards[0].locator('.card-title').textContent();
    if (!candidateName) {
      test.skip(true, 'Could not read candidate name');
      return;
    }

    const wasInStage0 = await positionDetails.getCandidateInStage(0, candidateName);
    const wasInStage1 = await positionDetails.getCandidateInStage(1, candidateName);
    expect(wasInStage0 || wasInStage1).toBeTruthy();

    if (wasInStage0) {
      await positionDetails.dragCandidateToStage(candidateName.trim(), 1);
      await page.waitForTimeout(1000);
      expect(await positionDetails.getCandidateInStage(1, candidateName)).toBeTruthy();
    } else {
      await positionDetails.dragCandidateToStage(candidateName.trim(), 0);
      await page.waitForTimeout(1000);
      expect(await positionDetails.getCandidateInStage(0, candidateName)).toBeTruthy();
    }
  });
});
