import React, { useState } from 'react'
import { useSelector } from 'react-redux'

export default function AddIncident() {
    const token = useSelector((state) => state.user?.token.value);
    const uploadedBy = useSelector((state) => state.user?.user?.email.value);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [severity, setSeverity] = useState('low');
    const [dateOfIncident, setDateOfIncident] = useState('');
    const [files, setFiles] = useState([]);
    const [error, setError] = useState('');

    const handleFileEvents = (e) => {
        const files = Array.prototype.slice.call(e.target.files);
        setFiles(files)
    }
    const reportIncident = () => {
        console.log(title, description, severity, dateOfIncident, files);
        setError('');
        if(!title || !description || !severity)
            setError('Title, description and severity are mandatory');
        if(!error) {

            fetch('http://localhost:3000/incidents/add', {
                method: "POST",
                body: JSON.stringify({
                    title,
                    description,
                    severity,
                    dateOfIncident,
                    uploadedBy,
                    attachments: files
                }),
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer' + token
                }
            }).then(res => res.json()).then(data => {
                console.log(data);
                navigate('/')
            }).catch(err => {
                console.error(err);
                setError("Error while reporting. Please try again later")
            })
        }
    }

    return (
        <div>
            <h2>Report an Incident</h2>
            <div>
                <label htmlFor="title">Enter title</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div>
                <label htmlFor="description">Enter Description</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} />
            </div>
            <div>
                <label htmlFor="severity">Select Severity</label>
                <select value={severity} onChange={e => setSeverity(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="High">High</option>
                </select>

            </div>
            <div>
                <label htmlFor="severity">Enter Date of Occurrence</label>
                <input type="date" value={dateOfIncident} onChange={e => setDateOfIncident(e.target.value)} />
            </div>
            <div>
                <label htmlFor="">Upload Attachments</label>
                <input type="file" multiple onChange={handleFileEvents} />
            </div>
        <input type="submit" value="Report Incident" onClick={reportIncident} />
        </div>
    )
}
