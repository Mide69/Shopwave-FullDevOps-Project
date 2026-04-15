/**
 * Lex v2 fulfillment Lambda for order-related intents:
 * CheckOrderStatus, TrackPackage, InitiateReturn
 */
export async function handler(event) {
  const intentName = event.sessionState.intent.name;
  const slots = event.sessionState.intent.slots ?? {};

  console.log(JSON.stringify({ level: "info", service: "lex-order-fulfillment", intentName, timestamp: new Date().toISOString() }));

  let message;

  if (intentName === "CheckOrderStatus") {
    const orderId = slots.OrderId?.value?.interpretedValue;
    // In production: call order-service API
    message = orderId
      ? `Order ${orderId} is currently being processed and will ship within 2 business days.`
      : "I couldn't find that order. Please check your order ID and try again.";
  } else if (intentName === "TrackPackage") {
    const tracking = slots.TrackingNumber?.value?.interpretedValue;
    message = tracking
      ? `Package ${tracking} is in transit and expected to arrive tomorrow.`
      : "Please provide a valid tracking number.";
  } else if (intentName === "InitiateReturn") {
    const orderId = slots.OrderId?.value?.interpretedValue;
    message = `Return initiated for order ${orderId}. You'll receive a prepaid label within 24 hours.`;
  }

  return buildResponse(event, message ?? "I'm sorry, I couldn't process that request.");
}

/** Build a Lex v2 fulfillment response */
function buildResponse(event, message) {
  return {
    sessionState: {
      dialogAction: { type: "Close" },
      intent: { ...event.sessionState.intent, state: "Fulfilled" },
    },
    messages: [{ contentType: "PlainText", content: message }],
  };
}
