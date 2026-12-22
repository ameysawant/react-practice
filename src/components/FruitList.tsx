// create a fruitlist. add fruit from input field and add it to the list and also remove the added fruit.

import { useState } from "react";

const FruitList = () => {
  const [inputValue, setInputValue] = useState<string>("");
  const [fruits, setFruits] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue === "") {
      console.log("input value is required");
    } else {
      setFruits((prev) => {
        return [...prev, inputValue];
      });
      setInputValue("");
    }
  };

  const handleRemove = (idx: number) => {
    setFruits((prev) => {
      return prev.filter((item, index) => index !== idx);
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="add fruit"
          value={inputValue}
          onChange={handleChange}
        />
        <button type="submit">add fruit</button>
      </form>

      <ul>
        {fruits.length > 0 ? (
          fruits.map((item, index) => {
            return (
              <li key={index}>
                {item} <button onClick={() => handleRemove(index)}>x</button>
              </li>
            );
          })
        ) : (
          <h2>fruits not found</h2>
        )}
      </ul>
    </>
  );
};
export default FruitList;
