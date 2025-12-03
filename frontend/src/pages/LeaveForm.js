import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../styles/LeaveForm.css'; // <-- fixed import path

export default function LeaveForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    userId: 1,
    leaveType: 'Paid',
    startDate: '',
    endDate: '',
    reason: '',
    attachment: null,
  });

  const [errors, setErrors] = useState({});
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Destructure the specific fields and depend on them — avoids eslint warning about 'form'
  useEffect(() => {
    const { startDate, endDate, reason } = form;
    const newErrors = {};

    if (startDate && endDate) {
      const s = new Date(startDate);
      const e = new Date(endDate);
      if (e < s) newErrors.date = 'End date cannot be before start date.';
      else {
        const diff = Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
        setDuration(diff);
      }
    } else {
      setDuration(0);
    }

    if (reason && reason.length > 500) {
      newErrors.reason = 'Reason should be 500 characters or less.';
    }

    setErrors(newErrors);
  }, [form.startDate, form.endDate, form.reason]); // keeps fine — alternatively use [startDate, endDate, reason]

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'attachment') setForm((f) => ({ ...f, attachment: files[0] }));
    else setForm((f) => ({ ...f, [name]: value }));
  };

  const canSubmit = () => {
    if (!form.startDate || !form.endDate || !form.reason) return false;
    if (Object.keys(errors).length > 0) return false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit()) {
      setErrors((prev) => ({ ...prev, submit: 'Please fix errors before submitting.' }));
      return;
    }

    setLoading(true);
    setErrors({});
    setSuccessMsg('');

    try {
      if (form.attachment) {
        const data = new FormData();
        data.append('userId', form.userId);
        data.append('leaveType', form.leaveType);
        data.append('startDate', form.startDate);
        data.append('endDate', form.endDate);
        data.append('reason', form.reason);
        data.append('attachment', form.attachment);

        await api.post('/leaves/create', data, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        await api.post('/leaves/create', {
          userId: form.userId,
          leaveType: form.leaveType,
          startDate: form.startDate,
          endDate: form.endDate,
          reason: form.reason,
        });
      }

      setSuccessMsg('Leave requested successfully.');
      setTimeout(() => navigate('/'), 900);
    } catch (err) {
      console.error('Error creating leave', err);
      setErrors({ submit: 'Failed to request leave. Try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lf-page">
      <div className="lf-card">
        <div className="lf-header">
          <div>
            <h1 className="lf-title">Request Leave</h1>
            <p className="lf-sub">Submit a leave request — your manager will be notified.</p>
          </div>
          <div className="lf-user">
            <div className="lf-balance">
              <div className="lf-balance-num">12</div>
              <div className="lf-balance-label">days left</div>
            </div>
            <div className="lf-avatar">UM</div>
          </div>
        </div>

        <form className="lf-form" onSubmit={handleSubmit} noValidate>
          <div className="lf-row">
            <div className="lf-col">
              <label className="lf-label">Leave Type</label>
              <select name="leaveType" value={form.leaveType} onChange={handleChange} className="lf-input">
                <option>Paid</option>
                <option>Sick</option>
                <option>Casual</option>
                <option>Work From Home</option>
              </select>
            </div>

            <div className="lf-col">
              <label className="lf-label">Attachment (optional)</label>
              <input type="file" name="attachment" accept="image/*,application/pdf" onChange={handleChange} className="lf-input-file" />
              <div className="lf-help">Accepted: PDF, images. Max 5MB.</div>
            </div>
          </div>

          <div className="lf-row">
            <div className="lf-col">
              <label className="lf-label">Start Date</label>
              <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className="lf-input" required />
            </div>
            <div className="lf-col">
              <label className="lf-label">End Date</label>
              <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className="lf-input" required />
            </div>
          </div>

          <div className="lf-meta">
            <div>Duration: <strong>{duration} {duration === 1 ? 'day' : 'days'}</strong></div>
            <div className="lf-meta-right">Weekdays only: <input type="checkbox" disabled /></div>
          </div>

          <div>
            <label className="lf-label">Reason</label>
            <textarea name="reason" value={form.reason} onChange={handleChange} rows={4} maxLength={500} className="lf-textarea" placeholder="Provide a short reason for your leave..." required />
            <div className="lf-row lf-row-between">
              <div className="lf-help">Keep it concise — managers read quickly.</div>
              <div className="lf-help">{form.reason.length}/500</div>
            </div>
          </div>

          {errors.date && <div className="lf-error">{errors.date}</div>}
          {errors.reason && <div className="lf-error">{errors.reason}</div>}
          {errors.submit && <div className="lf-error">{errors.submit}</div>}

          <div className="lf-actions">
            <button type="submit" className={`lf-btn ${canSubmit() && !loading ? '' : 'lf-btn-disabled'}`} disabled={!canSubmit() || loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>

            <button type="button" className="lf-btn lf-btn-ghost" onClick={() => navigate('/')}>Cancel</button>

            {successMsg && <div className="lf-success">{successMsg}</div>}
          </div>
        </form>

        <div className="lf-footer">Tip: Attach a medical certificate for sick leave to speed approval.</div>
      </div>
    </div>
  );
}
