importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyApMADgQM20LkLaGipHgIl1BYtTkXtGq6g",
  authDomain: "crmb-1d987.firebaseapp.com",
  projectId: "crmb-1d987",
  storageBucket: "crmb-1d987.firebasestorage.app",
  messagingSenderId: "814847863167",
  appId: "1:814847863167:web:681e65032fc6599bb8124a"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = (payload.notification && payload.notification.title) || "CRMB";
  const body = (payload.notification && payload.notification.body) || "";
  self.registration.showNotification(title, { body: body });
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("/"));
});
