import axios from "axios";
import fs from "fs/promises";

interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

async function fetchAndProcessUsers() {
  try {
    const { data: users } = await axios.get<User[]>(
      "https://jsonplaceholder.typicode.com/users"
    );
    const filtered = users.filter((u) => u.email.endsWith(".biz"));
    const sorted = filtered.sort((a, b) => a.name.localeCompare(b.name));
    await fs.writeFile("data/users.json", JSON.stringify(sorted, null, 2));
    console.log("✅ Data saved to data/users.json");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

fetchAndProcessUsers();
