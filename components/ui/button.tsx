import * as React from "react"
import {Button as ButtonPrimitive} from "@base-ui/react/button"
import {cva, type VariantProps} from "class-variance-authority"

import {cn} from "@/lib/utils"

const buttonVariants = cva(
    "group/button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-transparent bg-clip-padding text-sm font-medium transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/80",
                outline:
                    "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
                secondary:
                    "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
                ghost:
                    "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
                destructive:
                    "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
                link: "text-primary underline-offset-4 hover:underline",
                hero: "bg-chipaal-teal text-white rounded-full shadow-[var(--shadow-soft)] hover:bg-chipaal-teal/90 hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5 transition-all",
                heroSoft: "bg-chipaal-card text-chipaal-navy rounded-full border border-chipaal-border shadow-[var(--shadow-soft)] hover:bg-chipaal-mint-soft hover:-translate-y-0.5 transition-all",
                warm: "bg-chipaal-mustard text-chipaal-navy rounded-full shadow-[var(--shadow-soft)] hover:bg-chipaal-mustard/90 hover:-translate-y-0.5 transition-all",
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "h-8 rounded-md px-3 text-xs",
                lg: "h-10 rounded-md px-8",
                xl: "h-13 px-8 text-base font-bold",
                icon: "h-9 w-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({className, variant, size, asChild = false, children, ...props}, ref) => {
        if (asChild) {
            const child = React.Children.only(children) as React.ReactElement<React.HTMLAttributes<HTMLElement>>
            return React.cloneElement(child, {
                className: cn(buttonVariants({variant, size, className}), child.props.className),
                ...props,
            })
        }
        return (
            <ButtonPrimitive
                data-slot="button"
                className={cn(buttonVariants({variant, size, className}))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export {Button, buttonVariants}
