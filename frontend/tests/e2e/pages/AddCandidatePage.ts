import { type Page, type Locator } from '@playwright/test';

export class AddCandidatePage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly addEducationBtn: Locator;
  readonly addWorkExperienceBtn: Locator;
  readonly submitBtn: Locator;
  readonly successAlert: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#email');
    this.phoneInput = page.locator('#phone');
    this.addressInput = page.locator('#address');
    this.addEducationBtn = page.getByRole('button', { name: 'Añadir Educación' });
    this.addWorkExperienceBtn = page.getByRole('button', { name: 'Añadir Experiencia Laboral' });
    this.submitBtn = page.getByRole('button', { name: 'Enviar' });
    this.successAlert = page.locator('.alert-success');
    this.errorAlert = page.locator('.alert-danger');
  }

  async goto() {
    await this.page.goto('/add-candidate');
    await this.page.waitForLoadState('networkidle');
  }

  async fillFirstName(value: string) {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value: string) {
    await this.lastNameInput.fill(value);
  }

  async fillEmail(value: string) {
    await this.emailInput.fill(value);
  }

  async fillPhone(value: string) {
    await this.phoneInput.fill(value);
  }

  async fillAddress(value: string) {
    await this.addressInput.fill(value);
  }

  async addEducation(institution: string, title: string, startDate: string, endDate: string) {
    await this.addEducationBtn.click();
    const eduSection = this.page.locator('div.mb-3').last();
    await eduSection.locator('input[placeholder="Institución"]').fill(institution);
    await eduSection.locator('input[placeholder="Título"]').fill(title);
    const dateInputs = eduSection.locator('input[placeholder="Fecha de Inicio"]');
    if (await dateInputs.count() > 0) {
      await dateInputs.first().fill(startDate);
    }
    const endDateInputs = eduSection.locator('input[placeholder="Fecha de Fin"]');
    if (await endDateInputs.count() > 0) {
      await endDateInputs.first().fill(endDate);
    }
  }

  async addWorkExperience(company: string, position: string, description: string, startDate: string, endDate: string) {
    await this.addWorkExperienceBtn.click();
    const expSection = this.page.locator('div.mb-3').last();
    await expSection.locator('input[placeholder="Empresa"]').fill(company);
    await expSection.locator('input[placeholder="Puesto"]').fill(position);
    const dateInputs = expSection.locator('input[placeholder="Fecha de Inicio"]');
    if (await dateInputs.count() > 0) {
      await dateInputs.first().fill(startDate);
    }
    const endDateInputs = expSection.locator('input[placeholder="Fecha de Fin"]');
    if (await endDateInputs.count() > 0) {
      await endDateInputs.first().fill(endDate);
    }
  }

  async submit() {
    await this.submitBtn.click();
    await this.page.waitForLoadState('networkidle');
  }
}
