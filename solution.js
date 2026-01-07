function solution(D) {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Initialize result with nulls
  const result = {
    Mon: null, Tue: null, Wed: null,
    Thu: null, Fri: null, Sat: null, Sun: null
  };

  // Step 1: Sum values per weekday
  for (const dateStr in D) {
    const date = new Date(dateStr);
    const day = dayNames[date.getUTCDay()];
    result[day] = (result[day] ?? 0) + D[dateStr];
  }

  const orderedDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Step 2: Fill missing days using mean of previous & next day
  for (let i = 0; i < orderedDays.length; i++) {
    if (result[orderedDays[i]] === null) {
      let prev = i - 1;
      let next = i + 1;

      while (prev >= 0 && result[orderedDays[prev]] === null) prev--;
      while (next < orderedDays.length && result[orderedDays[next]] === null) next++;

      result[orderedDays[i]] =
        (result[orderedDays[prev]] + result[orderedDays[next]]) / 2;
    }
  }

  return result;
}
