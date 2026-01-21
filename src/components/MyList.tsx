import { useState } from "react";

type MyListItem = {
  id: string;
  text: string;
};

export default function MyList() {
  const emptyList: MyListItem[] = [];
  const listWithItems: MyListItem[] = [
    { id: "a1", text: "First Item" },
    { id: "b2", text: "Second Item" },
    { id: "c3", text: "Third Item" },
  ];
  const [items, setItems] = useState<MyListItem[]>(listWithItems);

  function addItem() {
    const id = crypto.randomUUID();
    const newItem = { id, text: "New item" };
    setItems((prev) => [newItem, ...prev]); // insert at top to show why index keys would break
  }
  return (
    <div className="flex flex-col w-1/2">
      <button
        className="bg-blue-500 text-white rounded-xl p-3"
        onClick={addItem}
      >
        Add Item to the Top
      </button>
      <ul className="bg-gray-200 flex-col gap-2 my-2 p-2">
        {/* When no items */}
        {!items.length && (
          <li className="bg-white p-4 flex-1 italic">The list is empty.</li>
        )}

        {/* We have items */}
        {items.filter(item=> item !== null)
              .map((item, index) => (
          <li className="bg-white p-4 flex-1" key={item.id}>
            {`${item.text}`}
            <input
              className="bg-gray-200 ml-4 p-2"
              placeholder={`Item ${item.id}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );

  //   function addItem() {
  //     const id = crypto.randomUUID();
  //     const newItem = { id, text: "New item" };
  //     setItems((prev) => [newItem, ...prev]); // insert at top to show why index keys would break
  //   }
}
{
  /* <button className="bg-blue-500 text-white rounded-xl p-3" onClick={addItem}>
        Add Item to the Top
      </button> */
}

{
  /* <input
              className="bg-gray-200 ml-4 p-2"
              placeholder={`Item ${item.id}`}
            /> */
}
