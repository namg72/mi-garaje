import { GarageIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const RegistroFormulario = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <section
        aria-labelledby="registro-titulo"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10"
      >
        <div className="mb-8 flex items-center justify-center gap-3">
          <GarageIcon size={40} className="text-primary" aria-hidden="true" />
          <span className="text-2xl font-bold tracking-tight">Mi Garaje</span>
        </div>

        <div className="mb-8 text-center">
          <h1
            id="registro-titulo"
            className="text-2xl font-semibold tracking-tight"
          >
            Crear una cuenta
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Crea tu cuenta para empezar a organizar tus vehículos.
          </p>
        </div>

        <form className="grid gap-5">
          <div className="grid gap-2">
            <Label
              htmlFor="registro-name"
              className="font-normal text-muted-foreground"
            >
              Usuario
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </Label>
            <Input
              required
              id="registro-name"
              name="name"
              type="text"
              autoComplete="username"
              placeholder="Elige un nombre de usuario"
              className="h-11"
            />
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="registro-email"
              className="font-normal text-muted-foreground"
            >
              Correo electrónico
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </Label>
            <Input
              required
              id="registro-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              className="h-11"
            />
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="registro-repeat-email"
              className="font-normal text-muted-foreground"
            >
              Confirmar correo electrónico
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </Label>
            <Input
              required
              id="registro-repeat-email"
              name="repeatEmail"
              type="email"
              autoComplete="off"
              placeholder="Repite tu correo electrónico"
              className="h-11"
            />
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="registro-password"
              className="font-normal text-muted-foreground"
            >
              Contraseña
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </Label>
            <Input
              required
              id="registro-password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Crea tu contraseña"
              className="h-11"
            />
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="registro-repeat-password"
              className="font-normal text-muted-foreground"
            >
              Repetir contraseña
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </Label>
            <Input
              required
              id="registro-repeat-password"
              name="repeatPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Repite tu contraseña"
              className="h-11"
            />
          </div>

          {/* Espacio reservado para los mensajes de validación del registro. */}
          <div
            aria-live="polite"
            className="min-h-5 text-sm text-destructive"
          />

          <Button
            type="button"
            className="h-11 w-full text-base hover:bg-primary-hover"
          >
            Crear cuenta
          </Button>
        </form>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            ¿Ya tienes una cuenta?
          </p>
          <Link href={"/"} className="mt-1 text-primary">
            Iniciar sesión
          </Link>
        </div>
      </section>
    </main>
  );
};

export default RegistroFormulario;
