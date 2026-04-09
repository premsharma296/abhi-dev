import { getEnv } from "./env.server-ZY72TWmb.js";
function getKitAuth() {
  const env = getEnv();
  return { apiSecret: env.KIT_API_SECRET, apiKey: env.KIT_API_KEY };
}
async function getKitSubscriber(email) {
  const { apiSecret } = getKitAuth();
  const url = new URL("https://api.kit.com/v3/subscribers");
  url.searchParams.set("api_secret", apiSecret);
  url.searchParams.set("email_address", email);
  const resp = await fetch(url.toString());
  const json = await resp.json();
  const { subscribers: [subscriber = { state: "inactive" }] = [] } = json;
  return subscriber.state === "active" ? subscriber : null;
}
async function getKitSubscriberTags(subscriberId) {
  const { apiSecret } = getKitAuth();
  const url = new URL(`https://api.kit.com/v3/subscribers/${subscriberId}/tags`);
  url.searchParams.set("api_secret", apiSecret);
  const resp = await fetch(url.toString());
  const json = await resp.json();
  return json.tags;
}
async function ensureSubscriber({
  email,
  firstName
}) {
  let subscriber = await getKitSubscriber(email);
  if (!subscriber) {
    subscriber = await addSubscriberToForm({
      email,
      firstName,
      kitFormId: "2500372"
    });
  }
  return subscriber;
}
async function addSubscriberToForm({
  email,
  firstName,
  kitFormId
}) {
  const { apiKey, apiSecret } = getKitAuth();
  const subscriberData = {
    api_key: apiKey,
    api_secret: apiSecret,
    first_name: firstName,
    email
  };
  const response = await fetch(
    `https://api.kit.com/v3/forms/${kitFormId}/subscribe`,
    {
      method: "POST",
      body: JSON.stringify(subscriberData),
      headers: { "Content-Type": "application/json" }
    }
  );
  const json = await response.json();
  return json.subscription.subscriber;
}
async function addTagToSubscriber({
  email,
  firstName,
  kitTagId
}) {
  await ensureSubscriber({ email, firstName });
  const { apiKey, apiSecret } = getKitAuth();
  const subscriberData = {
    api_key: apiKey,
    api_secret: apiSecret,
    first_name: firstName,
    email
  };
  const subscribeUrl = `https://api.kit.com/v3/tags/${kitTagId}/subscribe`;
  const response = await fetch(subscribeUrl, {
    method: "POST",
    body: JSON.stringify(subscriberData),
    headers: {
      "Content-Type": "application/json"
    }
  });
  const json = await response.json();
  return json.subscription.subscriber;
}
async function tagKCDSiteSubscriber({
  email,
  firstName,
  fields
}) {
  const subscriber = await getKitSubscriber(email);
  const kcdTagId = "2466369";
  const kcdSiteForm = "2393887";
  const { apiKey, apiSecret } = getKitAuth();
  const subscriberData = {
    api_key: apiKey,
    api_secret: apiSecret,
    first_name: firstName,
    email,
    fields
  };
  const subscribeUrl = subscriber ? `https://api.kit.com/v3/tags/${kcdTagId}/subscribe` : `https://api.kit.com/v3/forms/${kcdSiteForm}/subscribe`;
  const updatedRes = await fetch(subscribeUrl, {
    method: "POST",
    body: JSON.stringify(subscriberData),
    headers: {
      "Content-Type": "application/json"
    }
  });
  const updatedJson = await updatedRes.json();
  return updatedJson.subscription.subscriber;
}
export {
  getKitSubscriberTags as a,
  addSubscriberToForm as b,
  addTagToSubscriber as c,
  getKitSubscriber as g,
  tagKCDSiteSubscriber as t
};
//# sourceMappingURL=kit.server-DZL11c9X.js.map
