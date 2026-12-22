const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Rahul", salary: 30000 },
    { id: 2, name: "Priya", salary: 40000 }
];

// GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});

// PUT - Update employee
app.put('/employees/:id', (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);

    if (!emp) return res.status(404).send("Employee not found");

    emp.name = req.body.name;
    emp.salary = req.body.salary;

    res.send("Employee updated successfully");
});

// DELETE - Remove employee
app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});