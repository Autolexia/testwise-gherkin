import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { testwiseConfig } from '@thinkwise/testwise';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'steps/**/*.ts',
  outputDir: '.features-gen'
});

export default defineConfig({
  testDir,
  reporter: 'html',
  use: {
    baseURL: `${testwiseConfig().get<string>('environmentSettings.baseUrl')}`,
  }
});