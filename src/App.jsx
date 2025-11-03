import React, { useState } from 'react'
import './App.css'
import { Button, TextField } from '@mui/material';


function App() {
  
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (name.trim() === "" || amount === "") return;

    const newExpense = {
      id: Date.now(),
      name,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setName("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);

  return (
    <div className='shadow p-5 rounded text-center vh-100'>
      <h1 className='p-5'>Expense Manager</h1>
        <TextField style={{width:'25%'}} id="standard-basic" label="Expense Name:" variant="standard" value={name}  onChange={(e) => setName(e.target.value)}/>
        <br />
        <TextField style={{width:'25%'}} id="standard-basic" label="Expense Amount:" variant="standard" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <br /><br />

      <Button onClick={addExpense} variant="contained" className='mb-4'>Add Expense</Button>

      <h3>Total Expense: ₹{totalExpense}</h3>

        <table className='table table-borderd w-50 text-center mt-5' style={{marginLeft:'auto', marginRight:'auto'}}>
          <thead>
            <tr>
                <th>Expense Name</th>
                <th>Expense Amount</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
          {
            expenses.map((exp) => (
            <tr>
              <td>{exp.name}</td>
              <td>{exp.amount}</td>
              <td><Button onClick={() => deleteExpense(exp.id)} variant="contained" color="error">Delete</Button></td>
            </tr>
        ))
          }
        </tbody>
        </table>

    </div>
  );
 }

export default App
