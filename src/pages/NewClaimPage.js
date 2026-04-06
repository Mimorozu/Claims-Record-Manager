import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClaims } from '../context/ClaimsContext';
import './NewClaimPage.css';

function NewClaimPage() {

    const navigate = useNavigate(); // navigate pages with code
    const { claims, addClaim } = useClaims();

    //a form state. One object to hold all field values. keeps it tidy instead of using loads of different variables
    const [form, setForm] = useState({
        customerName: '',
        customerAddress: '',
        customerEmail: '',
        customerPhone: '',

        worktopFabricator: '',
        worktopFabricatorContact: '',

        worktopWholesalerName: '',
        worktopsWholesalerContact: '',

        issue: '',
        status: 'open',
        priority: 'medium',
        value: '',
    });

    //object to hold validation errors
    const [errors, setErrors] = useState({});

    // universal handler for input fields
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    // validate required fields before submitting
    function validate() {
        const newErrors = {};

        if (!form.customerName) newErrors.customerName = 'Customer name is required';
        if (!form.customerEmail) newErrors.customerEmail = 'Email is required';
        if (!form.customerPhone) newErrors.customerPhone = 'Phone is required';
        if (!form.worktopFabricator) newErrors.worktopFabricator = 'Fabricator is required';
        if (!form.worktopWholesalerName) newErrors.worktopWholesalerName = 'Wholesaler is required';
        if (!form.issue) newErrors.issue = 'Issue description is required';
        if (!form.value) newErrors.value = 'Claim value is required';

        return newErrors;
    }
    // function to handle submit
    function handleSubmit() {
        // run validation first
        const newErrors = validate();

        // if there are any errors, show them and stop
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }


        // generate a new unique id and reference number to apply later
        const newId = claims.length + 1;
        const newReference = `CLM-00${newId}`;
        const today = new Date().toISOString().split('T')[0];

        // build the new claim object
        const newClaim = {
            id: newId,
            reference: newReference,
            ...form,
            value: parseFloat(form.value),
            dateCreated: today,
            dateUpdated: today,
        };

        // add to context
        addClaim(newClaim);

        // redirect to claims list
        navigate('/claims');

    }

    return (
        <div className="new-claim-page">

            <div className="form-grid">

                <div className="form-card">
                    <h3>Customer Details</h3>

                    <div className="form-group">
                        <label>Customer Name *</label>
                        <input
                            name="customerName"
                            value={form.customerName}
                            onChange={handleChange}
                            placeholder="Full name"
                        />
                        {errors.customerName && <span className="field-error">{errors.customerName}</span>}
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <input
                            name="customerAddress"
                            value={form.customerAddress}
                            onChange={handleChange}
                            placeholder="Full address"
                        />
                    </div>

                    <div className="form-group">
                        <label>Email *</label>
                        <input
                            name="customerEmail"
                            type="email"
                            value={form.customerEmail}
                            onChange={handleChange}
                            placeholder="email@example.com"
                        />
                        {errors.customerEmail && <span className="field-error">{errors.customerEmail}</span>}
                    </div>

                    <div className="form-group">
                        <label>Phone *</label>
                        <input
                            name="customerPhone"
                            value={form.customerPhone}
                            onChange={handleChange}
                            placeholder="01234 567 890"
                        />
                        {errors.customerPhone && <span className="field-error">{errors.customerPhone}</span>}
                    </div>
                </div>

                <div className="form-card">
                    <h3>Fabricator Details</h3>

                    <div className="form-group">
                        <label>Fabricator Company *</label>
                        <input
                            name="worktopFabricator"
                            value={form.worktopFabricator}
                            onChange={handleChange}
                            placeholder="Company name"
                        />
                        {errors.worktopFabricator && <span className="field-error">{errors.worktopFabricator}</span>}
                    </div>

                    <div className="form-group">
                        <label>Fabricator Contact</label>
                        <input
                            name="worktopFabricatorContact"
                            value={form.worktopFabricatorContact}
                            onChange={handleChange}
                            placeholder="Contact name"
                        />
                    </div>

                    <h3 style={{ marginTop: '20px' }}>Wholesaler Details</h3>

                    <div className="form-group">
                        <label>Wholesaler Company *</label>
                        <input
                            name="worktopWholesalerName"
                            value={form.worktopWholesalerName}
                            onChange={handleChange}
                            placeholder="Company name"
                        />
                        {errors.worktopWholesalerName && <span className="field-error">{errors.worktopWholesalerName}</span>}
                    </div>

                    <div className="form-group">
                        <label>Wholesaler Contact</label>
                        <input
                            name="worktopsWholesalerContact"
                            value={form.worktopsWholesalerContact}
                            onChange={handleChange}
                            placeholder="Contact name"
                        />
                    </div>
                </div>

                <div className="form-card full-width">
                    <h3>Claim Details</h3>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Status</label>
                            <select name="status" value={form.status} onChange={handleChange}>
                                <option value="open">Open</option>
                                <option value="in-review">In Review</option>
                                <option value="resolved">Resolved</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Priority</label>
                            <select name="priority" value={form.priority} onChange={handleChange}>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Claim Value (£) *</label>
                            <input
                                name="value"
                                type="number"
                                value={form.value}
                                onChange={handleChange}
                                placeholder="0.00"
                            />
                            {errors.value && <span className="field-error">{errors.value}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Issue Description *</label>
                        <textarea
                            name="issue"
                            value={form.issue}
                            onChange={handleChange}
                            placeholder="Describe the issue in detail..."
                            rows={4}
                        />
                        {errors.issue && <span className="field-error">{errors.issue}</span>}
                    </div>

                </div>

            </div>

            <div className="form-actions">
                <button className="cancel-btn" onClick={() => navigate('/claims')}>
                    Cancel
                </button>
                <button className="submit-btn" onClick={handleSubmit}>
                    Create Claim
                </button>
            </div>

        </div>
    );
}

export default NewClaimPage;