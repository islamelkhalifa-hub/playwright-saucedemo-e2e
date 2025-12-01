/*
this class simulates a TestRail API client.
instead of sending real HTTP calls, it simply logs results to the console.
*/
export type TestRailStatus = 'passed' | 'failed' | 'skipped';

export class TestRailClient {
  constructor(
    private readonly baseUrl: string = 'https://mock.testrail.local',
    private readonly projectId: string = 'P1'
  ) {}

  async reportResult(caseId: string, status: TestRailStatus, comment?: string) {
    console.log(
      `[TestRail] Project=${this.projectId} Case=${caseId} Status=${status.toUpperCase()} Comment=${comment ?? ''}`
    );
  }
}
