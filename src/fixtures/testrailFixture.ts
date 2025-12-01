/*
automatically integrate each test with TestRail. It reads a testrailCaseId annotation from 
the test, executes the test normally, and then reports the pass/fail status to a mock TestRail client. 
The reporting logic runs after every test using Playwright’s auto fixture behavior. results are logged in console for now,-
*/
import { test as base } from '@playwright/test';
import { TestRailClient, TestRailStatus } from '../testrail/TestRailClient';

const testrailClient = new TestRailClient();

type TestrailFixtures = {
  testrailCaseId: string | null;
};

export const test = base.extend<TestrailFixtures>({
  testrailCaseId: [
    null,
    {
      auto: async ({}, use, testInfo) => {
        const caseId =
          testInfo.annotations.find(a => a.type === 'testrailCaseId')
            ?.description ?? null;

        await use(caseId);

        if (caseId) {
          let status: TestRailStatus = 'failed';
          if (testInfo.status === 'passed') status = 'passed';
          else if (testInfo.status === 'skipped') status = 'skipped';

          const comment = `Playwright run: ${testInfo.title}`;
          await testrailClient.reportResult(caseId, status, comment);
        }
      }
    }
  ]
});

export const expectT = test.expect;
