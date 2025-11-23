import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { useSelector } from 'react-redux'
import { Doughnut } from 'react-chartjs-2';


export default function Home() {
  const [incidents, setIncidents] = useState([]);
  const [report, setReport] = useState([]);
  const token = useSelector((state) => state.user?.token);
  console.log(token)

  const fetchIncidents = () => {
    fetch('http://localhost:3000/incidents/all', {
      headers: {
        authorization: 'Bearer ' + token
      }
    }).then(res => res.json()).then(data => {
      setIncidents(data)
      console.log(incidents);
    }).catch(err => {
        console.error(err);
        setError("Error while fetching reports. Please try again later")
    })
  }
  const fetchReports = () => {
    fetch('http://localhost:3000/incidents/report', {
      headers: {
        authorization: 'Bearer ' + token
      }
    }).then(res => res.json()).then(data => {
        console.log(data);
        setReport(data)
    }).catch(err => {
        console.error(err);
        setError("Error while fetching reports. Please try again later")
    })
  }
  useEffect(() => {
    fetchIncidents();
    fetchReports();
  }, [])
  return (
    <div>
        <div>Home</div>
        <NavLink to="/report-incident">Report an Incident</NavLink>
        {incidents.length > 0 && (<table>
          <thead>
            <th>TITLE</th>
            <th>DESCRIPTION</th>
            <th>SEVERITY</th>
            <th>DATE OF INCIDENT</th>
          </thead>
          <tbody>
            {incidents?.map((incident, id) => (<tr>
              <td>{incident.title}</td>
              <td>{incident.description}</td>
              <td>{incident.severity}</td>
              <td>{incident.dateOfIncident}</td>
            </tr>))}
          </tbody>
        </table>)}

        <h2>Severity Report</h2>
        {report && <Doughnut data={report} />}
    </div>
  )
}
