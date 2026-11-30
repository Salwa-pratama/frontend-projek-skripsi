import { internalClient } from '@/lib/api-client';
import type { RunCodeInput, RunResult } from '../types/runner.types';

export const runnerService = {
  async runCode(input: RunCodeInput): Promise<RunResult> {
    const { data } = await internalClient.post<RunResult>('/run-code', input);
    return data;
  },
};
