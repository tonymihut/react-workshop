import "./App.css";

function TheTime({ isFormatted }: { isFormatted?: boolean }) {
  const now = isFormatted ? new Date().toISOString().slice(0, -5).replace("T", " <> ") : Date.now();

  return (
    <div>
      The time is <b>{now}</b>
    </div>
  );
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return <div className="p-4 border border-gray-200 rounded-lg bg-white shadow-lg">{children}</div>;
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 grid-cols-3">{children}</div>;
}

type ContactCardProps = {
  name: string;
  email: string;
  phoneNr: string;
  address: string;
  avatarUrl: string;
  jobTitle: string;
  departmentId: number;
};
function ContactCard(props: ContactCardProps) {
  return (
    <Wrapper>
      <div>
        <img src={props.avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full mx-auto" />

        <h2 className="text-xl font-semibold mt-2">{props.name}</h2>
        <p className="text-gray-600">{props.jobTitle}</p>

        <div className="mt-4 text-left">
          <p>
            <strong>Email: {props.email}</strong>
          </p>
          <p>
            <strong>Phone: {props.phoneNr}</strong>
          </p>
        </div>
      </div>
    </Wrapper>
  );
}

function App() {
  return <div className="flex justify-center items-center w-screen h-screen text-center"></div>;
}

export default App;
