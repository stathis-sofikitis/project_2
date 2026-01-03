const app = require('./src/app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  // Open the browser automatically
 // const { exec } = require('child_process');
 // exec(`start http://localhost:${port}`);
});