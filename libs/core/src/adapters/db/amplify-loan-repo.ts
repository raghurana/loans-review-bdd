import type { LoanApplication } from '../../types.ts';
import { applicationPage, pageSize } from '../pagination.ts';
import type { LoanRepository } from '../../ports/loan-repository.ts';
import type { BackendClient } from '@aws-amplifygen3/backend-client-js';
import type { Database } from './database.types.ts';

const columns = 'reference,status,applicant,amount';

export const createAmplifyLoanRepository = (client: BackendClient<Database>): LoanRepository => ({
  findPending: async (reference) => {
    const { data, error } = await client.from('loan_applications').select(columns).eq('reference', reference).eq('status', 'Pending').limit(1);
    if (error) throw error;
    return data[0] ? toApplication(data[0]) : undefined;
  },
  listByStatus: async (status, cursor, limit) => {
    const size = pageSize(limit);
    const query = client.from('loan_applications').select(columns).eq('status', status);
    if (cursor !== undefined) query.gt('reference', cursor);
    const { data, error } = await query.order('reference').limit(size + 1);
    if (error) throw error;
    return applicationPage(data.map(toApplication), size);
  },
  updateStatus: async (reference, expectedStatus, status) => {
    const { data, error } = await client
      .from('loan_applications')
      .update({ status })
      .eq('reference', reference)
      .eq('status', expectedStatus)
      .select(columns);
    if (error) throw error;
    return data[0] ? toApplication(data[0]) : undefined;
  },
});

const toApplication = ({ reference, status, applicant, amount }: LoanApplication): LoanApplication => ({
  reference,
  status,
  applicant,
  amount: Number(amount),
});
