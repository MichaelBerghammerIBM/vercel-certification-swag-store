"use client"

import { NumberInput } from "@carbon/react"

// Carbon's NumberInput types omit `name`, but it forwards the prop to the <input>.
const inputProps = { name: "quantity" } as object

// max comes from the live stock, so the user can't pick more than is available.
export function QuantitySelector({ max, disabled }: { max: number; disabled?: boolean }) {
  return (
    <NumberInput
      id="quantity"
      label="Quantity"
      min={1}
      max={max}
      step={1}
      defaultValue={1}
      allowEmpty={false}
      disabled={disabled}
      invalidText={`Choose between 1 and ${max}`}
      {...inputProps}
    />
  )
}
