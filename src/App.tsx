import { useCallback, useRef, useState, memo } from "react";

import "./App.css";

type FormValues = {
  email: string;
  password: string;
};

type FormErrors = {
  email?: string;
  password?: string;
};

type TextInputProps = {
  id: keyof FormValues;
  label: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

// const TextInput = ({
//   id,
//   label,
//   value,
//   error,
//   onChange,
// }: TextInputProps) => {
//   console.log(`${label} rendered`);
//
//   return (
//     <div className="flex flex-col gap-1">
//       <label htmlFor={id} className="text-sm font-medium">
//         {label}
//       </label>
//       <input
//         id={id}
//         value={value}
//         onChange={onChange}
//         className={`border p-2 rounded outline-none focus:ring-2
//           ${error ? "border-red-500 focus:ring-red-300" : "border-green-500 focus:ring-green-300"}
//         `}
//       />
//       {error && (
//         <span className="text-red-500 text-xs">{error}</span>
//       )}
//     </div>
//   );
// };

function App() {
  /** uncontrolled form */
  const emailRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [isVisible, setIsVisible] = useState(true);

  const handleUncontrolledSubmit = () => {
    alert(`Email (uncontrolled): ${emailRef.current?.value} \n Email (controlled): ${email}`);
  };

  /** controlled form */
  // const [values, setValues] = useState<FormValues>({
  //   email: "",
  //   password: "",
  // });
  // const [isSubmitEnabled, setIsSubmitEnabled] = useState<boolean>(true);

  // const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setValues((v) => ({
  //     ...v,
  //     [e.target.id]: e.target.value,
  //   }));
  // };

  /** remember func signature */
  // const handleValueChange = useCallback(
  //   (e: React.ChangeEvent<HTMLInputElement>) => {
  //     const { id, value } = e.target;
  //     console.log(id, value, values);
  //
  //     setValues((v) => ({
  //       ...v,
  //       [id]: value,
  //     }));
  //   },
  //   []
  // );

  // const errors: FormErrors = {
  //   email: values.email.includes("@")
  //     ? undefined
  //     : "Email must contain @",
  //   password:
  //     values.password.length >= 6
  //       ? undefined
  //       : "Password must be at least 6 characters",
  // };

  // const isValid = !errors.email && !errors.password;

  /** form handler */
  // const handleSubmit = (e: React.FormEvent) => {
  //   // e.preventDefault();
  //
  //   if (!isValid) {
  //     setIsSubmitEnabled(false);
  //     return;
  //   }
  //
  //   alert(
  //     `Submitting:\nEmail: ${values.email}\nPassword: ${values.password}`
  //   );
  // };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      {/* uncontrolled form */}

      <div className="flex flex-col gap-2 w-80">
        {isVisible && (
          <input
            ref={emailRef}
            className="border p-2 rounded"
            placeholder="Email (uncontrolled)"
          />
        )}
        {isVisible && (
          <input
            value={email}
            className="border p-2 rounded"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (controlled)"
          />
        )}
        <button
          onClick={handleUncontrolledSubmit}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Submit
        </button>

        <button
          onClick={() => setIsVisible(!isVisible)}
          className="mb-4 bg-gray-200 px-4 py-2 rounded"
        >
          {isVisible ? "Hide" : "Show"}
        </button>
        <div className="mt-4 text-sm">
          <div>Controlled value: {email}</div>
          <div>
            Uncontrolled value: {emailRef.current?.value ?? "(unknown)"}
          </div>
        </div>
      </div>

      {/* controlled form */}

      {/*<form*/}
      {/*  onSubmit={handleSubmit}*/}
      {/*  className="flex flex-col gap-3 w-80 bg-white p-6 rounded shadow"*/}
      {/*>*/}
      {/*  <div className="flex flex-col gap-1">*/}
      {/*    <label htmlFor="email" className="text-sm font-medium">*/}
      {/*      Email*/}
      {/*    </label>*/}
      {/*    <input*/}
      {/*      id="email"*/}
      {/*      value={values.email}*/}
      {/*      onChange={handleValueChange}*/}
      {/*      className={`border p-2 rounded outline-none focus:ring-2*/}
      {/*        ${*/}
      {/*        errors.email*/}
      {/*          ? "border-red-500 focus:ring-red-300"*/}
      {/*          : "border-green-500 focus:ring-green-300"*/}
      {/*      }*/}
      {/*      `}*/}
      {/*    />*/}
      {/*    {errors.email && (*/}
      {/*      <span className="text-red-500 text-xs">*/}
      {/*        {errors.email}*/}
      {/*      </span>*/}
      {/*    )}*/}
      {/*  </div>*/}

      {/*  <div className="flex flex-col gap-1">*/}
      {/*    <label htmlFor="password" className="text-sm font-medium">*/}
      {/*      Password*/}
      {/*    </label>*/}
      {/*    <input*/}
      {/*      id="password"*/}
      {/*      type="password"*/}
      {/*      value={values.password}*/}
      {/*      onChange={handleValueChange}*/}
      {/*      className={`border p-2 rounded outline-none focus:ring-2*/}
      {/*        ${*/}
      {/*        errors.password*/}
      {/*          ? "border-red-500 focus:ring-red-300"*/}
      {/*          : "border-green-500 focus:ring-green-300"*/}
      {/*      }*/}
      {/*      `}*/}
      {/*    />*/}
      {/*    {errors.password && (*/}
      {/*      <span className="text-red-500 text-xs">*/}
      {/*        {errors.password}*/}
      {/*      </span>*/}
      {/*    )}*/}
      {/*  </div>*/}

      {/*  <button*/}
      {/*    type="submit"*/}
      {/*    disabled={!isSubmitEnabled}*/}
      {/*    className="bg-blue-500 text-white p-2 rounded disabled:bg-gray-400"*/}
      {/*  >*/}
      {/*    Submit*/}
      {/*  </button>*/}
      {/*</form>*/}
    </div>
  );
}

export default App;
