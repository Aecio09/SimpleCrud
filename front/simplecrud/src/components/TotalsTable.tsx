import { useEffect, useState } from 'react';
import { getPersonTotals, type PersonTotalsResponse } from '../services/api';

interface Props {
  refresh: number;
}

export default function TotalsTable({ refresh }: Props) {
  const [data, setData] = useState<PersonTotalsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getPersonTotals()
      .then(setData)
      .catch(() => setError('Erro ao carregar totais'))
      .finally(() => setLoading(false));
  }, [refresh]);

  if (loading) return <p className="text-center">Carregando...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!data || data.people.length === 0) return <p className="text-center">Nenhuma pessoa cadastrada.</p>;

  return (
    <table className="table table-bordered">
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Idade</th>
          <th>Total Receitas</th>
          <th>Total Despesas</th>
          <th>Saldo</th>
        </tr>
      </thead>
      <tbody>
        {data.people.map((p) => (
          <tr key={p.personId}>
            <td>{p.personId}</td>
            <td>{p.name}</td>
            <td>{p.age}</td>
            <td className="text-success">R$ {p.totalRevenue.toFixed(2)}</td>
            <td className="text-danger">R$ {p.totalExpense.toFixed(2)}</td>
            <td className={p.balance >= 0 ? 'text-success' : 'text-danger'}>
              R$ {p.balance.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot className="table-secondary fw-bold">
        <tr>
          <td colSpan={3} className="text-end">Totais Gerais</td>
          <td className="text-success">R$ {data.overall.totalRevenue.toFixed(2)}</td>
          <td className="text-danger">R$ {data.overall.totalExpense.toFixed(2)}</td>
          <td className={data.overall.balance >= 0 ? 'text-success' : 'text-danger'}>
            R$ {data.overall.balance.toFixed(2)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
