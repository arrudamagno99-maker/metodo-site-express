import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white py-10">
      <Container className="flex flex-col items-center gap-2 text-center">
        <span className="font-heading text-sm font-semibold text-medium-gray">
          Método Site Express
        </span>
        <p className="text-xs text-medium-gray">
          © {year} Método Site Express. Produto digital — sem versão em
          vídeo, curso ao vivo ou mentoria inclusa.
        </p>
      </Container>
    </footer>
  );
}
