function showDate() {
  const now = new Date();
  const formatted = now.toLocaleString();
  document.getElementById('date').textContent = "Current Date & Time: " + formatted;
}
