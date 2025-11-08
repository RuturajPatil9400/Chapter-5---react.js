import React from 'react'
function TableExample() {
  const students = [
    { id: 1, name: 'Adarsh', marks: 88 },
    { id: 2, name: 'Rutu', marks: 72 },
    { id: 3, name: 'Rahul', marks: 95 }
  ]
  return (
    <div>
      <h3>React Table</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default TableExample
