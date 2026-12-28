/* Nouvelle appli Baronne : reçoit les notifications quand l'appli est fermée. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyC_Fj5vEAbEol-yU5WlxwzSf0EqTUmcN2A',
  authDomain: 'baronne-94e51.firebaseapp.com',
  projectId: 'baronne-94e51',
  storageBucket: 'baronne-94e51.firebasestorage.app',
  messagingSenderId: '76621846390',
  appId: '1:76621846390:web:0180e5b38efbc42c554c57'
});
const messaging = firebase.messaging();

// Les messages contiennent une notification : Firebase l'affiche tout seul.
messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;
  const d = payload.data || {};
  return self.registration.showNotification(d.title || 'Baronne', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'baronne'
  });
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow('./');
  }));
});

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
