import Link from 'next/link';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@/shared/ui/navigation-menu';

export function Header() {
  return (
    <header className="border-b-[1px] border-gray-200 bg-[rgba(255,255,255,0.88)]">
      <div className="mx-auto h-[60px] w-full max-w-[1060px] max-[767px]:h-14 max-[767px]:w-full min-[768px]:h-14 min-[768px]:w-[90%] min-[768px]:max-w-[1060px] min-[992px]:h-[60px] min-[992px]:w-[90%] min-[992px]:max-w-[1060px] min-[1200px]:w-[90%] min-[1200px]:max-w-[1060px] min-[1600px]:w-[90%] min-[1600px]:max-w-[1400px]">
        <nav className="flex h-full w-full items-center gap-0.5">
          <div className="bg-gray-200 p-2">
            <Link className="text-lg font-bold" aria-label="Dangboo" href="/">
              Dangboo
            </Link>
          </div>
          <div className="flex flex-1 px-3">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/recruitment">채용</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/seminar">세미나</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          <aside className="">
            <ul className="flex items-center gap-2">
              <li>
                <Link href="/login">
                  <Button variant={'ghost'}>로그인</Button>
                </Link>
              </li>
              <li>
                <Link href="/register">
                  <Button variant={'default'}>회원가입</Button>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/">
                  <Button variant={'outline'}>기업서비스</Button>
                </Link>
              </li>
              <li>
                <Avatar>
                  <AvatarImage
                    src="https://api.dicebear.com/9.x/adventurer/svg?seed=Vivian"
                    alt="Vivian"
                  />
                  <AvatarFallback>Vivian</AvatarFallback>
                </Avatar>
              </li>
            </ul>
          </aside>
        </nav>
      </div>
    </header>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
