"use client"

import * as React from "react"
import * as R from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"
import { cn } from "@/lib/utils"

const RadioGroup = React.forwardRef<React.ElementRef<typeof R.Root>, React.ComponentPropsWithoutRef<typeof R.Root>>(
    ({ className, ...props }, ref) => <R.Root className={cn("grid gap-2", className)} {...props} ref={ref} />
)
RadioGroup.displayName = R.Root.displayName

const RadioGroupItem = React.forwardRef<React.ElementRef<typeof R.Item>, React.ComponentPropsWithoutRef<typeof R.Item>>(
    ({ className, ...props }, ref) => (
        <R.Item ref={ref} className={cn("aspect-square size-4 rounded-full border border-secondary text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className)} {...props}>
            <R.Indicator className="flex items-center justify-center">
                <Circle className="size-2.5 fill-current text-current" />
            </R.Indicator>
        </R.Item>
    )
)
RadioGroupItem.displayName = R.Item.displayName

export { RadioGroup, RadioGroupItem }
