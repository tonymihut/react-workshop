// import { useEffect, useState } from "react";
import "./App.css";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
const url = "https://jsonplaceholder.typicode.com/users";

type User = {
  name: string;
  email: string;
};

const queryClient = new QueryClient();

async function getData() {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Oops");
  }

  const data = await res.json();

  return data;
}

function UserList() {
  const { data, isLoading } = useQuery<User[]>({
    queryKey: ["allUsers"],
    queryFn: getData,
  });
  // const [data, setData] = useState<User[]>([]);
  // const [isLoading, setIsLoading] = useState(false);
  //
  // async function load() {
  //   setIsLoading(true);
  //   try {
  //     const result = await getData();
  //
  //     console.log(result);
  //     setData(result);
  //   } catch (e) {
  //     console.log(e);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }
  //
  // useEffect(() => {
  //   load();
  // }, []);

  return (
    <div className="flex flex-col items-center justify-center">
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        data?.map((entry) => (
          <span key={entry.email}>
            {entry.name} - {entry.email}
          </span>
        ))
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserList />
    </QueryClientProvider>
  );
}

export default App;
