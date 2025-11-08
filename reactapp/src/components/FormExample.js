import React, { useState } from 'react'
function FormExample() {
  const [formData, setFormData] = useState({ name: '', email: '' })
  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value })
  const handleSubmit = e => {
    e.preventDefault()
    alert(`Submitted: ${formData.name}, ${formData.email}`)
  }
  return (
    <div>
      <h3>Form Example</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
export default FormExample
