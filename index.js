const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Root test
app.get("/", (req, res) => {
  res.send("Server is running");
});

// ✅ GET /health (OUTSIDE bfhl)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP"
  });
});

// POST /bfhl
app.post("/bfhl", async (req, res) => {
  const body = req.body;
  const key = Object.keys(body)[0];

  // Fibonacci
  if (key === "fibonacci") {
    const n = body.fibonacci;
    let fib = [];

    if (n >= 1) fib.push(0);
    if (n >= 2) fib.push(1);

    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 1] + fib[i - 2]);
    }

    return res.json({
      is_success: true,
      official_email: "charushi1557.be23@chitkara.edu.in",
      data: fib
    });
  }

  // Prime
  if (key === "prime") {
    const arr = body.prime;

    const isPrime = (num) => {
      if (num < 2) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    };

    return res.json({
      is_success: true,
      official_email: "charushi1557.be23@chitkara.edu.in",
      data: arr.filter(isPrime)
    });
  }

  // LCM
  if (key === "lcm") {
    const arr = body.lcm;

    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    const lcm = (a, b) => (a * b) / gcd(a, b);

    let result = arr.reduce((a, b) => lcm(a, b));

    return res.json({
      is_success: true,
      official_email: "charushi1557.be23@chitkara.edu.in",
      data: result
    });
  }

  // HCF
  if (key === "hcf") {
    const arr = body.hcf;

    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    let result = arr.reduce((a, b) => gcd(a, b));

    return res.json({
      is_success: true,
      official_email: "charushi1557.be23@chitkara.edu.in",
      data: result
    });
  }

  // AI (mocked)
  if (key === "AI") {
    return res.json({
      is_success: true,
      official_email: "charushi1557.be23@chitkara.edu.in",
      data: `AI response to: "${body.AI}"`
    });
  }

  // Unsupported
  return res.status(400).json({
    is_success: false,
    official_email: "charushi1557.be23@chitkara.edu.in",
    data: "Unsupported key"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
