function analyzeTicket(message) {
  const text = message.toLowerCase();

  const rules = {
    Billing: ["payment", "refund", "invoice", "charged"],
    Technical: ["error", "bug", "crash", "not working"],
    Account: ["login", "password", "account"],
    "Feature Request": ["feature", "request", "add", "improve"],
  };

  const urgencyWords = ["urgent", "asap", "immediately", "down"];

  let scores = {};
  let matchedKeywords = [];

  // Step 1: Count matches
  for (let category in rules) {
    scores[category] = 0;

    rules[category].forEach(word => {
      if (text.includes(word)) {
        scores[category]++;
        matchedKeywords.push(word);
      }
    });
  }

  // Step 2: Find best category
  let category = "Other";
  let max = 0;

  for (let key in scores) {
    if (scores[key] > max) {
      max = scores[key];
      category = key;
    }
  }

  // Step 3: Urgency
  const urgency = urgencyWords.some(word => text.includes(word));

  // Step 4: Priority
  let priority = "P3";
  if (urgency && max > 0) priority = "P1";
  else if (max > 0) priority = "P2";

  // Step 5: Confidence
  const confidence = max / 3;

  return {
    category,
    priority,
    urgency,
    keywords: matchedKeywords,
    confidence,
  };
}

module.exports = analyzeTicket;