"use client";

import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormInput } from "./FormInput";

export function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <FormInput
      {...props}
      type={visible ? "text" : "password"}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="sacred-focus cursor-pointer rounded-md p-1 text-mist transition-colors hover:text-chalk"
        >
          {visible ? (
            <EyeOff className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Eye className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      }
    />
  );
}
