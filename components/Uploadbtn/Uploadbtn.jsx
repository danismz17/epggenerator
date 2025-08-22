'use client'
import React, { useState } from 'react';
import './Uploadbtn.css';

const Uploadbtn = () => {
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const validExtensions = ['.xml', '.xlsx'];
            const fileExtension = file.name.split('.').pop();

            if (validExtensions.includes(`.${fileExtension}`)) {
                // File is valid
                setMessage('Archivo subido correctamente');
                setMessageType('success');
                // Optionally, trigger the form submission
                // event.target.form.submit();
            } else {
                // Invalid file type
                setMessage('Formato del archivo incorrecto');
                setMessageType('error');
            }
        }
    };

    return (
        <form className="upload-form" onSubmit={(e) => e.preventDefault()}>
            <span className="upload-form-title">Sube tu Archivo XML Modificado</span>
            <label htmlFor="file-input" className="upload-drop-container">
                <input
                    type="file"
                    accept=".xml, .xlsx"
                    required
                    id="file-input"
                    onChange={handleFileChange}
                />
            </label>
            {message && (
                <p className={`upload-message ${messageType}`}>
                    {message}
                </p>
            )}
        
        </form>
    );
}

export default Uploadbtn;
