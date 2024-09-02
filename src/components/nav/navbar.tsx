"use client";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FaFlag,
  FaCity,
  FaShip,
  FaPlaneDeparture,
  FaPlane,
  FaUsers,
  FaUser,
  FaFileAlt,
  FaAnchor,
  FaUserCircle,
  FaGavel,
  FaWarehouse,
  FaBuilding,
} from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

export default function Component() {
  const route = [
    {
      name: "Master",
      childrenRoutes: [
        {
          name: "Country",
          route: "/master/countries",
          icon: <FaFlag />,
        },
        {
          name: "City",
          route: "/master/cities",
          icon: <FaCity />,
        },
        {
          name: "Port",
          route: "/master/ports",
          icon: <FaShip />,
        },
        {
          name: "Air Port",
          route: "/master/airports",
          icon: <FaPlaneDeparture />,
        },
        {
          name: "Airlines",
          route: "/master/airlines",
          icon: <FaPlane />,
        },
        {
          name: "Group Contact",
          route: "/master/groups",
          icon: <FaUsers />,
        },
        {
          name: "Contact",
          route: "/master/contacts",
          icon: <FaUser />,
        },
        {
          name: "Company",
          route: "/master/companies",
          icon: <FaBuilding />,
        },
        {
          name: "Bill of Lading",
          route: "/master/bill-of-lading",
          icon: <FaFileAlt />,
        },
        {
          name: "Vessel",
          route: "/master/vessels",
          icon: <FaAnchor />,
        },
        {
          name: "User",
          route: "/master/users",
          icon: <FaUserCircle />,
        },
        {
          name: "Principle",
          route: "/master/principles",
          icon: <FaGavel />,
        },
        {
          name: "Storage",
          route: "/master/storages",
          icon: <FaWarehouse />,
        },
      ],
    },
    {
      name: "Transactions",
      childrenRoutes: [
        {
          name: "Booking Confirmation",
          // route: '/invoices'
          route: "/transactions/booking-confirmation",
        },
        {
          name: "Shipment Orders",
          // route: '/purchase-orders'
          route: "/transactions/shipment-order",
        },
        {
          name: "Estimate Profit & Loss (EPL)",
          // route: '/payments'
          route: "/master",
        },
        {
          name: "Invoice",
          // route: '/receipts'
          route: "/master",
        },
        {
          name: "Payment Request",
          route: "/transactions/payment-request",
        },
        {
          name: "Faktur Pajak",
          // route: '/receipts'
          route: "/master",
        },
      ],
    },
    {
      name: "Trucking/Warehouse",
      childrenRoutes: [
        {
          name: "Shipments",
          // route: '/invoices'
          route: "/master",
        },
        {
          name: "Carriers",
          // route: '/purchase-orders'
          route: "/master",
        },
        {
          name: "Warehouses",
          // route: '/payments'
          route: "/master",
        },
        {
          name: "Inventory Locations",
          // route: '/receipts'
          route: "/master",
        },
      ],
    },
    {
      name: "Reports",
      childrenRoutes: [
        {
          name: "Sales Reports",
          // route: '/invoices'
          route: "/master",
        },
        {
          name: "Inventory Reports",
          // route: '/purchase-orders'
          route: "/master",
        },
        {
          name: "Shipping Reports",
          // route: '/payments'
          route: "/master",
        },
        {
          name: "Financial Reports",
          // route: '/receipts'
          route: "/master",
        },
      ],
    },
    {
      name: "Settings",
      childrenRoutes: [
        {
          name: "Company Profile",
          // route: '/invoices'
          route: "/master",
        },
        {
          name: "Users",
          // route: '/purchase-orders'
          route: "/master",
        },
        {
          name: "Permissions",
          // route: '/payments'
          route: "/master",
        },
        {
          name: "Integrations",
          // route: '/receipts'
          route: "/master",
        },
      ],
    },
  ];
  const [navbarShowed, setNavbarShowed] = useState(false);
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full bg-background shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <MountainIcon className="h-6 w-6" />
          <span className="text-lg font-semibold">Zenith</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {route.map((route, index) => {
            return (
              <DropdownMenu key={index}>
                <DropdownMenuTrigger>
                  <span className="flex items-center gap-2">
                    {route.name}
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {route.childrenRoutes.map((children, cindex) => {
                    return (
                      <Link key={cindex} href={children.route} prefetch={false}>
                        <DropdownMenuItem>
                          <Button
                            variant={"link"}
                            size={"sm"}
                            className={cn(
                              "flex w-full items-center justify-start gap-2 py-1 h-6",
                              "icon" in children ? "" : "pl-0"
                            )}
                          >
                            <span className="text-sky-950">
                              {"icon" in children ? children.icon : null}
                            </span>
                            {children.name}
                          </Button>
                        </DropdownMenuItem>
                      </Link>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            );
          })}
        </nav>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <div className="flex gap-x-2 items-center">
                <Avatar className="h-8 w-8">
                  {/* <AvatarImage src="/placeholder-user.jpg" /> */}
                  <AvatarFallback>
                    {session?.user?.name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline">
                  {session?.user?.name || "User"}
                </span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Link href="#" prefetch={false}>
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="#" prefetch={false}>
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                {/* <Link href="#" prefetch={false}>
                  Sign Out
                </Link> */}
                <button onClick={() => signOut({ callbackUrl: process.env.NEXT_BASEURL || "/" })}>                  Sign Out
                </button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="outline"
            size="icon"
            className="rounded-full lg:hidden"
            onClick={() => setNavbarShowed(!navbarShowed)}
          >
            <MenuIcon className="h-6 w-6" />
            <span className="sr-only">Toggle navigation</span>
          </Button>
        </div>
      </div>
      <nav
        className={cn(
          "lg:hidden px-6 grid gap-6 text-sm font-medium transition-all",
          navbarShowed
            ? "visible opacity-100 max-h-full"
            : "invisible max-h-0 opacity-0"
        )}
      >
        <Accordion type="single" collapsible>
          {route.map((route, index) => {
            return (
              <AccordionItem key={index} value={route.name}>
                <AccordionTrigger>{route.name}</AccordionTrigger>
                <AccordionContent className="grid gap-y-2">
                  {route.childrenRoutes.map((children, cindex) => {
                    return (
                      <Link
                        key={cindex}
                        href={children.route}
                        prefetch={false}
                        onClick={() => setNavbarShowed(false)}
                      >
                        <Button
                          variant={"link"}
                          className={cn(
                            "flex w-full items-center justify-start gap-2 py-1 h-6",
                            "icon" in children ? "" : "pl-0"
                          )}
                        >
                          <span className="text-sky-950">
                            {"icon" in children ? children.icon : null}
                          </span>
                          {children.name}
                        </Button>
                      </Link>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
        {/* {route.map((route, index) => {
          return (
            <DropdownMenu key={index}>
              <DropdownMenuTrigger>
                <span className="flex items-center justify-between gap-2">
                  {route.name}
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {route.childrenRoutes.map((children, cindex) => {
                  return (
                    <Link key={cindex} href={children.route} prefetch={false}>
                      <DropdownMenuItem>
                        <Button
                          variant={"link"}
                          size={"sm"}
                          className={cn(
                            "flex w-full items-center justify-start gap-2 py-1 h-6",
                            "icon" in children ? "" : "pl-0"
                          )}
                        >
                          <span className="text-sky-950">
                            {"icon" in children ? children.icon : null}
                          </span>
                          {children.name}
                        </Button>
                      </DropdownMenuItem>
                    </Link>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        })} */}
      </nav>
    </header>
  );
}

function ChevronDownIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function MountainIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  );
}

function XIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
