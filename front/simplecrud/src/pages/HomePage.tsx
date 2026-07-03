import { useState } from 'react';
import PersonForm from '../components/PersonForm';
import PersonList from '../components/PersonList';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import TotalsTable from '../components/TotalsTable';
import type { Person, Transaction } from '../services/api';

export default function HomePage() {
  const [refreshPerson, setRefreshPerson] = useState(0);
  const [refreshTransaction, setRefreshTransaction] = useState(0);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  function handlePersonChange() {
    setEditingPerson(null);
    setRefreshPerson((prev) => prev + 1);
  }

  function handleTransactionChange() {
    setEditingTransaction(null);
    setRefreshTransaction((prev) => prev + 1);
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Administrador De Receitas</h1>

      <div className="row mb-5">
        <div className="col-md-5">
          <div className="card p-3">
            <h5>{editingPerson ? 'Editar Pessoa' : 'Nova Pessoa'}</h5>
            <PersonForm
              onCreated={handlePersonChange}
              editingPerson={editingPerson}
              onCancelEdit={() => setEditingPerson(null)}
            />
          </div>
        </div>
        <div className="col-md-7">
          <PersonList
            refresh={refreshPerson}
            onDeleted={handlePersonChange}
            onEdit={setEditingPerson}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-5">
          <div className="card p-3">
            <h5>{editingTransaction ? 'Editar Transação' : 'Nova Transação'}</h5>
            <TransactionForm
              onCreated={handleTransactionChange}
              personRefresh={refreshPerson}
              editingTransaction={editingTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          </div>
        </div>
        <div className="col-md-7">
          <TransactionList
            refresh={refreshTransaction}
            onDeleted={handleTransactionChange}
            onEdit={setEditingTransaction}
          />
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12">
          <div className="card p-3">
            <h5>Totais por Pessoa</h5>
            <TotalsTable refresh={refreshPerson + refreshTransaction} />
          </div>
        </div>
      </div>
    </div>
  );
}
