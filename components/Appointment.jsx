import { useState } from 'react';
import SectionTitle from './SectionTitle';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  department: '',
  doctor: '',
  message: ''
};

const Appointment = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: '', success: '' });

    setTimeout(() => {
      if (!form.name || !form.email || !form.phone || !form.date || !form.department || !form.doctor) {
        setStatus({ loading: false, error: 'Please fill in all required fields.', success: '' });
        return;
      }

      setStatus({ loading: false, error: '', success: 'Your appointment request has been sent successfully. Thank you!' });
      setForm(initialForm);
    }, 1200);
  };

  return (
    <section id="appointment" className="appointment section">
      <SectionTitle
        title="Appointment"
        description="Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit"
      />
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <form className="php-email-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-4 form-group">
              <input
                type="text"
                name="name"
                className="form-control"
                id="name"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4 form-group mt-3 mt-md-0">
              <input
                type="email"
                className="form-control"
                name="email"
                id="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4 form-group mt-3 mt-md-0">
              <input
                type="tel"
                className="form-control"
                name="phone"
                id="phone"
                placeholder="Your Phone"
                required
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 form-group mt-3">
              <input
                type="datetime-local"
                name="date"
                className="form-control datepicker"
                id="date"
                placeholder="Appointment Date"
                required
                value={form.date}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4 form-group mt-3">
              <select
                name="department"
                id="department"
                className="form-select"
                required
                value={form.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                <option value="Department 1">Department 1</option>
                <option value="Department 2">Department 2</option>
                <option value="Department 3">Department 3</option>
              </select>
            </div>
            <div className="col-md-4 form-group mt-3">
              <select
                name="doctor"
                id="doctor"
                className="form-select"
                required
                value={form.doctor}
                onChange={handleChange}
              >
                <option value="">Select Doctor</option>
                <option value="Doctor 1">Doctor 1</option>
                <option value="Doctor 2">Doctor 2</option>
                <option value="Doctor 3">Doctor 3</option>
              </select>
            </div>
          </div>

          <div className="form-group mt-3">
            <textarea
              className="form-control"
              name="message"
              rows="5"
              placeholder="Message (Optional)"
              value={form.message}
              onChange={handleChange}
            />
          </div>
          <div className="mt-3">
            <div className="loading" style={{ display: status.loading ? 'block' : 'none' }}>
              Loading
            </div>
            <div className="error-message">{status.error}</div>
            <div className="sent-message">{status.success}</div>
            <div className="text-center">
              <button type="submit">Make an Appointment</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Appointment;
