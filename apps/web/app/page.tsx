
import {prismaClient} from "@repo/database/client";

export default async function Home() {
  
  const user = await prismaClient.user.findFirst()

  return (
    <div>
      <h1>Welcome to the BookMyShow Clone!</h1>
      <p>This is the home page of our application.</p>
      <p>Current user from database: {user?.username}</p>
      <p>Password of the user: {user?.password}</p>
    </div>
  );
}
