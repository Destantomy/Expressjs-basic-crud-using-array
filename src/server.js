const express = require('express');
const app = express();
const port = 3000;

// routers
const productRoute = require('./routes/route');

app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
})

// routing
app.use('/api', productRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
