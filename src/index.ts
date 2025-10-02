import app from './app.js';
import { config } from './config/config.js';
const PORT = config.port || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
