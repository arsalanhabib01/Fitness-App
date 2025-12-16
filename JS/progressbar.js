// Load the progress bar HTML into the container
fetch('HTML/progressbar.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('progressContainer').innerHTML = html;
  });

// Fetch progress data from the API
fetch('../api/progress.json')
  .then(res => res.json())
  .then(data => {
    const progress = Math.max(0, Math.min(100, data.progress));
    //const progress = data.progress;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('progressText').textContent = progress + '%';
  });

