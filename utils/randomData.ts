import { faker } from '@faker-js/faker';

export class RandomData {
  static firstName() {
    return faker.person.firstName();
  }

  static lastName() {
    return faker.person.lastName();
  }

  static employeeId() {
    return faker.string.numeric(5);
  }
}