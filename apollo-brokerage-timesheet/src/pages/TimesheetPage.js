import React, { useState, useEffect } from 'react';
import { clockIn, clockOut, getTimesheet } from '../services/timesheetService';

const TimesheetPage = () => {
  const [timesheet, setTimesheet] = useState({ entries: [] });
  const [error, setError] = useState('');
  const [isClockedIn, setIsClockedIn] = useState(false);

  useEffect(() => {
    const fetchTimesheet = async () => {
      try {
        const data = await getTimesheet(1); // Mock user ID
        setTimesheet(data);
        const lastEntry = data.entries[data.entries.length - 1];
        if (lastEntry && !lastEntry.clockOut) {
          setIsClockedIn(true);
        }
      } catch (err) {
        setError('Could not fetch timesheet data.');
      }
    };
    fetchTimesheet();
  }, []);

  const handleClock = async () => {
    setError('');
    try {
      if (isClockedIn) {
        await clockOut(1); // Mock user ID
        setIsClockedIn(false);
      } else {
        await clockIn(1); // Mock user ID
        setIsClockedIn(true);
      }
      // Refresh timesheet data
      const data = await getTimesheet(1);
      setTimesheet(data);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div>
      <h2>Timesheet</h2>
      <button onClick={handleClock}>
        {isClockedIn ? 'Clock Out' : 'Clock In'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <h3>Entries</h3>
      <ul>
        {timesheet.entries.map((entry, index) => (
          <li key={index}>
            <strong>Clock In:</strong> {new Date(entry.clockIn).toLocaleString()}
            <br />
            <strong>Clock Out:</strong>{' '}
            {entry.clockOut ? new Date(entry.clockOut).toLocaleString() : 'N/A'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TimesheetPage;
