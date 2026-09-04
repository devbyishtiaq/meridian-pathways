import { isValidElement } from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Icons marked `data-arrow` are direction cues, and nudge the way they point on
 * hover so the button gestures at where it goes. They have to be marked rather
 * than matched positionally: `:only-child` and `:last-child` count elements
 * only, so in `Label <svg/>` the icon is already the only element child and
 * position tells you nothing about whether it leads or trails. Leading icons
 * (WhatsApp, Info) and icon-only buttons (the menu toggle) carry no marker and
 * stay still.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-150 outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg[data-arrow]]:transition-transform [&_svg[data-arrow]]:duration-200 [&_svg[data-arrow]]:ease-out hover:[&_svg[data-arrow='right']]:translate-x-[3px] hover:[&_svg[data-arrow='up-right']]:translate-x-[2px] hover:[&_svg[data-arrow='up-right']]:-translate-y-[2px]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        // Text links must wrap: the base `whitespace-nowrap` forces a long
        // label to set its own min-content width, overflowing narrow viewports.
        link: "h-auto whitespace-normal text-left text-primary underline-offset-4 hover:underline",
        // Full-strength accent CTA for marketing surfaces. The only
        // accent-coloured button allowed on a given screen.
        cta: "bg-primary text-primary-foreground shadow-raise hover:bg-[color-mix(in_oklch,var(--primary),black_8%)]",
        // For use on dark (ink) sections, where the accent lacks contrast.
        onInk: "bg-[var(--ink-foreground)] text-[var(--ink)] hover:bg-[color-mix(in_oklch,var(--ink-foreground),var(--ink)_10%)]",
        outlineInk:
          "border-[var(--ink-border)] text-[var(--ink-foreground)] hover:bg-[color-mix(in_oklch,var(--ink),white_8%)]",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        // Marketing-scale target. Buttons want more horizontal than
        // vertical padding — px-5 py-0 with a fixed height, not p-3.
        cta: "h-11 gap-2 px-5 text-[0.9375rem]",
        xl: "h-12 gap-2 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * Base UI assumes `render` produces a native `<button>` and warns when it does
 * not. Most buttons on this site are links — `render={<Link />}` — so infer it
 * from the element being rendered rather than making every call site remember
 * to pass `nativeButton={false}`. A render function is opaque, so those keep
 * the primitive's default; any call site can still override explicitly.
 */
function resolveNativeButton(render: ButtonPrimitive.Props["render"]) {
  if (!isValidElement(render)) return undefined
  return render.type === "button"
}

function Button({
  className,
  variant = "default",
  size = "default",
  nativeButton,
  render,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      render={render}
      nativeButton={nativeButton ?? resolveNativeButton(render)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
