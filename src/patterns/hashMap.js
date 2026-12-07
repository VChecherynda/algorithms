// Condition: Hash map is when we save and retrieve data by key
//
// Task: Return how many alerts there are for each severity.
//
// alerts
// id   severity
// a1   high
// a2   low
// a3   high
// a4   medium
// a5   high
// a6   low
//
// Key words: how many alerts ... for each severity
//
// Flow: [{ id: 'a1', severity: 'high', ... }] -> { [severity]: Number }

function countAlertsBySeverity(alerts) {
  return alerts.reduce((acc, a) => {
    acc[a.severity] = (acc[a.severity] ?? 0) + 1;
    return acc;
  }, {});
}

console.log(
  countAlertsBySeverity([
    { id: "a1", severity: "high" },
    { id: "a2", severity: "low" },
    { id: "a3", severity: "high" },
    { id: "a4", severity: "medium" },
    { id: "a5", severity: "high" },
    { id: "a6", severity: "low" },
  ]),
);
