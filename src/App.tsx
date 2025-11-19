import "./App.css";

const colors = {
  red: "red-400",
  blue: "blue-400",
};

const name = "Eusebiu";

const valid = true;

const sayHello = () => {
  if (valid) {
    alert("Hello");
  }
};

const greet = (name: string) => {
  alert(`Hello ${name}`);
};


const dexOnline = "https://dexonline.ro";

function App() {
  return (
    <div className={`flex flex-col gap-1 justify-center items-center w-screen h-screen text-center text-${colors.red}`}>
      <a className="visited:text-?" href={dexOnline}>
        Words.
      </a>
      <button onClick={sayHello}>Click me!</button>
      <button onClick={() => greet(name)}>Click me 2!</button>
      {valid ? <div>Mesajul este valid!</div> : <div>Mesajul nu este valid!</div>}
    </div>
  );
}

export default App;
