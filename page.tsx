import Link from "next/link"
import { ProductSearch } from "@/components/product-search"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Barra superior com menu */}
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-semibold text-foreground">ImportCheck</h1>

          {/* Menu suspenso */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/">Início</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/biblioteca">Biblioteca</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Conteúdo principal */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              Busca Inteligente de Produtos
            </h1>
            <p className="text-balance text-lg text-muted-foreground md:text-xl">
              Encontre produtos por código EAN-13 com IA avançada para buscar as melhores imagens e informações
            </p>
          </div>

          <ProductSearch />
        </div>
      </div>
    </main>
  )
}
