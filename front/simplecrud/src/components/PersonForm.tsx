import { useEffect, useState, type FormEvent } from 'react';
import { createPerson, updatePerson, type Person } from '../services/api';

interface Props {
  onCreated: () => void;
  editingPerson?: Person | null;
  onCancelEdit?: () => void;
}

export default function PersonForm({ onCreated, editingPerson, onCancelEdit }: Props) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingPerson) {
      setName(editingPerson.name);
      setAge(String(editingPerson.age));
    } else {
      setName('');
      setAge('');
    }
  }, [editingPerson]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    try {
      if (editingPerson) {
        await updatePerson({ ...editingPerson, name, age: Number(age) });
      } else {
        await createPerson({ name, age: Number(age) });
      }
      setName('');
      setAge('');
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar pessoa');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Nome</label>
        <input
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Idade</label>
        <input
          className="form-control"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          {editingPerson ? 'Atualizar' : 'Salvar'}
        </button>
        {editingPerson && onCancelEdit && (
          <button className="btn btn-secondary" type="button" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
