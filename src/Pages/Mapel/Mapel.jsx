import React, { useEffect, useState } from 'react';

const Mapel = () => {
  const [mapel, setMapel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMapel = async () => {
      try {
        const response = await fetch('https://school.petik.or.id/api/mapel'); // replace {{URL}} with your backend URL
        const result = await response.json();

        if (response.ok && result.success) {
          setMapel(result.data);
        } else {
          setError(result.message || 'Failed to fetch data');
        }
      } catch (err) {
        setError('Error connecting to server');
      } finally {
        setLoading(false);
      }
    };

    fetchMapel();
  }, []);

  if (loading) return <p>Loading data...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Daftar Mapel</h2>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Mapel</th>
            <th>UUID</th>
            <th>Dibuat</th>
          </tr>
        </thead>
        <tbody>
          {mapel.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.uuid}</td>
              <td>{new Date(item.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Mapel;
