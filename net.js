// Kleine laag om MQTT heen: verbinden, abonneren, versturen.
function verbind(code, brokerIdx, opties) {
  const url = BROKERS[brokerIdx] || BROKERS[0];
  const connect = mqtt.connect || (mqtt.default && mqtt.default.connect);
  const client = connect(url, {
    clientId: "aq-" + Math.random().toString(36).slice(2, 10),
    reconnectPeriod: 2000, connectTimeout: 8000, clean: true
  });
  const base = TOPIC(code);
  client.on("connect", () => {
    client.subscribe(opties.subs.map(s => base + "/" + s), { qos: 1 });
    opties.status && opties.status(true);
    opties.onConnect && opties.onConnect();
  });
  ["close", "offline", "error"].forEach(e => client.on(e, () => opties.status && opties.status(false)));
  client.on("message", (topic, payload) => {
    let data; try { data = JSON.parse(payload.toString()); } catch (e) { return; }
    opties.onMessage(topic.slice(base.length + 1), data);
  });
  return {
    stuur(sub, data, retain) { client.publish(base + "/" + sub, JSON.stringify(data), { qos: 1, retain: !!retain }); },
    wis(sub) { client.publish(base + "/" + sub, "", { qos: 1, retain: true }); }
  };
}
