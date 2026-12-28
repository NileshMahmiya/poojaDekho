import { app } from "./src/app.js";
import connectDb from "./src/db/db.js";
connectDb()

const port = process.env.PORT || 8080;
app.listen(port,"0.0.0.0", () => {
  console.log(`server is running on ${port}`);
});


