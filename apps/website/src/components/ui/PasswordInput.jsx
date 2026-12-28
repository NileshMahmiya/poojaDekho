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
          className="sacred-focus cursor-pointer rounded-sm p-1 text-ink-muted transition-colors hover:text-brown"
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
