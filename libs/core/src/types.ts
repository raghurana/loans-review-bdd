export type LoanApplication = Readonly<{
  reference: string;
  status: string;
  applicant: string;
  amount: number;
}>;

export type Decision = 'Approved' | 'Rejected';
export type DecideApplication = (reference: string, status: Decision) => Promise<LoanApplication>;
export type PendingApplication = Pick<LoanApplication, 'reference' | 'applicant' | 'amount'> & { open: () => LoanApplication };
export type Page<T> = { items: readonly T[]; nextCursor?: string };
export type ListPending = (cursor?: string, limit?: number) => Promise<Page<PendingApplication>>;
