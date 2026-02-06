async function load() {
  const params = new URLSearchParams(window.location.search);
  const url = params.get("url");

  if (!url) {
    document.getElementById("output").textContent = "Missing ?url= parameter";
    return;
  }

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "text/html"
      }
    });

    const text = await response.text();
    document.getElementById("output").textContent = text;
  } catch (e) {
    document.getElementById("output").textContent = "Error: " + e;
  }
}

load();
