import { useEffect, useState } from 'react';
import type { bowler } from './types/bowler';

function Bowlers() {
  const [bowlers, setBowlers] = useState<bowler[]>([]);

  useEffect(() => {
    const fetchBowlers = async () => {
      try {
        const response = await fetch('https://localhost:5000/api/Bowler');

        if (!response.ok) {
          console.error('Failed to fetch bowlers', response.status, response.statusText);
          return;
        }

        const data: bowler[] = await response.json();
        setBowlers(data);
      } catch (error) {
        console.error('Error fetching bowlers', error);
      }
    };

    fetchBowlers();
  }, []);

  return (
    <>
      <h1>Bowlers</h1>
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Middle Initial</th>
            <th>Last Name</th>
            <th>Team Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((bowler, index) => (
            <tr key={index}>
              <td>{bowler.firstName}</td>
              <td>{bowler.middleInitial}</td>
              <td>{bowler.lastName}</td>
              <td>{bowler.teamName}</td>
              <td>{bowler.address}</td>
              <td>{bowler.city}</td>
              <td>{bowler.state}</td>
              <td>{bowler.zip}</td>
              <td>{bowler.phoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Bowlers;