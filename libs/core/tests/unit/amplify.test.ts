import { describe, expect, test } from '@jest/globals';
import { createClient } from '@aws-amplifygen3/backend-client-js';
import { createAmplifyLoanRepository } from '../../src/adapters/db/amplify-loan-repo.ts';
import type { Database } from '../../src/adapters/db/database.types.ts';

const application = { reference: 'L-1', applicant: 'Alex', amount: 750, status: 'Pending' };

const setup = (response: Response) => {
  const requests: Request[] = [];
  const client = createClient<Database>('http://localhost:3001', 'hpk_v1.local', {
    global: {
      fetch: async (input, init) => {
        const request = new Request(input, init);
        if (new URL(request.url).pathname.startsWith('/auth/')) return Response.json(null);
        requests.push(request);
        return response.clone();
      },
    },
  });
  return { repository: createAmplifyLoanRepository(client), requests };
};

describe('Amplify loan repository tests', () => {
  test('loads a review directly by pending reference', async () => {
    const { repository, requests } = setup(Response.json([{ ...application, amount: '750.00' }]));

    expect(await repository.findPending('L-1')).toEqual(application);
    const params = new URL(requests[0]!.url).searchParams;
    expect(params.get('reference')).toBe('eq.L-1');
    expect(params.get('status')).toBe('eq.Pending');
    expect(params.get('limit')).toBe('1');
  });

  test('lists applications by status and converts numeric amounts', async () => {
    const { repository, requests } = setup(Response.json([{ ...application, amount: '750.00' }]));

    const rows = await repository.listByStatus('Pending');

    expect(rows).toEqual({ items: [application] });
    expect(requests).toHaveLength(1);
    const url = new URL(requests[0]!.url);
    expect(url.pathname).toBe('/rest/loan_applications');
    expect(url.searchParams.get('limit')).toBe('11');
    expect(url.searchParams.has('reference')).toBe(false);
    expect(requests[0]!.headers.get('prefer') ?? '').not.toContain('count=');
    expect(url.searchParams.get('status')).toBe('eq.Pending');
    expect(url.searchParams.get('select')).toBe('reference,status,applicant,amount');
  });

  test('requests one page after the cursor and leaves the extra row for the next request', async () => {
    const { repository, requests } = setup(Response.json([application, { ...application, reference: 'L-2' }]));

    const page = await repository.listByStatus('Pending', 'L-0', 1);

    expect(page).toEqual({ items: [application], nextCursor: 'L-1' });
    expect(requests).toHaveLength(1);
    const params = new URL(requests[0]!.url).searchParams;
    expect(params.get('reference')).toBe('gt.L-0');
    expect(params.get('order')).toBe('reference.asc');
    expect(params.get('limit')).toBe('2');
    expect(params.has('offset')).toBe(false);
  });

  test('changes only the status in a single conditional update and returns the saved application', async () => {
    const approved = { ...application, status: 'Approved' };
    const { repository, requests } = setup(Response.json([approved]));

    const result = await repository.updateStatus('L-1', 'Pending', 'Approved');

    expect(result).toEqual(approved);
    expect(requests).toHaveLength(1);
    const request = requests[0]!;
    expect(request.method).toBe('PATCH');
    expect(await request.json()).toEqual({ status: 'Approved' });
    const url = new URL(request.url);
    expect(url.searchParams.get('reference')).toBe('eq.L-1');
    expect(url.searchParams.get('status')).toBe('eq.Pending');
    expect(request.headers.get('prefer')).toContain('return=representation');
  });

  test('returns undefined when the application is missing or already decided', async () => {
    const { repository } = setup(Response.json([]));
    await expect(repository.findPending('L-1')).resolves.toBeUndefined();
    await expect(repository.updateStatus('L-1', 'Pending', 'Rejected')).resolves.toBeUndefined();
  });

  test('propagates database failures instead of reporting an empty queue or a stale decision', async () => {
    const { repository } = setup(Response.json({ message: 'Permission denied' }, { status: 403 }));
    await expect(repository.listByStatus('Pending')).rejects.toMatchObject({ message: 'Permission denied' });
    await expect(repository.updateStatus('L-1', 'Pending', 'Rejected')).rejects.toMatchObject({ message: 'Permission denied' });
  });
});
