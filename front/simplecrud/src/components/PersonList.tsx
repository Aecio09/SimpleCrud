import { useEffect, useState } from 'react';
import { getPeople, deletePerson, type Person } from '../services/api';

interface Props {
  refresh: number;
  onDeleted: () => void;
  onEdit: (person: Person) => void;
}

export default function PersonList({ refresh, onDeleted, onEdit }: Props) {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getPeople()
      .then(setPeople)
      .catch(() => setError('Erro ao carregar pessoas'))
      .finally(() => setLoading(false));
  }, [refresh]);

  async function handleDelete(id: number) {
    try {
      await deletePerson(id);
      onDeleted();
    } catch {
      setError('Erro ao excluir pessoa');
    }
  }

  if (loading) return <p className="text-center">Carregando...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Idade</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {people.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.age}</td>
            <td>
              <button
                className="btn btn-warning btn-sm me-1"
                onClick={() => onEdit(p)}
              >
                Editar
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(p.id)}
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
