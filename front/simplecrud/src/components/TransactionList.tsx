import { useEffect, useState } from 'react';
import {
  getTransactions,
  deleteTransaction,
  type Transaction,
} from '../services/api';

interface Props {
  refresh: number;
  onDeleted: () => void;
  onEdit: (transaction: Transaction) => void;
}

export default function TransactionList({ refresh, onDeleted, onEdit }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getTransactions()
      .then(setTransactions)
      .catch(() => setError('Erro ao carregar transações'))
      .finally(() => setLoading(false));
  }, [refresh]);

  async function handleDelete(id: number) {
    try {
      await deleteTransaction(id);
      onDeleted();
    } catch {
      setError('Erro ao excluir transação');
    }
  }

  if (loading) return <p className="text-center">Carregando...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Descrição</th>
          <th>Valor</th>
          <th>Tipo</th>
          <th>Pessoa</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.description}</td>
            <td>{t.value.toFixed(2)}</td>
            <td>{t.type === 'Revenue' ? 'Receita' : 'Despesa'}</td>
            <td>{t.person?.name ?? t.personId}</td>
            <td>
              <button
                className="btn btn-warning btn-sm me-1"
                onClick={() => onEdit(t)}
              >
                Editar
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(t.id)}
              >
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
