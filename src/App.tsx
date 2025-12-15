/**
 * Component classification
 * Containers & wrappers
 * Props
 * Nesting & composition
 */

import "./App.css";

function TheTime({ isFormatted }: { isFormatted?: boolean }) {
  const now = isFormatted ? new Date().toISOString().slice(0, -5).replace("T", " <> ") : Date.now();
  const time = `The time is ${now}`;

  return <div>{time}</div>;
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return <div className="p-4 border border-gray-200 rounded-lg bg-white shadow-lg">{children}</div>;
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3 grid-cols-3">{children}</div>;
}

type ContactCardProps = {
  avatarUrl: string;
  name: string;
  address: string;
  email?: string;
  someComponent?: React.ReactNode;
};

function ContactCard(props: ContactCardProps) {
  return (
    <Wrapper>
      <div>
        <img src={props.avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full mx-auto" />

        <h2 className="text-xl font-semibold mt-2">{props.name}</h2>
        <p className="text-gray-600">{props.address}</p>

        <div className="mt-4 text-left">
          <p>
            <strong>Email: {props.email}</strong>
          </p>
        </div>
        {props.someComponent}
      </div>
    </Wrapper>
  );
}

function App() {
  const avatarUrl =
    "https://www.sideshow.com/cdn-cgi/image/quality=90,f=auto/https://www.sideshow.com/storage/product-images/502837U/vanderstelt-studio-the-lord-of-the-rings-aragorn-art-print-silo.png";
  const name = "Aragorn";
  const address = "Minas Tirith Nr. 1";
  const email = "capo@gondor.com";

  return (
    <div className="flex justify-center items-center w-screen h-screen text-center">
      <Container>
        <ContactCard avatarUrl={avatarUrl} name={name} address={address} someComponent={<TheTime isFormatted />} />
        <Wrapper>
          <TheTime isFormatted />
        </Wrapper>
      </Container>
    </div>
  );
}

export default App;
