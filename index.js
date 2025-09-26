const axios = require('axios');

const ONE_SIGNAL_APP_ID = 'YOUR_APP_ID';
const ONE_SIGNAL_API_KEY = 'YOUR_REST_API_KEY';

function sendNotification() {
  axios.post('https://onesignal.com/api/v1/notifications', {
    app_id: ONE_SIGNAL_APP_ID,
    included_segments: ['All'],
    headings: { "en": "Hourly Reminder" },
    contents: { "en": "This is your hourly notification!" }
  }, {
    headers: {
      "Authorization": `Basic ${ONE_SIGNAL_API_KEY}`,
      "Content-Type": "application/json"
    }
  })
  .then(res => console.log("Notification sent"))
  .catch(err => console.error(err));
}

// Call every hour
sendNotification();
setInterval(sendNotification, 1000 * 60 * 60);
