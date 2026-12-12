"use client";

import { Button } from "@/components/ui/button";
import { Column, Grid, Heading } from "@/components/ui/carbon";

// Renders inside the root layout, so the header and footer stay usable.
export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <Grid>
      <Column sm={4} md={8} lg={16}>
        <Heading className="cds--type-productive-heading-05 mb-4">
          Something went wrong
        </Heading>
        <p className="cds--type-body-02 mb-6 text-(color:--cds-text-secondary)">
          We couldn&apos;t load this page. Please try again.
        </p>
        {error.digest ? (
          <p className="cds--type-code-01 mb-6 text-(color:--cds-text-helper)">
            Reference: {error.digest}
          </p>
        ) : null}
        <div className="flex gap-4">
          <Button onClick={() => retry()}>Try again</Button>
          <Button href="/" kind="tertiary">
            Back to home
          </Button>
        </div>
      </Column>
    </Grid>
  );
}
