//nhost import kiya
const { NhostClient } = require('@nhost/nhost-js');

const nhost = new NhostClient({
  subdomain: process.env.NHOST_SUBDOMAIN, //domain name
  region: process.env.NHOST_REGION, //region env se
});

module.exports = nhost; //isse export kiya ,isse script.js main import kar sake
