import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ id: null, firstName: '', lastName: '', email: '', phone: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredContacts, setFilteredContacts] = useState([]);

  useEffect(() => {
    const results = contacts.filter(contact =>
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredContacts(results);
  }, [searchTerm, contacts]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setContacts(contacts.map(contact => (contact.id === form.id ? form : contact)));
      setIsEditing(false);
    } else {
      setContacts([...contacts, { ...form, id: Date.now() }]);
    }
    setForm({ id: null, firstName: '', lastName: '', email: '', phone: '' });
  };

  const handleEdit = (contact) => {
    setIsEditing(true);
    setForm(contact);
  };

  const handleDelete = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  return (
    <div className="App">
      <h1>Телефонна книга</h1>

      <form onSubmit={handleSubmit}>
        <input type="text" name="firstName" placeholder="Ім'я" value={form.firstName} onChange={handleChange} required />
        <input type="text" name="lastName" placeholder="Прізвище" value={form.lastName} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Електронна адреса" value={form.email} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Телефон" value={form.phone} onChange={handleChange} required />
        <button type="submit">{isEditing ? 'Оновити' : 'Додати'}</button>
      </form>

      <input
        type="text"
        placeholder="Пошук за прізвищем..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Прізвище</th>
            <th>Email</th>
            <th>Телефон</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {filteredContacts.map(contact => (
            <tr key={contact.id}>
              <td>{contact.firstName}</td>
              <td>{contact.lastName}</td>
              <td>{contact.email}</td>
              <td>{contact.phone}</td>
              <td>
                <button onClick={() => handleEdit(contact)}>Редагувати</button>
                <button onClick={() => handleDelete(contact.id)}>Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
