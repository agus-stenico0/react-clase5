import { useReducer } from "react"
import { type FormAction } from "../types/Actions.ts"
import { type FormState } from "../types/Actions.ts";


export function Form() {
    const initialState: FormState = {
      nombre: "",
      email: "",
      password: "",
      confirmarPassword: "",
      errors: {
        nombre: '',
        email: '',
        password: '',
        confirmarPassword: '',
    }
    }

    const [form, dispatch] = useReducer((state: FormState, action: FormAction) => {
        switch (action.type) {
            case "SET_FIELD":
                return {
                    ...state,
                    [action.payload.field]: action.payload.value,
                }
            
            case "SET_ERROR":
                return {
                    ...state,
                    errors: {
                        ...state.errors,
                        [action.payload.field]: action.payload.error,
                    },
                }
            
            case "CLEAR_ERRORS":
                return {
                    ...state,
                    errors: {
                        nombre: "",
                        email: "",
                        password: "",
                        confirmarPassword: "",
                    },
                }

            case "RESET":
                return initialState;

            default:
            return state;
        }
    }, initialState)
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        dispatch({ type: "CLEAR_ERRORS" });

        let hasErrors = false;

        if (form.nombre.trim().length < 2) {
            dispatch({
                type: "SET_ERROR",
                payload: {
                    field: "nombre",
                    error: "Debe tener al menos 2 caracteres",
                },
            });
            hasErrors = true;
        }

        if(!form.email.includes('@.')) {
            dispatch({
                type: "SET_ERROR",
                payload: {
                    field: "email",
                    error: "Escribe el email correctamente"
                }
            })
        }

        if (form.password.length < 6) {
            dispatch({
                type: "SET_ERROR",
                payload: {
                    field: "password",
                    error: "La contraseña debe tener al menos 6 caracteres",
                },
            });
            hasErrors = true;
        }

        if (form.password !== form.confirmarPassword) {
            dispatch({
                type: "SET_ERROR",
                payload: {
                    field: "confirmarPassword",
                    error: "Las contraseñas no coinciden",
                },
            });
            hasErrors = true;
        }

        if (hasErrors) return;

        alert("Formulario válido");

    }
    return (
        <div className="w-full min-h-screen flex justify-center items-center">

            <form className="w-1/3 h-full p-4 rounded-xl bg-blue-400 flex flex-col items-center justify-around gap-5" onSubmit={handleSubmit}>
                <input
                    value={form.nombre}
                    onChange={(e) =>
                        dispatch({
                            type: "SET_FIELD",
                            payload: {
                                field: "nombre",
                                value: e.target.value,
                            },
                        })
                    }
                    placeholder="Nombre"
                    className="bg-white border-none p-2"
                />
                {form.errors.nombre && (
                    <p className="text-red-500">{form.errors.nombre}</p>
                )}
                <input
                    value={form.email}
                    onChange={(e) =>
                        dispatch({
                            type: "SET_FIELD",
                            payload: {
                                field: "email",
                                value: e.target.value,
                            },
                        })
                    }
                    placeholder="Email"
                    className="bg-white border-nonep p-2"
                />
                {form.errors.email && (
                    <p className="text-red-500">{form.errors.email}</p>
                )}
                <input
                    value={form.password}
                    onChange={(e) =>
                        dispatch({
                            type: "SET_FIELD",
                            payload: {
                                field: "password",
                                value: e.target.value,
                            },
                        })
                    }
                    placeholder="Contraseña"
                    className="bg-white border-none p-2"
                />
                {form.errors.password && (
                    <p className="text-red-500">{form.errors.password}</p>
                )}
                <input
                    value={form.confirmarPassword}
                    onChange={(e) =>
                        dispatch({
                            type: "SET_FIELD",
                            payload: {
                                field: "confirmarPassword",
                                value: e.target.value,
                            },
                        })
                    }
                    placeholder="Confirmar contraseña"
                    className="bg-white border-none p-2"
                />
                {form.errors.confirmarPassword && (
                    <p className="text-red-500">{form.errors.confirmarPassword}</p>
                )}
                <div className="flex gap-5">
                    <button className="bg-black text-white p-2" type="submit">Enviar</button>
                    <button className="bg-black text-white p-2" type="button" onClick={() => dispatch({ type: "RESET" })}>
                        Limpiar
                    </button>

                </div>
            </form>
        </div>
  )
}

