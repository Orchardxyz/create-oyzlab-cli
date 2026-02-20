import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('ora', () => ({
  default: () => ({
    start: vi.fn().mockReturnThis(),
    succeed: vi.fn().mockReturnThis(),
    fail: vi.fn().mockReturnThis(),
  }),
}));

vi.mock('chalk', () => ({
  default: {
    green: (s: string) => s,
    gray: (s: string) => s,
  },
}));

describe('runHelloCommand', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should greet with default name', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { runHelloCommand } = await import('../../commands/hello');

    await runHelloCommand({ name: 'World' });

    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Hello, World!'));
    consoleSpy.mockRestore();
  });

  it('should greet with custom name', async () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const { runHelloCommand } = await import('../../commands/hello');

    await runHelloCommand({ name: 'Alice' });

    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Hello, Alice!'));
    consoleSpy.mockRestore();
  });
});
