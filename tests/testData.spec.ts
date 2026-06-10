import { test } from '@playwright/test';
import { RandomData } from '../utils/randomData';

test('Generate random data', async () => {
  console.log(RandomData.firstName());

  console.log(RandomData.lastName());

  console.log(RandomData.employeeId());
});