import app from './app';
import { initDatabase } from './config/database';

const PORT = process.env.PORT || 3000;

initDatabase();

app.listen(PORT, () => {
  console.log(`Server running  at http://localhost:${PORT}`);
});
