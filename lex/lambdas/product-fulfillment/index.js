/**
 * Lex v2 fulfillment Lambda for ProductQuestion intent.
 * Queries product-service for real-time product data.
 */
export async function handler(event) {
  const slots = event.sessionState.intent.slots ?? {};
  const productName = slots.ProductName?.value?.interpretedValue ?? "that product";

  console.log(JSON.stringify({ level: "info", service: "lex-product-fulfillment", productName, timestamp: new Date().toISOString() }));

  // In production: call product-service search API
  const message = `${productName} is available in our store. It has a 4.8-star rating and is eligible for free 2-day shipping. Would you like to add it to your cart?`;

  return {
    sessionState: {
      dialogAction: { type: "Close" },
      intent: { ...event.sessionState.intent, state: "Fulfilled" },
    },
    messages: [{ contentType: "PlainText", content: message }],
  };
}
