const timestamp = Date.now();

export const newCandidate = {
  firstName: 'E2E',
  lastName: `TestUser_${timestamp}`,
  email: `e2e.test.${timestamp}@example.com`,
  phone: '5559876543',
  address: '456 QA Boulevard',
  educations: [
    {
      institution: 'Test University',
      title: 'BSc in Testing',
      startDate: '2018-09-01',
      endDate: '2022-06-01',
    },
  ],
  workExperiences: [
    {
      company: 'Test Corp',
      position: 'QA Engineer',
      description: 'End-to-end testing',
      startDate: '2022-07-01',
      endDate: '',
    },
  ],
};
