// ─── Interaction Tracker ───────────────────────────────
// Logs every user action with a timestamp.
// Could be extended to send to a backend / analytics service.

const _interactionLog = [];

function logInteraction(action) {
  const entry = { action, time: new Date().toISOString() };
  _interactionLog.push(entry);
  console.log('%c✿ Interaction:', 'color:#ff4d94;font-weight:bold;', action, entry.time);
}

// Expose log for debugging
window._getInteractionLog = () => _interactionLog;
