import { useEffect, useState, type FormEvent } from 'react';
import { createTransaction, updateTransaction, getPeople, type Person, type Transaction } from '../services/api';

interface Props {
  onCreated: () => void;
  personRefresh: number;
  editingTransaction?: Transaction | null;
  onCancelEdit?: () => void;
}

export default function TransactionForm({ onCreated, personRefresh, editingTransaction, onCancelEdit }: Props) {
  const [people, setPeople] = useState<Person[]>([]);
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [type, setType] = useState<'Revenue' | 'Expense'>('Expense');
  const [personId, setPersonId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getPeople()
      .then(setPeople)
      .catch(() => setError('Erro ao carregar pessoas'));
  }, [personRefresh]);

  useEffect(() => {
    if (editingTransaction) {
      setDescription(editingTransaction.description);
      setValue(String(editingTransaction.value));
      setType(editingTransaction.type);
      setPersonId(String(editingTransaction.personId));
    } else {
      setDescription('');
      setValue('');
      setType('Expense');
      setPersonId('');
    }
  }, [editingTransaction]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    try {
      if (editingTransaction) {
        await updateTransaction({
          ...editingTransaction,
          description,
          value: Number(value),
          type,
          personId: Number(personId),
        });
      } else {
        await createTransaction({
          description,
          value: Number(value),
          type,
          personId: Number(personId),
        });
      }
      setDescription('');
      setValue('');
      setType('Expense');
      setPersonId('');
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar transação');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Descrição</label>
        <input
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Valor</label>
        <input
          className="form-control"
          type="number"
          step="0.01"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Tipo</label>
        <select
          className="form-select"
          value={type}
          onChange={(e) => setType(e.target.value as 'Revenue' | 'Expense')}
        >
          <option value="Revenue">Receita</option>
          <option value="Expense">Despesa</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Pessoa</label>
        <select
          className="form-select"
          value={personId}
          onChange={(e) => setPersonId(e.target.value)}
          required
        >
          <option value="">Selecione...</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          {editingTransaction ? 'Atualizar' : 'Salvar'}
        </button>
        {editingTransaction && onCancelEdit && (
          <button className="btn btn-secondary" type="button" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
