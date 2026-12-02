"use client";
import { GarageIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { LoginDatos } from "@/features/auth/types/LoginDatos";
import { AlertTriangleIcon, LoaderCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";

const LoginFormulario = () => {
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [errorLogin, setErrorLogin] = useState("");
  const router = useRouter();

  const {
    register,
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginDatos>({
    defaultValues: {
      name: "",
      password: "",
    },
  });

  const iniciarSesion = async (datos: LoginDatos) => {
    setErrorLogin("");

    try {
      const respuesta = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
      });

      if (!respuesta.ok) {
        if (respuesta.status === 401) {
          setErrorLogin("Usuario o contraseña incorrectos");
        } else if (respuesta.status >= 500) {
          setErrorLogin(
            "No se ha podido iniciar sesión por un error del servidor. Inténtalo más tarde.",
          );
        } else {
          setErrorLogin(
            "No se ha podido iniciar sesión. Revisa los datos e inténtalo de nuevo.",
          );
        }
        return;
      }

      router.replace("/garage");
      reset();
    } catch {
      setErrorLogin(
        "No se ha podido conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.",
      );
    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <section
        aria-labelledby="login-titulo"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10"
      >
        <div className="mb-8 flex items-center justify-center gap-3">
          <GarageIcon size={40} className="text-primary" aria-hidden="true" />
          <span className="text-2xl font-bold tracking-tight">Mi Garaje</span>
        </div>

        <div className="mb-8 text-center">
          <h1
            id="login-titulo"
            className="text-2xl font-semibold tracking-tight"
          >
            Iniciar sesión
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Accede a tu garaje y cuida de tus vehículos.
          </p>
        </div>

        <form method="post" className="grid gap-5" onSubmit={handleSubmit(iniciarSesion)}>
          <Label
            htmlFor="login-name"
            className="font-normal text-muted-foreground"
          >
            Usuario
          </Label>
          <Input
            id="login-name"
            {...register("name")}
            type="text"
            autoComplete="username"
            placeholder="Tu nombre de usuario"
            className="h-11"
          />

          <div className="grid gap-2">
            <Label
              htmlFor="login-password"
              className="font-normal text-muted-foreground"
            >
              Contraseña
            </Label>
            <div className="relative">
              <Input
                id="login-password"
                {...register("password")}
                type={mostrarPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Tu contraseña"
                className="h-11 pr-12"
              />

              <button
                type="button"
                onClick={() => setMostrarPassword((anterior) => !anterior)}
                aria-label={
                  mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                aria-pressed={mostrarPassword}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                {mostrarPassword ? (
                  <EyeSlashIcon size={20} aria-hidden="true" />
                ) : (
                  <EyeIcon size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
          {errorLogin && (
            <div
              role="alert"
              className="flex gap-2 text-red-500 bg-red-100 p-2 rounded"
            >
              <span>
                <AlertTriangleIcon />
              </span>
              {errorLogin}
            </div>
          )}

          <div
            aria-live="polite"
            className="min-h-5 text-sm text-destructive"
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-11 w-full text-base hover:bg-primary-hover"
          >
            {isSubmitting ? (
              <>
                <LoaderCircleIcon className="size-4 animate-spin" aria-hidden="true" />
                <span className="sr-only">Iniciando sesión</span>
              </>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            ¿Todavía no tienes cuenta?
          </p>

          <Link href={"/registro"} className="mt-1 text-primary">
            Crear una cuenta
          </Link>
        </div>
      </section>
    </main>
  );
};

export default LoginFormulario;
