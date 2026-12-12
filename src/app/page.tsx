import { Button, Tile } from "@carbon/react"

export default function Home() {
  return (
    <main className="p-4">
      <Tile>
        <h2>Swag Store</h2>
        <p>Swag Store Description</p>
        <Button type="button">Dummy button</Button>
      </Tile>
    </main>
  )
}
