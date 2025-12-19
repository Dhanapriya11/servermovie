// PaymentService: placeholder for integrating a payment provider
module.exports = {
  async initiatePayment({ amount, currency = 'INR', provider = 'dummy', bookingIntentId }) {
    // return a clientSecret or checkout URL depending on provider
    return { provider, clientSecret: `dummy_cs_${bookingIntentId}`, amount, currency };
  },

  async handleWebhook({ provider, payload, signature }) {
    // validate signature and update payment status
    return { ok: true };
  },
};
