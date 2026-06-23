import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { AddCandidatePage } from '../pages/AddCandidatePage';
import { newCandidate } from '../helpers/test-data';

test.describe('Add Candidate', () => {
  test('should add a new candidate successfully', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    const addCandidate = new AddCandidatePage(page);

    await dashboard.goto();
    await dashboard.clickAddCandidate();

    await expect(page).toHaveURL('/add-candidate');

    await addCandidate.fillFirstName(newCandidate.firstName);
    await addCandidate.fillLastName(newCandidate.lastName);
    await addCandidate.fillEmail(newCandidate.email);
    await addCandidate.fillPhone(newCandidate.phone);
    await addCandidate.fillAddress(newCandidate.address);

    await addCandidate.addEducation(
      newCandidate.educations[0].institution,
      newCandidate.educations[0].title,
      newCandidate.educations[0].startDate,
      newCandidate.educations[0].endDate,
    );

    await addCandidate.addWorkExperience(
      newCandidate.workExperiences[0].company,
      newCandidate.workExperiences[0].position,
      newCandidate.workExperiences[0].description!,
      newCandidate.workExperiences[0].startDate,
      newCandidate.workExperiences[0].endDate,
    );

    await addCandidate.submit();

    await expect(addCandidate.successAlert).toBeVisible();
    await expect(addCandidate.successAlert).toContainText('Candidato añadido con éxito');
  });
});
