import { useEffect, useRef } from "react";

export default function RefExampleButton() {
  const inputRef = useRef<HTMLInputElement>(null);
   
  useEffect(() => {
    console.log(inputRef.current);
    inputRef.current?.focus()
  }
, []);

  return (
    <div className="flex flex-col">
      <input
        ref={inputRef}
        className="p-2 border border-gray-400 rounded"
        placeholder="I'm Here"
      />
    </div>
  );
}
