import Image from "next/image";
import Container from "./Container";
import CtaButton from "./CtaButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-gray bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <Image
            src="/logo-metodo-site-express.png"
            alt="Método Site Express"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md object-cover"
            priority
          />
          <span className="font-heading text-sm font-semibold text-navy sm:text-base">
            Método Site Express
          </span>
        </div>
        <CtaButton
          href="https://pay.kiwify.com.br/R7a3uqa"
          className="px-4 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base"
        >
          Quero o método
        </CtaButton>
      </Container>
    </header>
  );
}
