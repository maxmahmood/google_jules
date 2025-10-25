// A mock timesheet database
const timesheet = {
  userId: 1,
  entries: [],
};

export const clockIn = (userId) => {
  return new Promise((resolve, reject) => {
    const now = new Date();
    const lastEntry = timesheet.entries[timesheet.entries.length - 1];

    if (lastEntry && !lastEntry.clockOut) {
      reject('You must clock out before clocking in again.');
    } else {
      const newEntry = {
        clockIn: now,
        clockOut: null,
      };
      timesheet.entries.push(newEntry);
      resolve(newEntry);
    }
  });
};

export const clockOut = (userId) => {
  return new Promise((resolve, reject) => {
    const now = new Date();
    const lastEntry = timesheet.entries[timesheet.entries.length - 1];

    if (!lastEntry || lastEntry.clockOut) {
      reject('You must clock in before clocking out.');
    } else {
      lastEntry.clockOut = now;
      resolve(lastEntry);
    }
  });
};

export const getTimesheet = (userId) => {
  return new Promise((resolve) => {
    resolve(timesheet);
  });
};
