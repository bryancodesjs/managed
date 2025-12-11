import { useState } from "react";
import { cn } from "~/lib/utils";
import type { FormType } from "~/types";

export default function FormLogger({
  formValues,
}: {
  formValues: FormType | null;
}) {
  const keys = formValues ? Array.of(Object.keys(formValues)) : [[]];
  // console.log(keys)

  return (
    <div
      className={cn(
        " w-full max-w-[280px] bg-gray-950 text-emerald-300  h-full  transition-all p-6"
      )}
    >
      <div>
        <h4>Form Values Log</h4>
        <hr />
        <br />
        <ul>
          {keys[0].map((k, index) => (
            <li className="" key={`key-${index}`}>
              {k}: <span className="text-white">{formValues[k]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
