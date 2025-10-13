import "./App.css";

const colors = {
  red: "#ff1200",
  blue: "#2C2E33",
};

const name = "Eusebiu";

const sayHello = () => {
  alert("Hello");
};

const greet = (name: string) => {
  alert(`Hello ${name}`);
};

const dexOnline = "https://dexonline.ro";

function App() {
  return (
    <div className="flex justify-center items-center w-screen h-screen text-center">
      <a className="visited:text-?" href="https://google.com">
        Words.
      </a>
    </div>
  );
}

export default App;
