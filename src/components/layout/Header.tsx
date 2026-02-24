import { Link, useLocation } from 'react-router-dom'
import { IconSun, IconMoon, IconCode } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

export function Header() {
  const { theme, toggle } = useTheme()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg-0/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-lg font-bold text-primary no-underline">
            PIL Generator
          </Link>
          <nav className="flex items-center gap-1">
            <Link to="/">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  location.pathname === '/' && 'bg-bg-1',
                )}
              >
                Builder
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              disabled
              className="opacity-40 line-through"
            >
              Decider
            </Button>
            <Link to="/codegen">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  location.pathname === '/codegen' && 'bg-bg-1',
                )}
              >
                <IconCode size={16} />
                Codegen
              </Button>
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
          </Button>
        </div>
      </div>
    </header>
  )
}
