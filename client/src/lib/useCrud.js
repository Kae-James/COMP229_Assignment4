import { useCallback, useEffect, useState } from 'react';

// State management for a list of records loaded from the backend
export default function useCrud(api) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try { setItems(await api.list()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [api]);

  useEffect(() => { load(); }, [load]);

  const run = async (fn) => {
    setError('');
    try { await fn(); await load(); return true; }
    catch (err) { setError(err.message); return false; }
  };

  return {
    items, loading, error, setError, reload: load,
    create:    (item)     => run(() => api.create(item)),
    update:    (id, item) => run(() => api.update(id, item)),
    remove:    (id)       => run(() => api.remove(id)),
    removeAll: ()         => run(() => api.removeAll())
  };
}
