// ===================== ANALYZE FUNCTION =====================
async function analyze() {
  const messageInput = document.getElementById("message");
  const resultDiv = document.getElementById("result");

  if (!messageInput || !resultDiv) return;

  const message = messageInput.value.trim();

  if (!message) {
    alert("Please enter a message");
    return;
  }

  try {
    resultDiv.innerHTML = "<p>Analyzing...</p>";

    const res = await fetch("http://localhost:5000/tickets/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      throw new Error("API failed");
    }

    const data = await res.json();

    console.log("API Response:", data);

    resultDiv.innerHTML = `
      <div style="
        background: linear-gradient(135deg, #1e1e1e, #2c2c2c);
        padding: 20px;
        border-radius: 12px;
        color: white;
        margin-top: 15px;
        box-shadow: 0 0 12px rgba(0,255,150,0.15);
      ">
        <h3 style="margin-bottom:10px;">AI Analysis</h3>
        <p><b>Category:</b> ${data.category || "N/A"}</p>
        <p><b>Priority:</b> ${data.priority || "N/A"}</p>
        <p><b>Urgent:</b> ${data.urgency ? "🚨 Yes" : "No"}</p>
        <p><b>Confidence:</b> ${
          data.confidence
            ? (data.confidence * 100).toFixed(1) + "%"
            : "N/A"
        }</p>
        <p><b>Keywords:</b> ${
          Array.isArray(data.keywords)
            ? data.keywords.join(", ")
            : "N/A"
        }</p>
      </div>
    `;
  } catch (error) {
    console.error("Error:", error);
    resultDiv.innerHTML = "<p style='color:red;'>Something went wrong!</p>";
  }
}

// ===================== LOAD TICKETS =====================
async function loadTickets(filter = "all") {
  try {
    const container = document.getElementById("ticketsList");
    if (!container) return;

    container.innerHTML = "<p>Loading tickets...</p>";

    const res = await fetch("http://localhost:5000/tickets");

    if (!res.ok) {
      throw new Error("Failed to fetch tickets");
    }

    const data = await res.json();

    container.innerHTML = "";

    // ================= FILTER LOGIC =================
    let filtered = Array.isArray(data) ? data : [];

    if (filter === "P1") {
      filtered = filtered.filter(t => t.priority === "P1");
    } else if (filter === "urgent") {
      filtered = filtered.filter(t => t.urgency === true);
    }

    // ================= STATS =================
    showStats(filtered);

    if (filtered.length === 0) {
      container.innerHTML = "<p>No tickets found</p>";
      return;
    }

    // ================= CREATE CARDS =================
    filtered.forEach(ticket => {
      const div = document.createElement("div");

      // 🎨 CARD STYLE
      div.style.background = "linear-gradient(135deg, #1e1e1e, #2c2c2c)";
      div.style.padding = "15px";
      div.style.margin = "15px 0";
      div.style.borderRadius = "12px";
      div.style.color = "white";
      div.style.textAlign = "left";

      // 🎯 PRIORITY BORDER
      div.style.borderLeft =
        ticket.priority === "P1"
          ? "6px solid red"
          : "6px solid orange";

      // ✨ EFFECTS
      div.style.boxShadow = "0 0 10px rgba(0,255,150,0.15)";
      div.style.transition = "0.3s ease";

      div.onmouseover = () => {
        div.style.transform = "scale(1.02)";
      };

      div.onmouseout = () => {
        div.style.transform = "scale(1)";
      };

      // 🧠 CONTENT
      div.innerHTML = `
        <p style="font-size:16px;"><b>${ticket.message || "No message"}</b></p>
        <p>Category: <b>${ticket.category || "N/A"}</b></p>
        <p>Priority: <b>${ticket.priority || "N/A"}</b></p>
        <p>Urgent: ${ticket.urgency ? "🚨 Yes" : "No"}</p>
        <p style="font-size: 12px; color: #aaa;">
          ${
            ticket.createdAt
              ? new Date(ticket.createdAt).toLocaleString()
              : ""
          }
        </p>
      `;

      container.appendChild(div);
    });
  } catch (err) {
    console.error("Error loading tickets:", err);

    const container = document.getElementById("ticketsList");
    if (container) {
      container.innerHTML =
        "<p style='color:red;'>Failed to load tickets</p>";
    }
  }
}

// ===================== STATS =====================
function showStats(data) {
  const statsDiv = document.getElementById("stats");
  if (!statsDiv) return;

  const safeData = Array.isArray(data) ? data : [];

  const total = safeData.length;
  const urgent = safeData.filter(t => t.urgency).length;
  const p1 = safeData.filter(t => t.priority === "P1").length;

  statsDiv.innerHTML = `
    <div style="
      display:flex;
      gap:20px;
      margin:15px 0;
      color:white;
    ">
      <div>Total: <b>${total}</b></div>
      <div>P1: <b>${p1}</b></div>
      <div>Urgent: <b>${urgent}</b></div>
    </div>
  `;
}