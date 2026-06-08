const notifications = require("./sampleData");

function getPriorityScore(notification) {
  const timeScore = new Date(notification.timestamp).getTime();

  return notification.weight * 1000000000000 + timeScore;
}

function getTopNotifications(data, n = 10) {

  const sorted = data.sort((a, b) => {
    return getPriorityScore(b) - getPriorityScore(a);
  });

  return sorted.slice(0, n);
}

const topNotifications = getTopNotifications(notifications);

console.log("TOP PRIORITY NOTIFICATIONS\n");

topNotifications.forEach((notification, index) => {
  console.log(
    `${index + 1}. ${notification.title} | Weight: ${notification.weight}`
  );
});