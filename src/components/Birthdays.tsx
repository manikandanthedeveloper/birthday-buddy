import { useState } from "react";
import { BIRTHDAY_DATA } from "../data";
import type { BirthdayProps } from "../types/BirthdayProps";
import Birthday from "./Birthday";

const Birthdays = () => {
  const [birthdays, setBirthdays] = useState<BirthdayProps[]>(BIRTHDAY_DATA);

  const onClearAllHandler = () => {
    setBirthdays([]);
  }

  return (
    <div className="max-w-sm bg-white mx-auto my-8 p-5">
      <h1 className="block text-start text-[25px] mb-4">{birthdays.length} Birthdays Today</h1>
      <ul>
        {!!birthdays.length && birthdays.map((birthday: BirthdayProps) => {
          return <Birthday {...birthday} key={birthday.id} />
        })}
        <button className="px-6 py-2 mt-4 text-white text-[18px] w-full bg-pink-600 text-center" onClick={onClearAllHandler}>Clear All</button>
      </ul>
    </div >
  );
}

export default Birthdays