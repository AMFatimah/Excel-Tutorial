import React, { useState } from 'react';
import { createComplaint } from '../services/api';

const ComplaintForm = () => {
    const [formData, setFormData] = useState({
        user: 1, // This will be replaced with the logged-in user's ID
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createComplaint(formData);
            alert('Complaint submitted successfully!');
        } catch (error) {
            console.error('Error submitting complaint:', error);
            alert('Failed to submit complaint.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
            />
            <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
            />
            <button type="submit">Submit Complaint</button>
        </form>
    );
};

export default ComplaintForm;
