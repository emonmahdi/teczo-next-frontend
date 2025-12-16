import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="w-full bg-muted py-12">
      <Container>
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Teczo. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
