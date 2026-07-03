const PERSON_URL = '/api/person';
const TRANSACTION_URL = '/api/transaction';

export interface Person {
  id: number;
  name: string;
  age: number;
}

export async function getPeople(): Promise<Person[]> {
  const res = await fetch(PERSON_URL);
  if (!res.ok) throw new Error('Erro ao buscar pessoas');
  return res.json();
}

export async function createPerson(person: Omit<Person, 'id'>): Promise<Person> {
  const res = await fetch(PERSON_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(person),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Erro ao criar pessoa' }));
    throw new Error(err.error || 'Erro ao criar pessoa');
  }
  return res.json();
}

export async function updatePerson(person: Person): Promise<Person> {
  const res = await fetch(`${PERSON_URL}/${person.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(person),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Erro ao atualizar pessoa' }));
    throw new Error(err.error || 'Erro ao atualizar pessoa');
  }
  return res.json();
}

export interface PersonTotals {
  personId: number;
  name: string;
  age: number;
  totalRevenue: number;
  totalExpense: number;
  balance: number;
}

export interface OverallTotals {
  totalRevenue: number;
  totalExpense: number;
  balance: number;
}

export interface PersonTotalsResponse {
  people: PersonTotals[];
  overall: OverallTotals;
}

export async function getPersonTotals(): Promise<PersonTotalsResponse> {
  const res = await fetch(`${PERSON_URL}/totals`);
  if (!res.ok) throw new Error('Erro ao buscar totais');
  return res.json();
}

export async function deletePerson(id: number): Promise<void> {
  const res = await fetch(`${PERSON_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erro ao excluir pessoa');
}

export type TransactionType = 'Revenue' | 'Expense';

export interface Transaction {
  id: number;
  description: string;
  value: number;
  type: TransactionType;
  personId: number;
  person?: Person;
}

export async function getTransactions(): Promise<Transaction[]> {
  const res = await fetch(TRANSACTION_URL);
  if (!res.ok) throw new Error('Erro ao buscar transações');
  return res.json();
}

export async function createTransaction(
  transaction: Omit<Transaction, 'id' | 'person'>
): Promise<Transaction> {
  const res = await fetch(TRANSACTION_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Erro ao criar transação' }));
    throw new Error(err.error || 'Erro ao criar transação');
  }
  return res.json();
}

export async function updateTransaction(transaction: Transaction): Promise<Transaction> {
  const res = await fetch(`${TRANSACTION_URL}/${transaction.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Erro ao atualizar transação' }));
    throw new Error(err.error || 'Erro ao atualizar transação');
  }
  return res.json();
}

export async function deleteTransaction(id: number): Promise<void> {
  const res = await fetch(`${TRANSACTION_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erro ao excluir transação');
}
