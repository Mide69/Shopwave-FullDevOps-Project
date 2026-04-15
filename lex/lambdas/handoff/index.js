/**
 * Lex v2 fulfillment Lambda for HumanHandoff intent.
 * Sets a session attribute to trigger Amazon Connect transfer.
 */
export async function handler(event) {
  console.log(JSON.stringify({ level: "info", service: "lex-handoff", message: "Human handoff requested", timestamp: new Date().toISOString() }));

  return {
    sessionState: {
      dialogAction: { type: "Close" },
      intent: { ...event.sessionState.intent, state: "Fulfilled" },
      sessionAttributes: { handoffToAgent: "true" },
    },
    messages: [
      { contentType: "PlainText", content: "Connecting you to a live agent now. Please hold for a moment." },
    ],
  };
}
