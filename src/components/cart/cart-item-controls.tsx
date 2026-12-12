"use client";

import { Add, Subtract, TrashCan } from "@carbon/icons-react";
import { Button } from "@carbon/react";
import { useState, useTransition } from "react";

import { removeFromCart, updateCartQuantity } from "@/app/actions/cart";

export function CartItemControls({
  productId,
  name,
  quantity,
}: {
  productId: string;
  name: string;
  quantity: number;
}) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function run(action: () => Promise<{ ok: boolean; message?: string }>) {
    setError("");
    startTransition(async () => {
      const result = await action();
      if (!result.ok && result.message) setError(result.message);
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        <Button
          kind="tertiary"
          size="sm"
          hasIconOnly
          renderIcon={Subtract}
          iconDescription={`Decrease quantity of ${name}`}
          disabled={pending || quantity <= 1}
          onClick={() => run(() => updateCartQuantity(productId, quantity - 1))}
        />
        <span
          className="cds--type-body-01 min-w-8 text-center"
          aria-live="polite"
        >
          {quantity}
        </span>
        <Button
          kind="tertiary"
          size="sm"
          hasIconOnly
          renderIcon={Add}
          iconDescription={`Increase quantity of ${name}`}
          disabled={pending}
          onClick={() => run(() => updateCartQuantity(productId, quantity + 1))}
        />
        <Button
          kind="ghost"
          size="sm"
          hasIconOnly
          renderIcon={TrashCan}
          iconDescription={`Remove ${name} from cart`}
          disabled={pending}
          onClick={() => run(() => removeFromCart(productId))}
        />
      </div>
      {error ? (
        <p role="alert" className="cds--type-helper-text-01 text-(color:--cds-text-error)">
          {error}
        </p>
      ) : null}
    </div>
  );
}
