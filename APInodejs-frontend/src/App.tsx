import { useState } from 'react';
import { CustomerForm } from './components/CustomerForm';
import { CustomerList } from './components/CustomerList';
import styles from './App.module.css';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  function refresh() {
    setRefreshKey((k) => k + 1);
  }

  return (
    <div className={styles.page}>
      <CustomerForm onCreated={refresh} />
      <CustomerList key={refreshKey} />
    </div>
  );
}

export default App;
