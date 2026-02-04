const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const xml2js = require('xml2js');

const app = express();
app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
  const intent = req.body.queryResult.intent.displayName;

  if (intent === 'Show_Products') {
    fs.readFile('pro.xml', (err, data) => {
      if (err) {
        return res.json({ fulfillmentText: 'Error reading product data.' });
      }

      xml2js.parseString(data, (err, result) => {
        if (err) {
          return res.json({ fulfillmentText: 'Error parsing product data.' });
        }

        const products = result.products.product;
        const productTypes = [...new Set(products.map(p => p.type[0]))];

        const reply = `Here are our products:\n- ${productTypes.join('\n- ')}\n\nWhich one would you like?`;
        res.json({ fulfillmentText: reply });
      });
    });
  } else {
    res.json({ fulfillmentText: 'Intent not handled by webhook.' });
  }
});

app.listen(3000, () => console.log('Webhook running on port 3000'));
