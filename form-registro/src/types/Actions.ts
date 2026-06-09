export type FormState = {
  nombre: string;
  email: string;
  password: string;
  confirmarPassword: string;
  errors: {
    nombre: string;
    email: string;
    password: string;
    confirmarPassword: string;
  };
};

export type FormAction =
  | { type: "SET_FIELD"; payload: { field: keyof FormState; value: string } }
  | { type: "SET_ERROR"; payload: {field: keyof FormState["errors"]; error: string;}}
  | { type: "CLEAR_ERRORS" }
  | { type: "RESET" };