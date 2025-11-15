import { useEffect, useState } from 'react';
import { api } from '../services/api';
import styles from './CustomerList.module.css';

type Customer = {
  id: string;
  name: string;
  email: string;
};

export function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadCustomers() {
    const res = await api.get('/customers');
    setCustomers(res.data);
    setLoading(false);
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  async function handleDelete(id: string) {
    await api.delete(`/customer/${id}`);
    loadCustomers();
  }

  if (loading) return <p className={styles.loading}>Carregando...</p>;

  return (
    <div className={styles.list}>
      {customers.map((c) => (
        <div key={c.id} className={styles.card}>
          <div>
            <h3 className={styles.name}>{c.name}</h3>
            <p className={styles.email}>{c.email}</p>
          </div>
          <button onClick={() => handleDelete(c.id)} className={styles.delete}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}
