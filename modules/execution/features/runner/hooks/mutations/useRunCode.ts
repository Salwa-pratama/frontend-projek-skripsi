'use client';

import { useMutation } from '@tanstack/react-query';
import { runnerService } from '../../services/runner.service';
import type { RunCodeInput, RunResult } from '../../types/runner.types';

export function useRunCode() {
  return useMutation<RunResult, Error, RunCodeInput>({
    mutationFn: runnerService.runCode,
    retry: 0,
  });
}
